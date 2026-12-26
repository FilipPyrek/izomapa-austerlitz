"""Komerční místa: přiřadí provozovnu k budově, body do 10 m přichytí k půdorysu a pošle prohlížeči ikony kategorií."""
from __future__ import annotations

import json
import shutil
from pathlib import Path
from typing import Any

KAT = ('jidlo', 'obchody', 'sluzby', 'ubytovani', 'lekarny', 'cerpaci-stanice', 'autoservisy', 'sport')
SNAP_M = 10.0


def _nacti_mista(ctx: dict[str, Any]) -> list[dict[str, Any]]:
    for path in (ctx.get('data_file'), Path(ctx['plugin_dir'], 'mista.json')):
        if path and Path(path).is_file():
            raw = json.loads(Path(path).read_text(encoding='utf-8'))
            mista = raw.get('mista') if isinstance(raw, dict) else raw
            if isinstance(mista, list):
                return [m for m in mista if isinstance(m, dict) and m.get('nazev')]
    return []


def _budovy():
    import geo
    import shapely
    from shapely.geometry import Polygon

    buds = []
    for c in geo.CHUNKS:
        path = Path(geo.chunk_dir(c), 'info_src.json')
        if not path.is_file():
            continue
        ox, oy = geo.chunk_center(c)
        data = json.loads(path.read_text(encoding='utf-8'))
        for b in data.get('buildings') or []:
            ring = b.get('ring') or []
            if len(ring) < 3 or not b.get('oid'):
                continue
            poly = Polygon([(x + ox, y + oy) for x, y in ring])
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.is_empty:
                continue
            buds.append((poly, b, c))
    tree = shapely.STRtree([b[0] for b in buds]) if buds else None
    return buds, tree


def _nejblizsi(tree, buds, pt, limit):
    best = None
    for i in tree.query(pt.buffer(limit + 1)):
        poly, b, c = buds[int(i)]
        d = float(poly.distance(pt))
        area = float(poly.area)
        if best is None or d < best[0] - 1e-6 or (abs(d - best[0]) < 1e-6 and area < best[1]):
            best = (d, area, poly, b, c)
    return best


def build_overlay(ctx: dict[str, Any]) -> dict[str, Any] | bool:
    mista_in = _nacti_mista(ctx)
    if not mista_in:
        return False
    import geo
    from shapely.geometry import Point

    buds, tree = _budovy()
    if not tree:
        return False

    cil = Path(ctx['site_dir'], 'doplnky', ctx['plugin_id'], 'ikony')
    cil.mkdir(parents=True, exist_ok=True)
    src_ikony = Path(ctx['plugin_dir'], 'ikony')
    for kat in KAT:
        src = src_ikony / f'{kat}.png'
        if src.is_file():
            shutil.copy2(src, cil / f'{kat}.png')

    out_mista = []
    for m in mista_in:
        kat = m.get('kategorie')
        if kat not in KAT:
            continue
        lat, lon = float(m['lat']), float(m['lon'])
        x, y = (float(v) for v in geo.to_local(lon, lat))
        pt = Point(x, y)
        hit = None
        obsah = []
        for i in tree.query(pt):
            poly, b, c = buds[int(i)]
            if poly.covers(pt):
                obsah.append((float(poly.area), poly, b, c))
        if obsah:
            obsah.sort(key=lambda h: h[0])
            hit = (0.0, obsah[0][0], obsah[0][1], obsah[0][2], obsah[0][3])
        elif m.get('prichytit'):
            nb = _nejblizsi(tree, buds, pt, SNAP_M)
            if nb and nb[0] <= SNAP_M:
                hit = nb
        if not hit:
            print(f'komerce: {m["nazev"]} není na budově ani do {SNAP_M:.0f} m, vynecháno')
            continue
        poly, b, c = hit[2], hit[3], hit[4]
        if hit[0] > 0:
            rp = poly.representative_point()
            lon, lat = (float(v) for v in geo.to_lonlat(rp.x, rp.y))
            x, y = float(rp.x), float(rp.y)
        adr = ''
        if b.get('addr'):
            adr = b['addr'][0]
        elif m.get('adresa'):
            adr = str(m['adresa'])
        xy = ctx['project_xy'](lat, lon)
        klic = 'c0_0' if tuple(c) == (0, 0) else f'c{c[0]}_{c[1]}'
        out_mista.append({
            'n': m['nazev'],
            'k': kat,
            'lat': round(lat, 6),
            'lon': round(lon, 6),
            'adr': adr,
            'oid': b['oid'],
            'xy': [round(float(xy[0]), 1), round(float(xy[1]), 1)],
            'c': klic,
        })

    if not out_mista:
        return False

    # ikona domu: střed půdorysu v pixelech, ať shluk sedí na domě
    domy = {}
    by_oid = {b['oid']: (poly, b, c) for poly, b, c in buds}
    for m in out_mista:
        if m['oid'] in domy:
            continue
        poly, b, c = by_oid[m['oid']]
        rp = poly.representative_point()
        lon, lat = (float(v) for v in geo.to_lonlat(rp.x, rp.y))
        xy = ctx['project_xy'](lat, lon)
        klic = 'c0_0' if tuple(c) == (0, 0) else f'c{c[0]}_{c[1]}'
        adr = (b.get('addr') or [m['adr']])[0] if (b.get('addr') or m['adr']) else ''
        domy[m['oid']] = {
            'oid': m['oid'],
            'xy': [round(float(xy[0]), 1), round(float(xy[1]), 1)],
            'lat': round(lat, 6),
            'lon': round(lon, 6),
            'adr': adr,
            'c': klic,
        }

    # příběh z mista.json, jehož bod leží v půdorysu domu: ikona pak sedí nad špendlíkem
    pribehy_cesta = Path(__file__).resolve().parents[2] / 'mista.json'
    if pribehy_cesta.is_file():
        from shapely.geometry import Point as _Bod
        for p in json.loads(pribehy_cesta.read_text(encoding='utf-8')):
            if not isinstance(p, dict) or p.get('lat') is None or p.get('lon') is None:
                continue
            pt = _Bod(*(float(v) for v in geo.to_local(float(p['lon']), float(p['lat']))))
            for oid, dum in domy.items():
                poly = by_oid[oid][0]
                if not poly.covers(pt):
                    continue
                pin = ctx['project_xy'](float(p['lat']), float(p['lon']))
                dum['pribeh'] = p.get('nazev') or ''
                dum['pribeh_text'] = p.get('text') or ''
                dum['pin'] = [round(float(pin[0]), 1), round(float(pin[1]), 1)]
                break

    print('komerce:', len(out_mista), 'míst,', len(domy), 'domů')
    return {
        'ikony': f'doplnky/{ctx["plugin_id"]}/ikony',
        'mista': out_mista,
        'domy': list(domy.values()),
    }
