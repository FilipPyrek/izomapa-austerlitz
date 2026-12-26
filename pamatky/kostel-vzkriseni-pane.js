// Kostel Vzkříšení Páně, Slavkov u Brna – klasicistní loď, jižní portikus, severní věž.
// Podklady: ortofoto ČÚZK, laser DMP 1G, vlastní fotky uživatele.
// Rám: +s sever, +t západ. Mapa se dívá od JZ (jižní a západní fasády).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e5d9bc';
  const ZED2 = '#efe6d0';
  const SOKL = '#c4b79c';
  const RIM = '#f3ecda';
  const STRECHA = '#9c4a30';
  const SKLO = '#3a4654';
  const SKLO2 = '#2c3642';
  const DVERE = '#3d2c22';
  const SLOUP = '#efe6d2';
  const DNO = K.dno;

  // laser: hřeben lodi ~38.8 m, věž ≥44.6 m, křídla 14.7–16.0 m
  const SOKL_H = 1.4;
  const OKAP = 23.5;
  const STRECHA_V = 15.3;
  const KRIDLO_OKAP = 11.2;
  const KRIDLO_V = 4.4;
  const PORT_H = 10.6;
  const VEZ_H = 43.9;
  const VEZ_SPIC = 49.8;

  const LOD = { s0: -26.20, s1: 28.42, t0: -11.18, t1: 11.40 };
  const PORT = { s0: -29.90, s1: -26.20, t0: -9.16, t1: 8.89 };
  const VYCH = { s0: 17.26, s1: 28.36, t0: -24.82, t1: -11.18 };
  const ZAP = { s0: 17.42, s1: 28.53, t0: 11.40, t1: 24.83 };
  const VEZ = { s: 26.55, t: 0.04, w: 8.35, d: 8.25 };

  const boxHmota = (R, h0, h1, col) => K.box(F, R.s0, R.s1, R.t0, R.t1, h0, h1, col);

  boxHmota(LOD, DNO, SOKL_H, SOKL);
  boxHmota(PORT, DNO, SOKL_H, SOKL);
  boxHmota(VYCH, DNO, SOKL_H, SOKL);
  boxHmota(ZAP, DNO, SOKL_H, SOKL);
  boxHmota(LOD, SOKL_H, OKAP, ZED);
  boxHmota(VYCH, SOKL_H, KRIDLO_OKAP, ZED);
  boxHmota(ZAP, SOKL_H, KRIDLO_OKAP, ZED);
  K.box(F, PORT.s0, PORT.s1, PORT.t0, PORT.t0 + 0.62, SOKL_H, PORT_H, ZED);
  K.box(F, PORT.s0, PORT.s1, PORT.t1 - 0.62, PORT.t1, SOKL_H, PORT_H, ZED);
  const lodPoly = [[LOD.s0, LOD.t0], [LOD.s1, LOD.t0], [LOD.s1, LOD.t1], [LOD.s0, LOD.t1]];
  K.rimsa(F, lodPoly, 8.55, 0.32, 0.18, RIM);
  K.rimsa(F, lodPoly, OKAP - 0.72, 0.72, 0.48, RIM);
  K.rimsa(F, [[VYCH.s0, VYCH.t0], [VYCH.s1, VYCH.t0], [VYCH.s1, VYCH.t1], [VYCH.s0, VYCH.t1]], KRIDLO_OKAP - 0.4, 0.4, 0.3, RIM);
  K.rimsa(F, [[ZAP.s0, ZAP.t0], [ZAP.s1, ZAP.t0], [ZAP.s1, ZAP.t1], [ZAP.s0, ZAP.t1]], KRIDLO_OKAP - 0.4, 0.4, 0.3, RIM);

  // pilastry mezi čtyřmi poli západní a východní fasády
  const pilS = [-23.3, -14.6, -5.9, 2.8, 11.5];
  for (const s of pilS) {
    K.box(F, s - 0.42, s + 0.42, LOD.t1, LOD.t1 + 0.26, SOKL_H, OKAP - 0.72, RIM);
    K.box(F, s - 0.42, s + 0.42, LOD.t0 - 0.26, LOD.t0, SOKL_H, OKAP - 0.72, RIM);
  }

  const oknaBok = (A, B, ram) => {
    K.okna(F, A, B, {
      pocet: 4, sirka: 1.2, okraj: 4.2,
      rady: [[2.5, 6.15]], sklo: SKLO, ram, ramS: 0.12, sviti: 0.2,
    });
    K.okna(F, A, B, {
      pocet: 4, sirka: 3.85, okraj: 3.7,
      rady: [[12.15, 17.35]], oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.2,
      parapet: true, sviti: 0.16,
    });
  };
  oknaBok([13.2, LOD.t1], [-24.4, LOD.t1], RIM);
  oknaBok([-24.4, LOD.t0], [13.2, LOD.t0], null);

  // jižní průčelí: portál a velké půlkruhové okno nad tympanonem
  const JZ = [-26.28, 8.55], JV = [-26.28, -8.75];
  K.dvere(F, JZ, JV, 8.65, 2.45, 5.35, { barva: DVERE, ram: RIM, ramS: 0.3 });
  K.okna(F, JZ, JV, {
    pozice: [8.65], pocet: 1, sirka: 3.7,
    rady: [[16.7, 19.55]], oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.2,
    parapet: false, sviti: 0.1,
  });
  K.box(F, -26.42, -26.18, 8.35, 9.05, SOKL_H, OKAP - 0.72, RIM);
  K.box(F, -26.42, -26.18, -9.25, -8.55, SOKL_H, OKAP - 0.72, RIM);
  // boční půlkruhová okna jižního průčelí vedle portiku
  K.okna(F, [-26.28, LOD.t1], [-26.28, 9.05], {
    pocet: 1, sirka: 1.7, rady: [[12.4, 17.6]], oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.14, sviti: 0.12,
  });
  K.okna(F, [-26.28, -9.25], [-26.28, LOD.t0], {
    pocet: 1, sirka: 1.7, rady: [[12.4, 17.6]], oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.14, sviti: 0.12,
  });

  const kridloOkna = (A, B, ram) => K.okna(F, A, B, {
    pocet: 2, sirka: 1.1, rady: [[2.3, 4.9], [6.5, 9.5]], sklo: SKLO, ram, ramS: 0.1, sviti: 0.18,
  });
  kridloOkna([VYCH.s1 - 0.8, VYCH.t0], [VYCH.s0 + 0.8, VYCH.t0], null);
  kridloOkna([ZAP.s0 + 0.8, ZAP.t1], [ZAP.s1 - 0.8, ZAP.t1], RIM);
  K.okna(F, [VYCH.s0, VYCH.t0 + 1.4], [VYCH.s0, VYCH.t1 - 0.3], {
    pocet: 3, sirka: 1.1, rady: [[2.4, 5.0], [6.6, 9.6]], sklo: SKLO, ram: null, sviti: 0.16,
  });
  K.okna(F, [ZAP.s0, ZAP.t1 - 1.4], [ZAP.s0, ZAP.t0 + 0.3], {
    pocet: 3, sirka: 1.1, rady: [[2.4, 5.0], [6.6, 9.6]], sklo: SKLO, ram: RIM, ramS: 0.1, sviti: 0.16,
  });

  // portikus
  const sloupS = -28.4;
  for (const t of [-6.2, -2.08, 2.08, 6.2]) {
    K.valec(F, sloupS, t, 0.58, 1.62, 9.7, 12, SLOUP);
    K.box(F.sub(sloupS, t), -0.8, 0.8, -0.8, 0.8, 1.4, 1.7, RIM);
    K.box(F.sub(sloupS, t), -0.86, 0.86, -0.86, 0.86, 9.55, 10.28, RIM);
  }
  K.box(F, PORT.s0 - 0.15, PORT.s1, PORT.t0 - 0.1, PORT.t1 + 0.1, 10.2, 10.72, RIM);
  K.stit(F, [PORT.s0, PORT.t1], [PORT.s0, PORT.t0], 10.72, 4.55, ZED2, 'troj', { tl: 0.7, od: -0.12 });
  K.schody(F, -31.35, PORT.s0, -6.6, 6.5, 0.02, 1.4, 6, '#cfc3a6');

  K.valba(F, LOD.s0, LOD.s1, LOD.t0, LOD.t1, OKAP, STRECHA_V, STRECHA, { osa: 's', presah: 0.42 });
  K.valba(F, VYCH.s0, VYCH.s1, VYCH.t0, VYCH.t1, KRIDLO_OKAP, KRIDLO_V, STRECHA, { osa: 't', presah: 0.3 });
  K.valba(F, ZAP.s0, ZAP.s1, ZAP.t0, ZAP.t1, KRIDLO_OKAP, KRIDLO_V, STRECHA, { osa: 't', presah: 0.3 });

  // hodiny na jižní valbě
  const hodS = LOD.s0 + 3.85;
  const hodH = OKAP + 5.35;
  K.box(F, hodS - 0.15, hodS + 1.35, -2.55, 2.55, hodH, hodH + 4.15, ZED2);
  K.hodiny(F, [hodS - 0.18, 2.05], [hodS - 0.18, -2.05], 2.05, hodH + 2.05, 1.85, {
    cifernik: '#f2ecda', ram: '#b7a57a',
  });

  // věž
  K.vez(F, VEZ.s, VEZ.t, VEZ.w, VEZ.d, OKAP - 1.2, VEZ_H, ZED2, { rimsa: RIM });
  K.rimsa(F, [
    [VEZ.s - VEZ.w / 2, VEZ.t - VEZ.d / 2], [VEZ.s + VEZ.w / 2, VEZ.t - VEZ.d / 2],
    [VEZ.s + VEZ.w / 2, VEZ.t + VEZ.d / 2], [VEZ.s - VEZ.w / 2, VEZ.t + VEZ.d / 2],
  ], OKAP + 8.6, 0.38, 0.22, RIM);
  const vezJihS = VEZ.s - VEZ.w / 2;
  K.okna(F, [vezJihS, VEZ.d / 2], [vezJihS, -VEZ.d / 2], {
    pocet: 1, sirka: 1.45, rady: [[OKAP + 3.1, OKAP + 7.5], [OKAP + 10.4, OKAP + 14.6]],
    oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.14, parapet: false, sviti: 0.08,
  });
  K.okna(F, [VEZ.s + VEZ.w / 2, -VEZ.d / 2], [VEZ.s + VEZ.w / 2, VEZ.d / 2], {
    pocet: 1, sirka: 1.35, rady: [[OKAP + 10.4, OKAP + 14.4]],
    oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, sviti: 0.06,
  });
  K.okna(F, [VEZ.s - VEZ.w / 2, VEZ.t + VEZ.d / 2], [VEZ.s + VEZ.w / 2, VEZ.t + VEZ.d / 2], {
    pocet: 1, sirka: 1.35, rady: [[OKAP + 3.1, OKAP + 7.3], [OKAP + 10.4, OKAP + 14.4]],
    oblouk: 'pul', sklo: SKLO2, ram: RIM, ramS: 0.12, parapet: false, sviti: 0.06,
  });
  K.okna(F, [VEZ.s + VEZ.w / 2, VEZ.t - VEZ.d / 2], [VEZ.s - VEZ.w / 2, VEZ.t - VEZ.d / 2], {
    pocet: 1, sirka: 1.35, rady: [[OKAP + 10.4, OKAP + 14.4]],
    oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false, sviti: 0.06,
  });
  K.rimsa(F, [
    [VEZ.s - VEZ.w / 2, VEZ.t - VEZ.d / 2], [VEZ.s + VEZ.w / 2, VEZ.t - VEZ.d / 2],
    [VEZ.s + VEZ.w / 2, VEZ.t + VEZ.d / 2], [VEZ.s - VEZ.w / 2, VEZ.t + VEZ.d / 2],
  ], VEZ_H - 0.55, 0.55, 0.32, RIM);
  K.jehlan(F, VEZ.s, VEZ.t, VEZ.w * 0.7, 0.1, VEZ_H, VEZ_SPIC, 4, STRECHA, { rot: Math.PI / 4 });
  K.kriz(F, VEZ.s, VEZ.t, VEZ_SPIC, 1.65);
}
