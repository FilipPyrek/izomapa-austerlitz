// Komerční místa: ikony kategorií nad domem, název po najetí, společná karta provozoven, filtr a hledání podle názvu.
(() => {
  const ID = 'komerce';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;

  const KAT = [
    ['jidlo', 'Jídlo', 'jidlo'],
    ['obchody', 'Obchody', 'obchody'],
    ['sluzby', 'Služby', 'sluzby'],
    ['ubytovani', 'Ubytování', 'ubytovani'],
    ['lekarny', 'Lékárny', 'lekarny'],
    ['cerpaci-stanice', 'Čerpací stanice', 'cerpaci_stanice'],
    ['autoservisy', 'Autoservisy', 'autoservisy'],
    ['sport', 'Sport', 'sport'],
  ];
  const NAZEV = Object.fromEntries(KAT.map(([id, n]) => [id, n]));
  const CFG_KEY = Object.fromEntries(KAT.map(([id, , key]) => [id, key]));

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !(D.mista || []).length) return;
      const cfg = api.getPluginConfig(ID) || {};
      const ikona = (k) => `${D.ikony}/${k}.png`;
      const mist = D.mista;
      const domy = Object.fromEntries((D.domy || []).map((d) => [d.oid, d]));
      const podleDomu = {};
      for (const m of mist) (podleDomu[m.oid] ||= []).push(m);

      const stav = {
        vrstva: cfg.obchody_a_sluzby !== false,
        kat: Object.fromEntries(KAT.map(([id]) => [id, cfg[CFG_KEY[id]] !== false])),
      };
      const zapnuto = (k) => stav.vrstva && stav.kat[k];
      const viditelna = (m) => zapnuto(m.k);

      const layers = document.querySelector('.layers');
      if (layers && !document.getElementById('l-komerce')) {
        const lab = document.createElement('label');
        lab.innerHTML = `<input type="checkbox" id="l-komerce"${stav.vrstva ? ' checked' : ''}> Obchody a služby`;
        const katBox = document.createElement('div');
        katBox.className = 'komerce-kat';
        katBox.id = 'komerceKat';
        for (const [id, nazev] of KAT) {
          const l = document.createElement('label');
          l.innerHTML = `<input type="checkbox" data-kat="${id}"${stav.kat[id] ? ' checked' : ''}> ${nazev}`;
          katBox.appendChild(l);
        }
        const wrap = document.createElement('div');
        wrap.id = 'komerceVrstvy';
        wrap.append(lab, katBox);
        const hover = document.getElementById('l-hover')?.closest('label');
        if (hover) hover.before(wrap);
        else layers.append(wrap);
        const syncKat = () => { katBox.hidden = !stav.vrstva; };
        lab.querySelector('input').addEventListener('change', (e) => { stav.vrstva = e.target.checked; syncKat(); obnov(); });
        katBox.addEventListener('change', (e) => {
          const id = e.target?.dataset?.kat; if (!id) return;
          stav.kat[id] = e.target.checked; obnov();
        });
        syncKat();
      }

      const box = document.createElement('details');
      box.id = 'komerceBox';
      box.innerHTML = '<summary>Obchody a služby</summary><div class="komerce-seznam" id="komerceSeznam"></div>';
      document.getElementById('placesBox')?.before(box);

      const helpUl = document.querySelector('#helpDlg h3 + ul');
      if (helpUl && !document.getElementById('komerceHelp')) {
        const li = document.createElement('li');
        li.id = 'komerceHelp';
        li.innerHTML = '<b>Obchody a služby:</b> ikona ukazuje kategorii, název se ukáže po najetí myší. Ve Vrstvách jde vrstvu i kategorie vypnout.';
        helpUl.appendChild(li);
      }

      const vrstvaEl = api.getPluginLayer(ID);
      vrstvaEl.style.pointerEvents = 'none';
      const znacky = [];
      const domyEl = [];

      const kartaSeznam = () => document.getElementById('komerceKarta');
      const smazSeznam = () => { kartaSeznam()?.remove(); };

      const ukazKartu = (dum, pribeh) => {
        const vse = (podleDomu[dum.oid] || []).filter(viditelna);
        if (!vse.length) return false;
        const title = pribeh?.name || (vse.length === 1 ? vse[0].n : (dum.adr || 'Provozovny v domě'));
        const text = pribeh?.text || '';
        const rows = [];
        if (dum.adr || vse[0].adr) rows.push(['Adresa', dum.adr || vse[0].adr]);
        // karta bez nové statistiky: stejné prvky jako showCard, bez st()
        const $ = (id) => document.getElementById(id);
        $('cardTitle').textContent = title;
        $('cardText').hidden = !text; $('cardText').textContent = text;
        const dl = $('cardDl'); dl.replaceChildren();
        for (const [k, v] of rows) {
          if (!v) continue;
          const dt = document.createElement('dt'); dt.textContent = k;
          const dd = document.createElement('dd'); dd.textContent = v;
          dl.append(dt, dd);
        }
        smazSeznam();
        const ul = document.createElement('ul');
        ul.className = 'komerce-provoz'; ul.id = 'komerceKarta';
        for (const m of vse) {
          const li = document.createElement('li');
          const img = document.createElement('img'); img.src = ikona(m.k); img.alt = '';
          const tx = document.createElement('div');
          tx.append(m.n);
          const sm = document.createElement('small');
          sm.textContent = NAZEV[m.k] ? `Kategorie: ${NAZEV[m.k]}` : '';
          tx.append(sm); li.append(img, tx); ul.append(li);
        }
        $('cardText').after(ul);
        const links = $('cardLinks'); links.replaceChildren();
        const lon = dum.lon, lat = dum.lat;
        const a = document.createElement('a'); a.target = '_blank'; a.rel = 'noopener';
        a.href = `https://mapy.cz/zakladni?x=${lon.toFixed(6)}&y=${lat.toFixed(6)}&z=19&source=coor&id=${lon.toFixed(6)}%2C${lat.toFixed(6)}`;
        a.textContent = 'Ukázat ve skutečnosti (Mapy.cz)';
        const s = document.createElement('a'); s.target = '_blank'; s.rel = 'noopener';
        s.href = `https://mapy.cz/letecka?x=${lon.toFixed(6)}&y=${lat.toFixed(6)}&z=19`; s.textContent = 'Letecký snímek';
        links.append(a, s);
        // stejné lokální odkazy jako karta budovy: dům s obchodem nebo službou je pořád budova k přemodelování
        const DEV = ['localhost', '127.0.0.1'].includes(location.hostname);
        const adrP = dum.adr || vse[0].adr || '';
        if (DEV && (adrP || dum.oid)) {
          const nmP = pribeh?.name || '';
          const pu = `http://127.0.0.1:8792/#adresa=${encodeURIComponent(adrP)}${nmP ? `&nazev=${encodeURIComponent(nmP)}` : ''}`;
          const pridej = (text, url) => { const x = document.createElement('a'); x.href = url; x.target = '_blank'; x.rel = 'noopener'; x.textContent = text; links.append(x); };
          pridej('🏛 Přemodelovat (lokálně)', `${pu}${dum.oid ? `&oid=${encodeURIComponent(dum.oid)}` : ''}&premodelovat=1`);
          if (adrP) pridej('🏛 Do památek (lokálně)', pu);
        }
        $('card').style.transform = '';
        $('card').hidden = false;
        const hlaseni = document.getElementById('report');
        if (hlaseni && !hlaseni.hidden) { /* hlášení nechá původní vazbu, pokud už byla nastavená */ }
        return true;
      };

      // příběhy zůstanou v overlay.json; doplněk je načte kvůli kartě domu
      let pribehy = [];
      fetch('overlay.json').then((r) => r.json()).then((ov) => { pribehy = ov.places || []; }).catch(() => {});

      const inPoly = (x, y, P) => {
        let c = false;
        for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
          const [xi, yi] = P[i], [xj, yj] = P[j];
          if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
        }
        return c;
      };
      const pribehVDome = (b) => {
        let best = null, bd = 35;
        for (const p of pribehy) {
          const d = Math.hypot(b.lat - p.lat, (b.lon - p.lon) * Math.cos(b.lat * Math.PI / 180)) * 111320;
          if (d < bd && b.hull && inPoly(p.xy[0], p.xy[1], b.hull)) { best = p; bd = d; }
        }
        return best;
      };
      const pribehDomu = (dum, b) => {
        if (b) { const p = pribehVDome(b); if (p) return p; }
        if (dum?.pribeh) return pribehy.find((p) => p.name === dum.pribeh) || { name: dum.pribeh, text: dum.pribeh_text || '' };
        return null;
      };

      api.onBuilding((b) => {
        if (!b?.oid || !podleDomu[b.oid]) return false;
        const dum = domy[b.oid] || { oid: b.oid, lat: b.lat, lon: b.lon, adr: (b.addr || [])[0] || '', xy: null, c: b.k };
        return ukazKartu(dum, pribehDomu(dum, b));
      });

      api.onPlace((p) => {
        const dum = Object.values(domy).find((d) => d.pribeh && d.pribeh === p?.name);
        if (!dum) return false;
        return ukazKartu(dum, p);
      });

      const otevriDum = (oid) => {
        const dum = domy[oid];
        if (!dum) return;
        const xy = dum.pin || dum.xy;
        if (xy) api.panTo(xy[0], xy[1], undefined, true);
        ukazKartu(dum, pribehDomu(dum));
      };

      api.searchExtra(() => mist.filter(viditelna).map((m) => ({
        label: m.n,
        kind: 'provozovna',
        k: m.c,
        n: m.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(),
        ikona: ikona(m.k),
        go: () => otevriDum(m.oid),
      })));

      const seznam = () => {
        const el = document.getElementById('komerceSeznam');
        if (!el) return;
        el.replaceChildren();
        if (!stav.vrstva) { box.hidden = true; return; }
        box.hidden = false;
        for (const [id, nazev] of KAT) {
          if (!stav.kat[id]) continue;
          const items = mist.filter((m) => m.k === id).sort((a, b) => a.n.localeCompare(b.n, 'cs'));
          if (!items.length) continue;
          const h = document.createElement('h3'); h.textContent = nazev; el.appendChild(h);
          const ul = document.createElement('ul'); ul.className = 'places';
          for (const m of items) {
            const li = document.createElement('li');
            const b = document.createElement('button'); b.type = 'button';
            const img = document.createElement('img'); img.src = ikona(m.k); img.alt = '';
            b.append(img, m.n);
            b.addEventListener('click', () => otevriDum(m.oid));
            li.appendChild(b); ul.appendChild(li);
          }
          el.appendChild(ul);
        }
      };

      const kotvaBodu = (dum) => (dum.pin && document.getElementById('l-labels')?.checked ? dum.pin : dum.xy);

      const kresli = () => {
        vrstvaEl.replaceChildren();
        znacky.length = 0;
        domyEl.length = 0;
        if (!stav.vrstva) return;
        for (const dum of Object.values(domy)) {
          const kats = [...new Set((podleDomu[dum.oid] || []).filter(viditelna).map((m) => m.k))];
          if (!kats.length) continue;
          const xy = kotvaBodu(dum);
          const wrap = document.createElement('div');
          wrap.className = 'komerce-dum';
          wrap.style.left = `${xy[0]}px`;
          wrap.style.top = `${xy[1]}px`;
          const kotva = document.createElement('div');
          kotva.className = 'komerce-kotva';
          kotva.style.left = `${xy[0]}px`;
          kotva.style.top = `${xy[1]}px`;
          const tip = document.createElement('span'); tip.className = 'komerce-nazev';
          kotva.appendChild(tip);
          const ukazTip = (text) => { tip.textContent = text; kotva.classList.add('ukaz'); };
          const schovejTip = () => kotva.classList.remove('ukaz');
          for (const k of kats) {
            const btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'komerce-ikona';
            const nazev = (podleDomu[dum.oid] || []).filter((m) => m.k === k && viditelna(m)).map((m) => m.n).join(', ');
            btn.setAttribute('aria-label', nazev);
            const img = document.createElement('img'); img.src = ikona(k); img.alt = ''; img.draggable = false;
            btn.append(img);
            btn.addEventListener('pointerdown', (e) => e.stopPropagation());
            btn.addEventListener('pointerenter', () => ukazTip(nazev));
            btn.addEventListener('pointerleave', schovejTip);
            btn.addEventListener('focus', () => ukazTip(nazev));
            btn.addEventListener('blur', schovejTip);
            btn.addEventListener('click', (e) => { e.stopPropagation(); ukazKartu(dum, pribehDomu(dum)); });
            wrap.appendChild(btn);
            znacky.push(img);
          }
          vrstvaEl.append(wrap, kotva);
          domyEl.push({ dum, wrap, kotva });
        }
      };

      const obnov = () => { kresli(); seznam(); document.getElementById('q')?.dispatchEvent(new Event('input')); };
      obnov();
      document.getElementById('l-labels')?.addEventListener('change', () => kresli());

      api.onFrame((ctx, view) => {
        const s = Math.max(0.7, Math.min(1.4, view.sx));
        const px = Math.round(28 * 1.15 / s);
        for (const img of znacky) { img.style.width = `${px}px`; img.style.height = `${px}px`; }
        vrstvaEl.style.setProperty('--komerce-inv', String(1 / Math.max(view.sx, 0.05)));
        const popisky = document.getElementById('l-labels')?.checked && !document.getElementById('map').classList.contains('far');
        const pin = document.querySelector('.pin:not(.neighbor):not(.need)');
        const pinH = pin?.offsetHeight || 24;
        for (const { dum, wrap, kotva } of domyEl) {
          const xy = kotvaBodu(dum);
          wrap.style.left = `${xy[0]}px`;
          wrap.style.top = `${xy[1]}px`;
          kotva.style.left = `${xy[0]}px`;
          kotva.style.top = `${xy[1]}px`;
          // špendlík sahá 1,4× své výšky nad bod; ikona sedí nad ním, ať název zůstane čitelný
          const nad = popisky ? (1.4 * pinH + 6) / Math.max(view.sx, 0.05) : 0;
          wrap.style.transform = `translate(-50%, calc(-100% - ${nad}px))`;
          const pribehVidno = !!(dum.pin && popisky);
          kotva.classList.toggle('nad', pribehVidno);
          if (pribehVidno) kotva.style.setProperty('--komerce-nad', `${1.4 * pinH + 6 + px * view.sx + 8}px`);
        }
        vrstvaEl.style.opacity = String(1 - 0.35 * view.night);
      }, { layer: 'top' });

      document.getElementById('cardClose')?.addEventListener('click', smazSeznam);
    },
  });
})();
