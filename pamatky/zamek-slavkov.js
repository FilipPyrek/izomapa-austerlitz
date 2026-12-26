// Zámek Slavkov u Brna – barokní U, zahradní průčelí na západ, čestný dvůr na východ.
// Podklady: ortofoto ČÚZK, laser DMP 1G, fotky Commons.
// Měřítko mapy: základní 0,2 m/px. Střechy sedí na naměřených křídlech půdorysu (s = východ, t = sever).
export default function (M, K) {
  const F = K.F;
  const P = K.pudorys(0, F, 0.28);
  const ZED = '#e0cc9c';
  const ZED2 = '#efe4cc';
  const ZED_DVUR = '#e6d6ae';
  const SOKL = '#b7aa90';
  const RIM = '#f2ead4';
  const STRECHA = '#9c4a30';
  const STRECHA_STRED = '#6d6760';
  const KUP = '#3e434a';
  const SKLO = '#3a4654';
  const RAM = '#f4ecd8';
  const KOMIN = '#d8c8a4';
  const DNO = K.dno;
  const SOKL_H = 2.45;
  const EAVE = 18.4;
  const RISE_PAV = 10.0;
  const RISE_KRIDLO = 8.2;

  // naměřené obálky křídel v rámu (z ring budovy)
  const JZ = { s0: -43.55, s1: -27.05, t0: -27.40, t1: -12.28 }; // zahradní pavilon JZ
  const SZ = { s0: -44.10, s1: -27.50, t0: 12.80, t1: 27.95 };  // zahradní pavilon SZ
  const STREDA = { s0: -43.10, s1: -16.4, t0: -12.32, t1: 12.90 };
  const J_KRIDLO = { s0: -27.20, s1: 28.05, t0: -21.95, t1: -10.08 };
  const S_KRIDLO = { s0: -27.65, s1: 27.95, t0: 10.28, t1: 21.22 };
  const JV = { s0: 27.45, s1: 44.05, t0: -38.20, t1: -16.55 };
  const SV = { s0: 27.55, s1: 44.15, t0: 17.15, t1: 38.20 };
  const DOME_S = -17.4, DOME_T = 0.25, DOME_R = 7.05;

  const hrany = K.hrany(F, P);

  K.hranol(F, P, DNO, SOKL_H, SOKL, { vicko: false });
  K.hranol(F, P, SOKL_H, EAVE, ZED, { vicko: false });
  K.rimsa(F, P, 8.95, 0.26, 0.16, RIM);
  K.rimsa(F, P, EAVE - 0.42, 0.46, 0.36, RIM);

  // světlejší střed zahradního průčelí
  K.box(F, -43.18, -42.92, -12.15, 12.55, SOKL_H, EAVE - 0.05, ZED2);

  const okno = (A, B, rady, o = {}) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (L < 3.0) return;
    const roz = o.rozestup ?? 3.5;
    const n = o.pocet ?? Math.max(1, Math.round((L - 2.0) / roz));
    K.okna(F, A, B, {
      pocet: n, sirka: o.sirka ?? 1.12, okraj: o.okraj ?? 1.1,
      rady, sklo: SKLO, ram: o.ram === undefined ? RAM : o.ram,
      ramS: 0.12, parapet: o.parapet !== false, oblouk: o.oblouk || 0,
      sviti: 0.26, pozice: o.pozice,
    });
  };

  const jeZahrada = (e) => e.L > 8 && ((e.A[0] + e.B[0]) / 2) < -41.5;
  const jeOval = (e) => {
    const mx = (e.A[0] + e.B[0]) / 2, mt = (e.A[1] + e.B[1]) / 2;
    return mx < -10.6 && mx > -16.2 && Math.abs(mt) < 10.4;
  };
  const jeDvur = (e) => {
    const mx = (e.A[0] + e.B[0]) / 2, mt = (e.A[1] + e.B[1]) / 2;
    return mt > -11.2 && mt < 11.6 && mx > -15.2 && mx < 30.5;
  };

  for (const e of hrany) {
    if (e.L < 2.8) continue;
    if (jeOval(e) || jeZahrada(e)) continue;

    if (jeDvur(e) && e.L > 7) {
      const nA = Math.max(3, Math.round(e.L / 4.3));
      K.okna(F, e.A, e.B, {
        pocet: nA, sirka: 2.05, okraj: 1.5, rady: [[0.45, 4.15]],
        oblouk: 'pul', sklo: '#2c333c', ram: RAM, ramS: 0.15, parapet: false, sviti: 0.1,
      });
      okno(e.A, e.B, [[5.15, 8.15], [9.55, 12.45], [13.85, 16.35]], { rozestup: 3.55, sirka: 1.15 });
      continue;
    }

    const rady = e.L > 10
      ? [[0.7, 1.85], [3.15, 6.35], [8.55, 12.15], [13.85, 16.35]]
      : [[3.15, 6.35], [8.55, 12.15], [13.85, 16.35]];
    okno(e.A, e.B, rady, { rozestup: 3.55, sirka: 1.1 });
  }

  // zahradní průčelí: pavilony po 2 osách, střed 5 os
  for (const e of hrany.filter(jeZahrada)) {
    const mt = (e.A[1] + e.B[1]) / 2;
    if (Math.abs(mt) < 8) continue;
    okno(e.A, e.B, [[3.25, 6.45]], { pocet: 2, sirka: 1.25, okraj: 2.3 });
    okno(e.A, e.B, [[8.6, 12.2]], { pocet: 2, sirka: 1.25, okraj: 2.3, oblouk: 'seg' });
    okno(e.A, e.B, [[13.9, 16.4]], { pocet: 2, sirka: 1.02, okraj: 2.3, parapet: false });
  }

  const ZA = [-43.22, 12.4], ZB = [-43.22, -12.1];
  K.okna(F, ZA, ZB, {
    pocet: 5, sirka: 1.25, okraj: 1.8,
    rady: [[8.65, 12.25]], oblouk: 'seg', sklo: SKLO, ram: RAM, ramS: 0.12, sviti: 0.26,
  });
  K.okna(F, ZA, ZB, {
    pocet: 5, sirka: 1.02, okraj: 1.8,
    rady: [[13.95, 16.4]], sklo: SKLO, ram: RAM, ramS: 0.11, parapet: false, sviti: 0.2,
  });
  K.okna(F, ZA, ZB, {
    pozice: [2.15, 22.35], pocet: 2, sirka: 1.25,
    rady: [[3.25, 6.45]], sklo: SKLO, ram: RAM, ramS: 0.12, sviti: 0.26,
  });
  K.okna(F, ZA, ZB, {
    pozice: [6.1, 12.25, 18.4], pocet: 3, sirka: 2.4,
    rady: [[3.05, 7.45]], oblouk: 'pul', sklo: '#3a2a22', ram: RAM, ramS: 0.2, parapet: false, sviti: 0.08,
  });
  K.box(F, -45.35, -43.1, -6.15, 6.15, 7.85, 8.35, RIM);
  K.balustrada(F, [-45.25, 5.95], [-45.25, -5.95], 8.35, 0.95, RIM, { krok: 0.38 });
  K.schody(F, -47.4, -43.25, -4.9, 4.9, 0.02, 3.15, 9, '#cfc3a6');
  K.box(F, -47.5, -46.7, -5.2, 5.2, 0.02, 0.26, '#c4b89a');

  for (const t of [-10.5, -6.25, -2.05, 2.05, 6.25, 10.5]) {
    K.box(F, -43.42, -43.16, t - 0.24, t + 0.24, SOKL_H, EAVE - 0.55, RIM);
  }

  for (const e of hrany) {
    if (!jeOval(e) || e.L < 2.0) continue;
    K.okna(F, e.A, e.B, {
      pocet: 1, sirka: Math.min(1.65, e.L * 0.55),
      rady: [[0.7, 4.3], [5.3, 8.5], [9.7, 13.1]], oblouk: 'pul',
      sklo: SKLO, ram: RAM, ramS: 0.13, parapet: false, sviti: 0.18,
    });
  }

  const strecha = (R, rise, o = {}) => {
    K.sedlo(F, R.s0, R.s1, R.t0, R.t1, EAVE, rise, o.col || STRECHA, {
      osa: 's', valba: o.valba ?? true, presah: o.presah ?? 0.4, stit: o.stit || ZED, tasky: o.tasky,
    });
  };

  // střechy přesně nad křídly; přesah jen okap, ne posun mimo zeď
  strecha(JZ, RISE_PAV);
  strecha(SZ, RISE_PAV);
  strecha(JV, RISE_PAV);
  strecha(SV, RISE_PAV);
  strecha(J_KRIDLO, RISE_KRIDLO, { valba: [2.4, 2.0] });
  strecha(S_KRIDLO, RISE_KRIDLO, { valba: [2.4, 2.0] });
  K.sedlo(F, STREDA.s0, STREDA.s1, STREDA.t0, STREDA.t1, EAVE, 2.9, STRECHA_STRED, {
    osa: 's', valba: [1.8, 1.8], presah: 0.22, stit: ZED2, tasky: false,
  });
  K.balustrada(F, [-43.35, 11.6], [-43.35, -11.5], EAVE + 0.06, 1.08, RIM, { krok: 0.4 });

  // zaoblené kouty u ústí dvora: střecha sleduje zeď, ne obdélník přes nádvoří.
  // Obě strany trojúhelníků, ať střechu neseřízne odvrácená strana.
  const roh = (pts0, v) => {
    const pts = K.ccw(pts0);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const top = EAVE + v;
    const aw = [1, F.P(0, 0, top)[1], F.P(0, 0, EAVE)[1], 0];
    const eave = EAVE + 0.05;
    for (let i = 0; i < pts.length; i++) {
      const A = pts[i], B = pts[(i + 1) % pts.length];
      K.tri('R', F, [A[0], A[1], eave], [B[0], B[1], eave], [cx, cy, top], STRECHA, aw);
      K.tri('R', F, [B[0], B[1], eave], [A[0], A[1], eave], [cx, cy, top], STRECHA, aw);
    }
  };
  // oblouk zdi + 0,55 m ven do dvora, aby okap seděl na zdi
  roh([
    [27.4, -9.7], [28.1, -9.25], [29.6, -9.25], [30.3, -9.55], [31.1, -10.9],
    [33.3, -13.2], [34.6, -14.15], [37.3, -15.6], [38.7, -16.15], [41.8, -16.55],
    [44.2, -16.4], [44.2, -18.7], [27.4, -18.7],
  ], 4.6);
  roh([
    [27.4, 9.85], [28.1, 10.9], [30.1, 11.15], [31.2, 12.4], [33.4, 14.85],
    [37.4, 17.2], [38.8, 17.7], [41.9, 18.15], [44.25, 18.05], [44.25, 19.15],
    [27.4, 19.15],
  ], 4.6);

  for (const s of [-16, -6, 4, 14]) {
    K.vikyr(F, s, J_KRIDLO.t0 + 1.15, 0, 1.65, 1.4, EAVE + 1.5, 1.5, ZED, STRECHA, { ram: RAM });
    K.vikyr(F, s, S_KRIDLO.t1 - 1.15, Math.PI, 1.65, 1.4, EAVE + 1.5, 1.5, ZED, STRECHA, { ram: RAM });
  }
  for (const s of [-12, 0, 12]) {
    K.vikyr(F, s, J_KRIDLO.t1 - 1.05, Math.PI, 1.5, 1.3, EAVE + 1.4, 1.4, ZED, STRECHA, { ram: RAM });
    K.vikyr(F, s, S_KRIDLO.t0 + 1.05, 0, 1.5, 1.3, EAVE + 1.4, 1.4, ZED, STRECHA, { ram: RAM });
  }

  K.valec(F, DOME_S, DOME_T, DOME_R, EAVE - 0.35, EAVE + 1.15, 16, ZED_DVUR);
  K.kupole(F, DOME_S, DOME_T, DOME_R - 0.15, EAVE + 1.15, 6.15, KUP, { n: 14, m: 6 });
  K.valec(F, DOME_S, DOME_T, 0.55, EAVE + 7.05, EAVE + 7.85, 8, KUP);
  K.koule(F, DOME_S, DOME_T, EAVE + 7.75, 0.38, '#c4b48a');
  K.kriz(F, DOME_S, DOME_T, EAVE + 8.35, 0.85, '#c4b48a');

  const komin = (s, t, h0, h1) => {
    K.box(F, s - 0.58, s + 0.58, t - 0.44, t + 0.44, h0, h1, KOMIN);
    K.box(F, s - 0.72, s + 0.72, t - 0.54, t + 0.54, h1, h1 + 0.22, RIM);
  };
  const hPav = EAVE + RISE_PAV, hKr = EAVE + RISE_KRIDLO;
  komin(-35.4, -19.8, hPav - 0.4, hPav + 1.55);
  komin(-35.8, 20.3, hPav - 0.4, hPav + 1.55);
  komin(35.7, -27.5, hPav - 0.4, hPav + 1.55);
  komin(35.8, 27.7, hPav - 0.4, hPav + 1.55);
  for (const t of [-8.0, -2.6, 2.6, 8.0]) komin(-32.4, t, EAVE + 2.15, EAVE + 4.35);
  for (const s of [-16, -4, 8, 18]) {
    komin(s, (J_KRIDLO.t0 + J_KRIDLO.t1) / 2, hKr - 0.4, hKr + 1.15);
    komin(s, (S_KRIDLO.t0 + S_KRIDLO.t1) / 2, hKr - 0.4, hKr + 1.15);
  }

  const pil = (s, t, ds, dt) => K.box(F, s, s + ds, t, t + dt, SOKL_H, EAVE - 0.15, RIM);
  pil(-44.15, -27.45, 0.5, 0.65);
  pil(-44.15, 27.3, 0.5, 0.65);
  pil(43.5, -38.2, 0.55, 0.5);
  pil(43.55, 37.7, 0.55, 0.5);
}
