// Redlichova vila (Vila Austerlitz), ČSA 362, Slavkov u Brna.
// Historizující vila 1884, August Prokop. Hlavní průčelí na západ (+t), věž na severozápadě.
// Podklady: vlastní fotka uživatele, Commons, půdorys Prokop 1904, ortofoto a laser ČÚZK.
// Rám: +s sever, +t západ. Mapa se dívá od JZ (západní a jižní fasády).
export default function (M, K) {
  const F = K.F;
  const P = K.pudorys(0, F, 0.18);
  const H = K.hrany(F, P);

  const ZED = '#e0cca0';
  const ZED2 = '#ead9b4';
  const PAS = '#d0b484';
  const SOKL = '#c4ae86';
  const RIM = '#f2e8d0';
  const BOS = '#dcc79a';
  const STRECHA = '#3e474e';
  const VEZ_STR = '#384248';
  const SKLO = '#3c4a58';
  const SKLO2 = '#2e3944';
  const DVERE = '#3c2c22';
  const KOMIN = '#d5c4a0';
  const DREVO = '#6a4c32';
  const SCHOD = '#cfc3a6';

  const DNO = K.dno;
  const SOKL_H = 1.85;
  const OKAP = 11.25;
  const HREBEN = 16.55;
  const VEZ_RIM = 17.35;
  const VEZ_CIM = 18.55;
  const SPICE = 25.4;

  const VEZ = [[5.18, 3.62], [11.12, 3.48], [11.22, 8.52], [5.12, 9.48]];

  K.hranol(F, P, DNO, SOKL_H, SOKL, { vicko: false });
  K.hranol(F, P, SOKL_H, OKAP, ZED, { vicko: false });
  K.rimsa(F, P, 5.05, 0.22, 0.12, RIM);
  K.rimsa(F, P, OKAP - 0.38, 0.38, 0.28, RIM);

  for (const e of H) {
    if (e.L < 3.2 || e.soused > 0.45) continue;
    K.pasy(F, e.A, e.B, SOKL_H + 0.2, 4.85, 0.5, PAS);
  }

  const zap = H.filter((e) => e.n[1] > 0.72 && e.L > 4.5)
    .sort((a, b) => (a.A[0] + a.B[0]) - (b.A[0] + b.B[0]));
  const jih = zap[0], stred = zap[1], vezZ = zap[2];

  const rada = (A, B, poz, sir, h0, h1, ram) => K.okna(F, A, B, {
    pozice: poz, pocet: poz.length, sirka: sir, rady: [[h0, h1]],
    sklo: SKLO, ram: ram === undefined ? RIM : ram, ramS: 0.1, parapet: true, sviti: 0.22,
  });
  const troj = (e, h0, h1) => {
    const u = e.L * 0.5;
    rada(e.A, e.B, [u - 1.05, u, u + 1.05], 0.78, h0, h1);
  };
  const dvoj = (e, h0, h1) => {
    const u = e.L * 0.5;
    rada(e.A, e.B, [u - 0.55, u + 0.55], 0.72, h0, h1);
  };
  const sklep = (e) => K.okna(F, e.A, e.B, {
    pozice: [e.L * 0.5], pocet: 1, sirka: 0.85, rady: [[0.52, 1.32]],
    sklo: SKLO2, ram: null, parapet: false, sviti: 0.04,
  });

  if (jih) {
    troj(jih, 2.45, 4.55);
    troj(jih, 5.9, 8.3);
    sklep(jih);
    bosRoh(jih.A); bosRoh(jih.B);
  }
  if (stred) {
    const u = stred.L * 0.5;
    K.dvere(F, stred.A, stred.B, u, 1.12, 3.5, { barva: DVERE, ram: RIM, ramS: 0.15, h0: SOKL_H });
    rada(stred.A, stred.B, [u - 1.12, u + 1.12], 0.78, 2.45, 4.55);
    troj(stred, 5.9, 8.3);
    sklep(stred);
    schody(stred, u);
  }
  if (vezZ) {
    dvoj(vezZ, 2.5, 4.5);
    dvoj(vezZ, 5.95, 8.2);
    sklep(vezZ);
    bosRoh(vezZ.A); bosRoh(vezZ.B);
  }

  for (const e of H) {
    if (e.L < 3.4 || e.soused > 0.45) continue;
    if (zap.includes(e)) continue;
    const n = Math.max(1, Math.round(e.L / 3.4));
    K.okna(F, e.A, e.B, {
      pocet: n, sirka: 1.05, okraj: 1.2,
      rady: [[2.5, 4.45], [5.95, 8.15]],
      sklo: SKLO, ram: e.divak > 0.02 ? RIM : null, ramS: 0.09,
      parapet: e.divak > 0.02, sviti: 0.18,
    });
    if (e.divak > 0 && e.L > 5) K.okna(F, e.A, e.B, {
      pocet: Math.max(1, n - 1), sirka: 0.7, okraj: 1.5,
      rady: [[0.5, 1.28]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.04,
    });
  }

  // střechy podle ortofota: hlavní valba, jižní sedlo se štítem, západní křídlo s vikýřem
  const rise = HREBEN - OKAP;
  K.valba(F, -9.85, 10.7, -9.05, 3.55, OKAP, rise, STRECHA, { osa: 's', presah: 0.3 });
  K.sedlo(F, -11.55, -4.55, 3.35, 9.25, OKAP, 4.15, STRECHA, { osa: 't', presah: 0.26, stit: ZED2 });
  K.sedlo(F, -2.25, 4.95, 3.4, 8.65, OKAP, 3.7, STRECHA, { osa: 's', presah: 0.24, valba: [1.15, 1.15], stit: false });

  // široký vikýř středního západního křídla
  K.box(F, -0.55, 3.25, 6.15, 7.85, OKAP + 0.85, OKAP + 2.65, ZED2);
  rada([3.25, 7.85], [-0.55, 7.85], [0.55, 1.35, 2.15, 2.95], 0.62, OKAP + 1.1, OKAP + 2.4, RIM);
  K.sedlo(F, -0.7, 3.4, 6.0, 8.05, OKAP + 2.65, 0.85, STRECHA, { osa: 's', presah: 0.1, stit: ZED2 });

  K.box(F, 2.7, 3.45, 2.3, 3.05, HREBEN - 0.4, HREBEN + 1.7, KOMIN);
  K.box(F, -6.6, -5.9, -0.4, 0.3, HREBEN - 0.2, HREBEN + 1.85, KOMIN);
  K.box(F, 7.6, 8.3, -3.2, -2.5, HREBEN - 0.5, HREBEN + 1.55, KOMIN);

  if (jih) {
    K.stit(F, jih.A, jih.B, OKAP - 0.02, 4.55, ZED2, 'stupne', { n: 5, tl: 0.4, lem: RIM });
    K.okna(F, jih.A, jih.B, {
      pozice: [jih.L * 0.5], pocet: 1, sirka: 0.8, rady: [[OKAP + 1.15, OKAP + 2.35]],
      sklo: SKLO2, ram: RIM, ramS: 0.08, parapet: false, sviti: 0.08, od: 0.28,
    });
    const gs = (jih.A[0] + jih.B[0]) / 2, gt = Math.max(jih.A[1], jih.B[1]);
    K.box(F, gs - 0.1, gs + 0.1, gt - 0.02, gt + 0.16, OKAP + 4.4, OKAP + 5.05, RIM);
  }

  // věž nad střechou, cimbuří a jehlan
  K.hranol(F, VEZ, OKAP - 0.02, VEZ_RIM, ZED2, { vicko: false });
  K.rimsa(F, VEZ, VEZ_RIM - 0.3, 0.34, 0.22, RIM);
  if (vezZ) {
    rada(vezZ.A, vezZ.B, [vezZ.L * 0.38, vezZ.L * 0.62], 0.62, 13.15, 14.15);
  }
  cimburi(VEZ, VEZ_RIM, VEZ_CIM);
  const vs = 8.15, vt = 6.45;
  K.jehlan(F, vs, vt, 4.2, 0.02, VEZ_CIM - 0.08, SPICE, 4, VEZ_STR, { rot: Math.PI / 4 + 0.08 });
  K.box(F, vs - 0.52, vs + 0.52, vt + 2.05, vt + 2.75, VEZ_CIM + 1.7, VEZ_CIM + 3.35, ZED2);
  K.okna(F, [vs + 0.52, vt + 2.75], [vs - 0.52, vt + 2.75], {
    pocet: 1, sirka: 0.62, rady: [[VEZ_CIM + 1.9, VEZ_CIM + 3.1]],
    sklo: SKLO2, ram: RIM, ramS: 0.06, parapet: false, sviti: 0.05,
  });
  K.valec(F, vs, vt, 0.06, SPICE - 0.05, SPICE + 1.25, 6, '#c8c2b4');
  K.box(F, vs - 0.32, vs + 0.32, vt - 0.035, vt + 0.035, SPICE + 0.95, SPICE + 1.08, '#c8c2b4');

  // severní dřevěný arkýř
  K.box(F, 9.35, 11.15, 1.2, 2.5, 6.35, 8.65, DREVO);
  K.sedlo(F, 9.2, 11.3, 1.05, 2.65, 8.65, 1.05, STRECHA, { osa: 's', presah: 0.1, stit: DREVO });
  K.box(F, 9.5, 9.66, 2.35, 2.62, 4.7, 6.35, DREVO);
  K.box(F, 10.85, 11.02, 2.35, 2.62, 4.7, 6.35, DREVO);

  function bosRoh(Q) {
    for (let h = SOKL_H + 0.12, i = 0; h < OKAP - 0.55; h += 0.62, i++) {
      const w = i % 2 ? 0.34 : 0.22;
      K.box(F, Q[0] - w, Q[0] + w, Q[1] - 0.02, Q[1] + 0.12, h, h + 0.32, BOS);
    }
  }
  function schody(e, u) {
    const s = e.A[0] + (e.B[0] - e.A[0]) * (u / e.L);
    const t = e.A[1] + (e.B[1] - e.A[1]) * (u / e.L);
    const G = F.sub(s, t, Math.PI / 2);
    K.schody(G, 3.45, 0.06, -1.3, 1.3, 0.02, SOKL_H, 7, SCHOD);
    K.box(G, 0.0, 0.5, -1.5, 1.5, SOKL_H, SOKL_H + 0.1, SCHOD);
  }
  function cimburi(poly, h0, h1) {
    for (let i = 0; i < poly.length; i++) {
      const A = poly[i], B = poly[(i + 1) % poly.length];
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const n = Math.max(3, Math.round(L / 1.05));
      const dx = (B[0] - A[0]) / L, dy = (B[1] - A[1]) / L;
      const nx = dy, ny = -dx;
      for (let k = 0; k < n; k++) {
        if (k % 2) continue;
        const u = (k + 0.5) / n * L;
        const s = A[0] + dx * u + nx * 0.08, t = A[1] + dy * u + ny * 0.08;
        K.box(F, s - 0.36, s + 0.36, t - 0.36, t + 0.36, h0, h1 + 0.15, ZED2);
      }
    }
  }
}
