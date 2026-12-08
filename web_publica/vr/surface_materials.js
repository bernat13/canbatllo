/**
 * Materiales PBR Realistas y Ambientación Histórica de Can Batlló (La Bordeta, Barcelona)
 *
 * Sustituye los colores planos del GLB por texturas procedurales PBR de alta resolución
 * (albedo + bumpMap + roughnessMap) con proyección UV real en metros, inspiradas directamente
 * en las fotografías actuales e históricas de Can Batlló:
 *   - Paredes: ladrillo macizo catalán envejecido (tonos terracota, ocre, tostado, hollín y mortero de cal)
 *   - Techos: teja árabe mediterránea envejecida (Bloc 11, Portería, Sur, Calderas) y cubierta ondulada
 *     industrial envejecida con pátina (Gran Nau Central Bloc 8, Gran Via y Sheds Bloc 4)
 *   - Suelos: asfalto desgastado y adoquín de calle industrial en exteriores; losas de hormigón/piedra en naves
 *   - Zócalos y Torre de Agua: revoco de mortero envejecido y piedra de Montjuïc con humedad ascendente
 *   - Ventanales: cuadrícula de hierro forjado industrial con vidrio traslúcido empolvado (separado del agua del Canal)
 *   - Detalles reales de las fotos: placas esmaltadas ("BLOQUE OCHO", "BLOQUE ONCE", Calles de los 5 Continentes)
 *     y tuberías / tirantes metálicos cruzando las calles interiores.
 */

import * as THREE from 'three';

function makeSeededRand(seedInit) {
  let s = seedInit >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTex(canvas, repeatX, repeatY, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 1. Ladrillo macizo catalán envejecido (obra vista real de Can Batlló: ocre, terracota, tostado, hollín)
 *    Escala real: 1 tile (1024 px) cubre 4,5 x 4,5 metros (~44 hiladas de ladrillo real).
 */
function createCatalanBrickTextures() {
  const W = 1024, H = 1024;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rghC = makeCanvas(W, H), rctx = rghC.getContext('2d');
  const rnd = makeSeededRand(1880);

  // Mortero de cal envejecido en juntas
  ctx.fillStyle = '#9a8f7f';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#3c3c3c';
  bctx.fillRect(0, 0, W, H);
  rctx.fillStyle = '#e8e8e8';
  rctx.fillRect(0, 0, W, H);

  const rows = 44;
  const cols = 16;
  const rh = H / rows;
  const cw = W / cols;
  const mortar = 2.6;

  // Paleta real de ladrillo catalán de Can Batlló (terracota apagada, ocre arcilla, tostado, pardo oscuro)
  const palette = [
    [152, 88, 66],
    [164, 102, 74],
    [142, 78, 58],
    [172, 118, 84],
    [126, 74, 58],
    [158, 96, 72],
    [112, 68, 56],
    [176, 130, 96],
  ];

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    const bandShift = (rnd() - 0.5) * 10;
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset + mortar * 0.5;
      const y = r * rh + mortar * 0.5;
      const bw = cw - mortar;
      const bh = rh - mortar;

      const base = palette[Math.floor(rnd() * palette.length)];
      const jitter = (rnd() - 0.5) * 24 + bandShift;
      const soot = rnd() < 0.14 ? -28 * rnd() : 0;
      const cr = Math.max(48, Math.min(210, Math.round(base[0] + jitter + soot)));
      const cg = Math.max(36, Math.min(185, Math.round(base[1] + jitter * 0.8 + soot)));
      const cb = Math.max(28, Math.min(155, Math.round(base[2] + jitter * 0.65 + soot)));

      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.fillRect(x, y, bw, bh);

      // Ligero bisel superior/inferior en cada ladrillo
      ctx.fillStyle = 'rgba(255,238,215,0.08)';
      ctx.fillRect(x, y, bw, 2.2);
      ctx.fillStyle = 'rgba(30,18,12,0.14)';
      ctx.fillRect(x, y + bh - 2.2, bw, 2.2);

      // Relieve del ladrillo en bumpMap
      const bv = Math.round(168 + rnd() * 58);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, bw, bh);

      // Rugosidad variable por ladrillo
      const rv = Math.round(188 + rnd() * 48);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(x, y, bw, bh);

      // Pequeñas irregularidades y poros en la arcilla cocida
      for (let k = 0; k < 3; k++) {
        const px = x + rnd() * bw;
        const py = y + rnd() * bh;
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(42,28,22,0.12)' : 'rgba(215,198,175,0.09)';
        ctx.fillRect(px, py, 2 + rnd() * 5, 1.5 + rnd() * 3);
      }
    }
  }

  // Escorrentías verticales sutiles de lluvia, cal y hollín industrial (dan realismo inmediato!)
  for (let i = 0; i < 42; i++) {
    const sx = rnd() * W;
    const sw = 12 + rnd() * 46;
    const dark = rnd() > 0.32;
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    const col = dark ? '32,26,22' : '206,196,178';
    const a1 = 0.03 + rnd() * 0.09;
    const a2 = 0.01 + rnd() * 0.05;
    grad.addColorStop(0, `rgba(${col},${a1})`);
    grad.addColorStop(0.5, `rgba(${col},${a2})`);
    grad.addColorStop(1, `rgba(${col},${a1 * 0.85})`);
    ctx.fillStyle = grad;
    ctx.fillRect(sx, 0, sw, H);
  }

  // Grano mineral fino general
  for (let i = 0; i < 8000; i++) {
    const gx = rnd() * W, gy = rnd() * H;
    const g = rnd() > 0.5 ? 215 : 42;
    ctx.fillStyle = `rgba(${g},${g - 10},${g - 18},0.06)`;
    ctx.fillRect(gx, gy, 2, 2);
  }

  return new THREE.MeshStandardMaterial({
    name: 'Ladrillo_Catalan_Real',
    map: finalizeTex(colC, 0.22, 0.22, true),
    bumpMap: finalizeTex(bmpC, 0.22, 0.22, false),
    bumpScale: 0.14,
    roughnessMap: finalizeTex(rghC, 0.22, 0.22, false),
    roughness: 0.92,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

/**
 * 2A. Teja árabe catalana envejecida (Bloc 11, Portería, Blanqueo Sur, Calderas)
 */
function createTerracottaTileRoofMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(1896);

  ctx.fillStyle = '#5c3c2e';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, W, H);

  const cols = 16; // canales de teja árabe
  const rows = 10; // solapes horizontales
  const cw = W / cols;
  const rh = H / rows;

  const tileTones = [
    [146, 86, 60], [134, 78, 54], [160, 102, 70],
    [118, 72, 54], [150, 98, 68], [98, 68, 56], [166, 118, 82],
  ];

  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = c * cw;
      const y = r * rh;
      const tone = tileTones[Math.floor(rnd() * tileTones.length)];
      const moss = rnd() < 0.22 ? 0.22 : 0.0;
      const tr = Math.round(tone[0] * (1 - moss) + 74 * moss + (rnd() - 0.5) * 18);
      const tg = Math.round(tone[1] * (1 - moss) + 76 * moss + (rnd() - 0.5) * 15);
      const tb = Math.round(tone[2] * (1 - moss) + 62 * moss + (rnd() - 0.5) * 12);

      // Perfil cilíndrico sombreado de la teja curva
      const grad = ctx.createLinearGradient(x, 0, x + cw, 0);
      grad.addColorStop(0.0, `rgb(${Math.max(25, tr - 42)},${Math.max(20, tg - 34)},${Math.max(18, tb - 28)})`);
      grad.addColorStop(0.35, `rgb(${Math.min(220, tr + 18)},${Math.min(195, tg + 14)},${Math.min(165, tb + 10)})`);
      grad.addColorStop(0.65, `rgb(${tr},${tg},${tb})`);
      grad.addColorStop(1.0, `rgb(${Math.max(22, tr - 48)},${Math.max(18, tg - 38)},${Math.max(16, tb - 30)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, cw, rh);

      // Sombra de solape horizontal entre tejas
      ctx.fillStyle = 'rgba(22,14,10,0.42)';
      ctx.fillRect(x, y + rh - 3.5, cw, 3.5);

      const bgrad = bctx.createLinearGradient(x, 0, x + cw, 0);
      bgrad.addColorStop(0.0, '#282828');
      bgrad.addColorStop(0.45, '#e8e8e8');
      bgrad.addColorStop(1.0, '#242424');
      bctx.fillStyle = bgrad;
      bctx.fillRect(x, y, cw, rh - 2);
      bctx.fillStyle = '#181818';
      bctx.fillRect(x, y + rh - 3, cw, 3);
    }
  }

  // Pátina general de suciedad urbana y liquen
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = rnd() > 0.4 ? 'rgba(42,38,32,0.09)' : 'rgba(182,162,130,0.06)';
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 6 + rnd() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.MeshStandardMaterial({
    name: 'Teja_Arabe_Catalana',
    map: finalizeTex(colC, 0.30, 0.30, true),
    bumpMap: finalizeTex(bmpC, 0.30, 0.30, false),
    bumpScale: 0.22,
    roughness: 0.90,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });
}

/**
 * 2B. Cubierta industrial ondulada envejecida (fibrocemento / chapa gris-ocre de Nau Central, Sheds y Gran Via)
 */
function createCorrugatedIndustrialRoofMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(1962);

  // Base gris pardo cálido de placa industrial envejecida (como en foto Sant Medir)
  ctx.fillStyle = '#736d64';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, W, H);

  // Ondulaciones finas continuas
  const ribs = 32;
  const rw = W / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * rw;
    const g = ctx.createLinearGradient(x, 0, x + rw, 0);
    g.addColorStop(0.0, 'rgba(38,35,32,0.38)');
    g.addColorStop(0.45, 'rgba(218,212,202,0.22)');
    g.addColorStop(1.0, 'rgba(34,32,29,0.42)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, rw, H);

    const bg = bctx.createLinearGradient(x, 0, x + rw, 0);
    bg.addColorStop(0.0, '#363636');
    bg.addColorStop(0.5, '#dcdcdc');
    bg.addColorStop(1.0, '#303030');
    bctx.fillStyle = bg;
    bctx.fillRect(x, 0, rw, H);
  }

  // Juntas transversales entre planchas y manchas de envejecimiento / óxido suave
  for (let r = 0; r < 4; r++) {
    const y = r * (H / 4);
    ctx.fillStyle = 'rgba(26,24,22,0.42)';
    ctx.fillRect(0, y, W, 3);
    bctx.fillStyle = '#202020';
    bctx.fillRect(0, y, W, 3);
  }
  for (let i = 0; i < 160; i++) {
    const rust = rnd() < 0.35;
    ctx.fillStyle = rust
      ? `rgba(132, 82, 52, ${0.05 + rnd() * 0.09})`
      : `rgba(52, 50, 44, ${0.05 + rnd() * 0.09})`;
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 10 + rnd() * 34, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.MeshStandardMaterial({
    name: 'Cubierta_Ondulada_Industrial',
    map: finalizeTex(colC, 0.24, 0.24, true),
    bumpMap: finalizeTex(bmpC, 0.24, 0.24, false),
    bumpScale: 0.16,
    roughness: 0.84,
    metalness: 0.16,
    side: THREE.DoubleSide,
  });
}

/**
 * 3A. Calles exteriores de Can Batlló: asfalto industrial desgastado + juntas y adoquín de La Bordeta
 */
function createStreetPavimentMaterial() {
  const W = 1024, H = 1024;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(2011);

  ctx.fillStyle = '#6f6b64';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, W, H);

  // Manchas grandes de desgaste, reparaciones de asfalto y polvo ocre de obra
  for (let i = 0; i < 240; i++) {
    const x = rnd() * W, y = rnd() * H;
    const rad = 18 + rnd() * 75;
    const kind = rnd();
    if (kind < 0.45) {
      ctx.fillStyle = `rgba(74,71,67,${0.08 + rnd() * 0.12})`;
    } else if (kind < 0.78) {
      ctx.fillStyle = `rgba(148,136,118,${0.06 + rnd() * 0.09})`;
    } else {
      ctx.fillStyle = `rgba(48,46,44,${0.07 + rnd() * 0.10})`;
    }
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Traza sutil de adoquín antiguo / losas de calle bajo el desgaste
  const rows = 28, cols = 14;
  const rh = H / rows, cw = W / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off;
      const y = r * rh;
      const v = Math.round(98 + rnd() * 34);
      ctx.fillStyle = `rgba(${v},${v - 4},${v - 9},0.28)`;
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
      ctx.strokeStyle = 'rgba(42,39,35,0.22)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 1, y + 1, cw - 2, rh - 2);

      const bv = Math.round(135 + rnd() * 55);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
    }
  }

  // Grietas finas y gravilla mineral
  ctx.strokeStyle = 'rgba(34,32,30,0.28)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 16; i++) {
    let px = rnd() * W, py = rnd() * H;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (let s = 0; s < 7; s++) {
      px += (rnd() - 0.5) * 45;
      py += (rnd() - 0.5) * 45;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 14000; i++) {
    const gx = rnd() * W, gy = rnd() * H;
    const g = rnd() > 0.5 ? 196 : 38;
    ctx.fillStyle = `rgba(${g},${g - 3},${g - 6},0.09)`;
    ctx.fillRect(gx, gy, 2, 2);
    bctx.fillStyle = `rgba(${g},${g},${g},0.18)`;
    bctx.fillRect(gx, gy, 2, 2);
  }

  return new THREE.MeshStandardMaterial({
    name: 'Pavimento_Calle_CanBatllo',
    map: finalizeTex(colC, 0.16, 0.16, true),
    bumpMap: finalizeTex(bmpC, 0.16, 0.16, false),
    bumpScale: 0.12,
    roughness: 0.94,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

/**
 * 3B. Suelo interior de las naves fabriles: losas industriales de cemento y piedra desgastada
 */
function createInteriorFloorMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(1912);

  ctx.fillStyle = '#5f5950';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#424242';
  bctx.fillRect(0, 0, W, H);

  const tiles = 4;
  const step = W / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      const x = c * step + 3, y = r * step + 3, s = step - 6;
      const v = Math.round(134 + rnd() * 24);
      ctx.fillStyle = `rgb(${v},${v - 6},${v - 14})`;
      ctx.fillRect(x, y, s, s);
      const bv = Math.round(160 + rnd() * 35);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, s, s);

      for (let k = 0; k < 20; k++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(58,52,46,0.08)' : 'rgba(188,172,148,0.07)';
        ctx.beginPath();
        ctx.arc(x + rnd() * s, y + rnd() * s, 5 + rnd() * 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  for (let i = 0; i < 3200; i++) {
    const g = rnd() > 0.5 ? 205 : 52;
    ctx.fillStyle = `rgba(${g},${g - 5},${g - 10},0.07)`;
    ctx.fillRect(rnd() * W, rnd() * H, 2, 2);
  }

  return new THREE.MeshStandardMaterial({
    name: 'Suelo_Interior_Nave',
    map: finalizeTex(colC, 0.28, 0.28, true),
    bumpMap: finalizeTex(bmpC, 0.28, 0.28, false),
    bumpScale: 0.08,
    roughness: 0.88,
    metalness: 0.03,
    side: THREE.DoubleSide,
  });
}

/**
 * 4. Zócalos de piedra de Montjuïc, revoco envejecido de mortero y hormigón (Torre de Agua)
 */
function createStonePlasterMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(1878);

  ctx.fillStyle = '#bcb09c';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#9a9a9a';
  bctx.fillRect(0, 0, W, H);

  // Sillares suaves / juntas de mortero envejecido
  const rows = 8, cols = 4;
  const rh = H / rows, cw = W / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + off, y = r * rh;
      const d = Math.round((rnd() - 0.5) * 20);
      ctx.fillStyle = `rgb(${182 + d},${170 + d},${151 + d})`;
      ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
      ctx.strokeStyle = 'rgba(85,78,68,0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, cw - 2, rh - 2);
      bctx.strokeStyle = '#484848';
      bctx.lineWidth = 2.5;
      bctx.strokeRect(x + 1, y + 1, cw - 2, rh - 2);
    }
  }
  // Pátina de humedad, encofrado y polvo urbano
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rnd() > 0.45 ? 'rgba(72,66,58,0.08)' : 'rgba(225,216,198,0.08)';
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 8 + rnd() * 34, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 4500; i++) {
    const g = rnd() > 0.5 ? 218 : 66;
    ctx.fillStyle = `rgba(${g},${g - 6},${g - 12},0.07)`;
    ctx.fillRect(rnd() * W, rnd() * H, 2, 2);
    bctx.fillStyle = `rgba(${g},${g},${g},0.14)`;
    bctx.fillRect(rnd() * W, rnd() * H, 2, 2);
  }

  return new THREE.MeshStandardMaterial({
    name: 'Piedra_Montjuic_Revoco',
    map: finalizeTex(colC, 0.25, 0.25, true),
    bumpMap: finalizeTex(bmpC, 0.25, 0.25, false),
    bumpScale: 0.10,
    roughness: 0.90,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

/**
 * 5A. Ventanal industrial real de Can Batlló (cuadrícula de hierro forjado + vidrio empolvado traslúcido)
 */
function createIndustrialWindowMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const rghC = makeCanvas(W, H), rctx = rghC.getContext('2d');
  const rnd = makeSeededRand(1930);

  // Fondo de vidrio industrial azul-grisáceo oscuro con reflejo suave y polvo en bordes
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#4d6475');
  grad.addColorStop(0.5, '#667f90');
  grad.addColorStop(1, '#3b4e5c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  rctx.fillStyle = '#404040';
  rctx.fillRect(0, 0, W, H);

  // Retícula de pequeños cuarterones industriales (4x6 por tile)
  const gx = 4, gy = 6;
  const sw = W / gx, sh = H / gy;
  for (let r = 0; r < gy; r++) {
    for (let c = 0; c < gx; c++) {
      const x = c * sw, y = r * sh;
      const tint = Math.round((rnd() - 0.5) * 26);
      ctx.fillStyle = `rgba(${86 + tint},${108 + tint},${124 + tint},0.45)`;
      ctx.fillRect(x + 5, y + 5, sw - 10, sh - 10);

      // Suciedad/polvo suave en esquinas de cada cristal
      const dg = ctx.createRadialGradient(x + sw / 2, y + sh / 2, 4, x + sw / 2, y + sh / 2, sw * 0.72);
      dg.addColorStop(0, 'rgba(220,234,244,0.06)');
      dg.addColorStop(1, 'rgba(34,38,42,0.34)');
      ctx.fillStyle = dg;
      ctx.fillRect(x + 4, y + 4, sw - 8, sh - 8);

      // Barras metálicas de la carpintería industrial
      ctx.strokeStyle = '#252a30';
      ctx.lineWidth = 7;
      ctx.strokeRect(x, y, sw, sh);
      rctx.strokeStyle = '#d4d4d4';
      rctx.lineWidth = 7;
      rctx.strokeRect(x, y, sw, sh);
    }
  }

  return new THREE.MeshStandardMaterial({
    name: 'Ventanal_Industrial_CanBatllo',
    map: finalizeTex(colC, 0.55, 0.55, true),
    roughnessMap: finalizeTex(rghC, 0.55, 0.55, false),
    roughness: 0.34,
    metalness: 0.28,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
  });
}

/**
 * 5B. Agua realista orgánica (mapa de normales de ondas periódicas + cáusticas suaves + brillo físico)
 *     para el Canal de la Infanta (1820) y las 8 pilas de blanqueo/tinte de las Naves Sur.
 */
function createRealisticWaterMaterial(tintHex = [24, 82, 98], brightHex = [156, 218, 228], repeatX = 0.22, repeatY = 0.22, opacity = 0.88) {
  const S = 256;
  const colC = makeCanvas(S, S), ctx = colC.getContext('2d');
  const nrmC = makeCanvas(S, S), nctx = nrmC.getContext('2d');
  const colImg = ctx.createImageData(S, S);
  const nrmImg = nctx.createImageData(S, S);

  // Ondas periódicas sin costuras (tileable en 0..2*PI) para superficie líquida real
  const waves = [
    [2, 1, 0.32, 0.4],
    [-1, 3, 0.26, 1.7],
    [3, -2, 0.20, 2.9],
    [4, 3, 0.14, 0.9],
    [-3, -4, 0.11, 4.1],
    [6, 2, 0.08, 2.2],
    [-5, 6, 0.06, 5.0],
  ];
  const TWO_PI = Math.PI * 2;

  for (let y = 0; y < S; y++) {
    const v = (y / S) * TWO_PI;
    for (let x = 0; x < S; x++) {
      const u = (x / S) * TWO_PI;
      let h = 0, dhdu = 0, dhdv = 0;
      for (let k = 0; k < waves.length; k++) {
        const [kx, ky, amp, ph] = waves[k];
        const ang = kx * u + ky * v + ph;
        const s = Math.sin(ang);
        const c = Math.cos(ang);
        h += amp * s;
        dhdu += amp * kx * c;
        dhdv += amp * ky * c;
      }

      // Cáustica brillante suave en crestas y profundidad oscura en senos
      const caustic = Math.pow(Math.max(0, 1.0 - Math.abs(h) * 1.15), 3.2);
      const crest = Math.max(0, Math.min(1, h * 0.45 + 0.5));
      const mix = Math.min(1, crest * 0.42 + caustic * 0.45);
      const r = Math.round(tintHex[0] * (1 - mix) + brightHex[0] * mix);
      const g = Math.round(tintHex[1] * (1 - mix) + brightHex[1] * mix);
      const b = Math.round(tintHex[2] * (1 - mix) + brightHex[2] * mix);

      const idx = (y * S + x) * 4;
      colImg.data[idx] = r;
      colImg.data[idx + 1] = g;
      colImg.data[idx + 2] = b;
      colImg.data[idx + 3] = 255;

      // Normal en espacio tangente real derivada de (dh/du, dh/dv)
      const strength = 0.24;
      let nx = -dhdu * strength;
      let ny = -dhdv * strength;
      let nz = 1.0;
      const invL = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invL; ny *= invL; nz *= invL;
      nrmImg.data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      nrmImg.data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      nrmImg.data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      nrmImg.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(colImg, 0, 0);
  nctx.putImageData(nrmImg, 0, 0);

  const map = finalizeTex(colC, repeatX, repeatY, true);
  const normalMap = finalizeTex(nrmC, repeatX * 1.35, repeatY * 1.35, false);
  const mat = new THREE.MeshPhysicalMaterial({
    name: 'Agua_Realista_CanBatllo',
    map,
    normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.08,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 0.95,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
  return { mat, map, normalMap };
}

function createCanalWaterMaterial() {
  return createRealisticWaterMaterial([22, 74, 88], [154, 218, 228], 0.16, 0.26, 0.88);
}

/**
 * Superficies reales de agua ondulante en las 8 pilas de blanqueo y tinte de las Naves Sur
 * (separadas de los ventanales de ladrillo para evitar que usen textura de reja metálica!)
 */
function buildBleachingVatWaters(scene) {
  const bleachWater = createRealisticWaterMaterial([48, 128, 148], [218, 244, 250], 0.35, 0.35, 0.86);
  const indigoWater = createRealisticWaterMaterial([20, 44, 92], [92, 148, 214], 0.35, 0.35, 0.90);
  const group = new THREE.Group();
  group.name = 'NavesSurBleachingVatWaters';

  // 8 pilas en CAD X=linspace(43, 107, 8), Y=30.2..36.6 -> GL x=-57..+7, z=33.4..39.8 (centro z=36.6, y=1.50 m)
  const geo = new THREE.PlaneGeometry(4.42, 5.62);
  geo.rotateX(-Math.PI / 2);
  for (let i = 0; i < 8; i++) {
    const gx = -57.0 + (i / 7) * 64.0;
    const isIndigo = i % 3 === 2;
    const mesh = new THREE.Mesh(geo, isIndigo ? indigoWater.mat : bleachWater.mat);
    mesh.position.set(gx, 1.505, 36.6);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  scene.add(group);
  return { bleachWater, indigoWater };
}

/**
 * 6. Hierro forjado / fundición industrial patinada + Blanco encalado envejecido + Horts orgánicos
 */
function createCastIronMaterial() {
  const W = 256, H = 256;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const rnd = makeSeededRand(1888);
  ctx.fillStyle = '#2c3138';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1600; i++) {
    const rust = rnd() < 0.16;
    ctx.fillStyle = rust ? 'rgba(116,66,42,0.14)' : (rnd() > 0.5 ? 'rgba(92,98,108,0.12)' : 'rgba(18,20,24,0.18)');
    ctx.fillRect(rnd() * W, rnd() * H, 3 + rnd() * 8, 2);
  }
  return new THREE.MeshStandardMaterial({
    name: 'Hierro_Fundicion_Real',
    map: finalizeTex(colC, 0.4, 0.4, true),
    roughness: 0.52,
    metalness: 0.68,
    side: THREE.DoubleSide,
  });
}

function createAgedWhitePlasterMaterial() {
  const W = 256, H = 256;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const rnd = makeSeededRand(1943);
  ctx.fillStyle = '#e5dfd2';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(176,164,146,0.10)' : 'rgba(250,246,238,0.12)';
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 8 + rnd() * 26, 0, Math.PI * 2);
    ctx.fill();
  }
  return new THREE.MeshStandardMaterial({
    name: 'Blanco_Encalado_Real',
    map: finalizeTex(colC, 0.35, 0.35, true),
    roughness: 0.88,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

function createHortsGardenMaterial() {
  const W = 512, H = 512;
  const colC = makeCanvas(W, H), ctx = colC.getContext('2d');
  const bmpC = makeCanvas(W, H), bctx = bmpC.getContext('2d');
  const rnd = makeSeededRand(1900);

  // Tierra mediterránea fértil con surcos de cultivo y follaje orgánico
  ctx.fillStyle = '#4e4232';
  ctx.fillRect(0, 0, W, H);
  bctx.fillStyle = '#505050';
  bctx.fillRect(0, 0, W, H);

  for (let r = 0; r < 14; r++) {
    const y = r * (H / 14) + 6;
    ctx.fillStyle = 'rgba(54,88,46,0.78)';
    ctx.fillRect(0, y, W, H / 14 - 11);
    for (let k = 0; k < 70; k++) {
      const px = rnd() * W;
      const py = y + rnd() * (H / 14 - 10);
      const rad = 4 + rnd() * 11;
      const g = Math.round(78 + rnd() * 54);
      ctx.fillStyle = `rgb(${Math.round(g * 0.56)},${g},${Math.round(g * 0.48)})`;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
      bctx.fillStyle = `rgba(${170 + Math.round(rnd() * 65)},${170},${170},0.45)`;
      bctx.beginPath();
      bctx.arc(px, py, rad * 0.8, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  return new THREE.MeshStandardMaterial({
    name: 'Horts_Can_Mangala',
    map: finalizeTex(colC, 0.22, 0.22, true),
    bumpMap: finalizeTex(bmpC, 0.22, 0.22, false),
    bumpScale: 0.18,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
}

/**
 * Genera puntos uniformemente muestreados de un arco circular en el plano XZ.
 */
function sampleArcXZ(cx, cz, r, a0, a1, steps = 16) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    pts.push(new THREE.Vector3(cx + r * Math.cos(a), 0, cz + r * Math.sin(a)));
  }
  return pts;
}

function sampleLineXZ(x0, z0, x1, z1, stepLen = 2.0) {
  const dist = Math.hypot(x1 - x0, z1 - z0);
  const steps = Math.max(2, Math.round(dist / stepLen));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push(new THREE.Vector3(x0 + (x1 - x0) * t, 0, z0 + (z1 - z0) * t));
  }
  return pts;
}

function sampleCubicXZ(x0, z0, x1, z1, x2, z2, x3, z3, steps = 16) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const z = u * u * u * z0 + 3 * u * u * t * z1 + 3 * u * t * t * z2 + t * t * t * z3;
    pts.push(new THREE.Vector3(x, 0, z));
  }
  return pts;
}

function concatPolyline(chunks) {
  const out = [];
  for (const ch of chunks) {
    for (const p of ch) {
      if (out.length === 0 || out[out.length - 1].distanceToSquared(p) > 0.01) {
        out.push(p);
      }
    }
  }
  return out;
}

/**
 * Construye una cinta continua (balasto o perfil de carril) desplazada lateralmente `offset`
 * respecto a una polilínea suave en el plano XZ.
 */
function buildRailRibbonGeometry(pts, closed, offset, width, yBottom, yTop) {
  const n = pts.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  const leftPts = [];
  const rightPts = [];
  let accumDist = 0;
  const dists = [];

  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    let tx, tz;
    if (!closed && i === 0) {
      tx = next.x - cur.x; tz = next.z - cur.z;
    } else if (!closed && i === n - 1) {
      tx = cur.x - prev.x; tz = cur.z - prev.z;
    } else {
      tx = next.x - prev.x; tz = next.z - prev.z;
    }
    const tl = Math.hypot(tx, tz) || 1;
    tx /= tl; tz /= tl;
    // Normal derecha en XZ: (-tz, tx)
    const nx = -tz, nz = tx;
    const hw = width * 0.5;
    leftPts.push([cur.x + nx * (offset - hw), cur.z + nz * (offset - hw)]);
    rightPts.push([cur.x + nx * (offset + hw), cur.z + nz * (offset + hw)]);
    if (i > 0) accumDist += cur.distanceTo(pts[i - 1]);
    dists.push(accumDist);
  }

  const segCount = closed ? n : n - 1;
  let vIdx = 0;
  function addQuad(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, u0, u1) {
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz);
    uvs.push(u0, 0, u0, 1, u1, 1, u1, 0);
    indices.push(vIdx, vIdx + 1, vIdx + 2, vIdx, vIdx + 2, vIdx + 3);
    vIdx += 4;
  }

  for (let i = 0; i < segCount; i++) {
    const j = (i + 1) % n;
    const [lx0, lz0] = leftPts[i], [rx0, rz0] = rightPts[i];
    const [lx1, lz1] = leftPts[j], [rx1, rz1] = rightPts[j];
    const u0 = dists[i] * 0.5;
    const u1 = (j === 0 ? accumDist + pts[0].distanceTo(pts[n - 1]) : dists[j]) * 0.5;
    // Cara superior
    addQuad(lx0, yTop, lz0, rx0, yTop, rz0, rx1, yTop, rz1, lx1, yTop, lz1, u0, u1);
    // Lateral izquierdo
    addQuad(lx0, yBottom, lz0, lx0, yTop, lz0, lx1, yTop, lz1, lx1, yBottom, lz1, u0, u1);
    // Lateral derecho
    addQuad(rx0, yTop, rz0, rx0, yBottom, rz0, rx1, yBottom, rz1, rx1, yTop, rz1, u0, u1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Rutas ferroviarias fieles al plano de 1912 (escala 1:500, AMDSM · Inventari pág. 38):
 *  - Anillo interior con la CURVA EN S real esquivando la Chimenea octogonal (b, x=+40.2, z=+30.8):
 *    Calle de Europa -> Oceanía -> América -> Curva en S Chimenea -> Calle de Asia -> Europa
 *  - ÚNICA salida exterior real: por el Patio Noreste (x=+95.4, z=-36) hacia el Camino de Hierro (Magòria)
 *  - Ramal interior de Calle de África: gira 90° al Norte por el pasillo interior '12'' (entre el muro
 *    oeste y el Bloc 11 #62) hasta el muelle '#12''' (sin salir por la puerta principal de C/ Constitució!)
 */
export function getRailwayRoutes() {
  // 1. Anillo interior sobre calles estrechas fieles a 1912 (Europa 6 m, América 6,5 m, Oceanía/Asia 6,8 m)
  //    con la CURVA EN S real esquivando la Chimenea octogonal (b) en (41.5, 30.8)!
  const innerRing = concatPolyline([
    sampleLineXZ(47.4, -25.0, -64.4, -25.0, 2.0),
    sampleArcXZ(-64.4, -21.0, 4.0, -Math.PI / 2, -Math.PI, 14),
    sampleLineXZ(-68.4, -21.0, -68.4, 23.2, 2.0),
    sampleArcXZ(-64.4, 23.2, 4.0, Math.PI, Math.PI / 2, 14),
    sampleLineXZ(-64.4, 27.2, 28.0, 27.2, 2.0),
    // Curva en S real del plano 1912: sube al Norte (z=25.5) para esquivar la Chimenea octogonal (b),
    // baja ligeramente al Sureste (i, z=28.4) y gira al Norte por Calle de Asia (x=52.4)!
    sampleCubicXZ(28.0, 27.2, 32.5, 27.2, 33.5, 25.5, 38.0, 25.5, 14),
    sampleLineXZ(38.0, 25.5, 43.2, 25.5, 1.2),
    sampleCubicXZ(43.2, 25.5, 45.8, 25.5, 45.6, 28.4, 48.4, 28.4, 14),
    sampleArcXZ(48.4, 24.4, 4.0, Math.PI / 2, 0.0, 14),
    sampleLineXZ(52.4, 24.4, 52.4, -20.0, 2.0),
    sampleArcXZ(47.4, -20.0, 5.0, 0.0, -Math.PI / 2, 14),
  ]);

  // 2. Salida Ferroviaria Histórica Noreste (Patio NE -> Muro Este -> curva al Sur hacia Camino de Hierro / Magòria)
  const neExitBranch = concatPolyline([
    sampleLineXZ(52.4, -20.0, 52.4, -30.0, 1.5),
    sampleArcXZ(58.4, -30.0, 6.0, -Math.PI, -Math.PI / 2, 14),
    sampleLineXZ(58.4, -36.0, 99.0, -36.0, 2.0),
    sampleArcXZ(99.0, -28.0, 8.0, -Math.PI / 2, 0.0, 16),
    sampleLineXZ(107.0, -28.0, 107.0, 84.0, 2.0),
  ]);

  // Enlace curvo complementario de Europa -> Patio NE
  const neToEuropaCurve = concatPolyline([
    sampleArcXZ(58.4, -30.0, 6.0, -Math.PI / 2, -Math.PI, 12),
    sampleArcXZ(47.4, -30.0, 5.0, 0.0, Math.PI / 2, 12),
  ]);

  // Prolongación exterior Norte del Camino de Hierro (hacia Barcelona / Magòria)
  const magoriaNorth = sampleLineXZ(107.0, -28.0, 107.0, -84.0, 2.0);

  // 3. Ramal interior de Calle de África estrecha (z=0.9) + curva 90° Norte por pasillo '12'' (x=-93.2) hasta '#12'''
  const africaDockSpur = concatPolyline([
    sampleLineXZ(-68.4, -18.0, -68.4, -3.1, 1.5),
    sampleArcXZ(-72.4, -3.1, 4.0, 0.0, Math.PI / 2, 14),
    sampleLineXZ(-72.4, 0.9, -90.2, 0.9, 1.5),
    sampleArcXZ(-90.2, -2.1, 3.0, Math.PI / 2, Math.PI, 14),
    sampleLineXZ(-93.2, -2.1, -93.2, -43.5, 2.0),
  ]);

  // 4. Ruta dedicada de la Vagoneta de Carbón (Patio NE -> Calle de Asia -> Curva S Chimenea -> Calderas)
  const coalCartRoute = concatPolyline([
    sampleLineXZ(86.0, -36.0, 58.4, -36.0, 2.0),
    sampleArcXZ(58.4, -30.0, 6.0, -Math.PI / 2, -Math.PI, 12),
    sampleLineXZ(52.4, -30.0, 52.4, 24.4, 2.0),
    sampleArcXZ(48.4, 24.4, 4.0, 0.0, Math.PI / 2, 14),
    sampleCubicXZ(48.4, 28.4, 45.6, 28.4, 45.8, 25.5, 43.2, 25.5, 14),
    sampleLineXZ(43.2, 25.5, 38.0, 25.5, 1.2),
    sampleCubicXZ(38.0, 25.5, 33.5, 25.5, 32.5, 27.2, 28.0, 27.2, 14),
    sampleLineXZ(28.0, 27.2, 17.5, 27.2, 1.5),
  ]);

  // 5. Ruta dedicada de la Vagoneta de Algodón en Calle de África -> pasillo 12' -> muelle #12''
  const africaCartRoute = concatPolyline([
    sampleLineXZ(-68.4, -14.0, -68.4, -3.1, 1.5),
    sampleArcXZ(-72.4, -3.1, 4.0, 0.0, Math.PI / 2, 14),
    sampleLineXZ(-72.4, 0.9, -90.2, 0.9, 1.5),
    sampleArcXZ(-90.2, -2.1, 3.0, Math.PI / 2, Math.PI, 14),
    sampleLineXZ(-93.2, -2.1, -93.2, -42.0, 2.0),
  ]);

  return {
    innerRing,
    neExitBranch,
    neToEuropaCurve,
    magoriaNorth,
    africaDockSpur,
    coalCartRoute,
    africaCartRoute,
  };
}

export function getMainRailwayLoopPoints() {
  return getRailwayRoutes().innerRing;
}

function buildRealisticIndustrialRailway(scene) {
  const railGroup = new THREE.Group();
  railGroup.name = 'CanBatlloRailway1912';

  // Textura de madera de roble creosotado para traviesas
  const woodC = makeCanvas(256, 128);
  const wctx = woodC.getContext('2d');
  const rnd = makeSeededRand(191201);
  wctx.fillStyle = '#473628';
  wctx.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 95; i++) {
    const y = rnd() * 128;
    wctx.fillStyle = rnd() > 0.5 ? 'rgba(28,19,12,0.34)' : 'rgba(112,86,62,0.22)';
    wctx.fillRect(0, y, 256, 1.5 + rnd() * 3.5);
  }
  const sleeperMat = new THREE.MeshStandardMaterial({
    map: finalizeTex(woodC, 1, 1, true),
    roughness: 0.92,
    metalness: 0.03,
  });

  // Textura de balasto de grava triturada
  const balC = makeCanvas(512, 512);
  const bctx = balC.getContext('2d');
  bctx.fillStyle = '#5c554c';
  bctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 7500; i++) {
    const v = Math.round(60 + rnd() * 98);
    bctx.fillStyle = `rgb(${v},${v - 4},${v - 9})`;
    bctx.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 4.5, 2 + rnd() * 4.5);
  }
  const ballastMat = new THREE.MeshStandardMaterial({
    map: finalizeTex(balC, 0.5, 0.5, true),
    roughness: 0.96,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const railRustMat = new THREE.MeshStandardMaterial({ color: 0x4b382c, roughness: 0.76, metalness: 0.58, side: THREE.DoubleSide });
  const railHeadMat = new THREE.MeshStandardMaterial({ color: 0xbac2ca, roughness: 0.22, metalness: 0.93, side: THREE.DoubleSide });
  const clipMat = new THREE.MeshStandardMaterial({ color: 0x2a2e34, roughness: 0.60, metalness: 0.72 });

  const GAUGE = 1.0;
  const HALF_G = GAUGE * 0.5;
  const sleeperTransforms = [];
  const clipTransforms = [];
  const dummy = new THREE.Object3D();

  function addCurvedTrack(pts, closed) {
    // 1) Lecho de balasto continuo
    const bed = new THREE.Mesh(buildRailRibbonGeometry(pts, closed, 0.0, 2.05, 0.0, 0.035), ballastMat);
    bed.receiveShadow = true;
    railGroup.add(bed);

    // 2) Dos carriles continuos perfilados Vignoles (patín/alma oxidado + cabeza pulida brillante)
    for (const side of [-HALF_G, HALF_G]) {
      const foot = new THREE.Mesh(buildRailRibbonGeometry(pts, closed, side, 0.11, 0.055, 0.095), railRustMat);
      const web = new THREE.Mesh(buildRailRibbonGeometry(pts, closed, side, 0.042, 0.095, 0.135), railRustMat);
      const head = new THREE.Mesh(buildRailRibbonGeometry(pts, closed, side, 0.068, 0.135, 0.165), railHeadMat);
      head.castShadow = true;
      railGroup.add(foot, web, head);
    }

    // 3) Traviesas perpendiculares a la tangente real a lo largo de toda la curva (cada 0,72 m)
    const segs = closed ? pts.length : pts.length - 1;
    let carry = 0.0;
    const STEP = 0.72;
    for (let i = 0; i < segs; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const dx = b.x - a.x, dz = b.z - a.z;
      const segLen = Math.hypot(dx, dz);
      if (segLen < 1e-4) continue;
      const yaw = Math.atan2(dx, dz);
      const nx = -dz / segLen, nz = dx / segLen;

      let d = carry;
      while (d < segLen) {
        const t = d / segLen;
        const px = a.x + dx * t;
        const pz = a.z + dz * t;
        dummy.position.set(px, 0.044, pz);
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        sleeperTransforms.push(dummy.matrix.clone());

        for (const side of [-HALF_G, HALF_G]) {
          dummy.position.set(px + nx * side, 0.068, pz + nz * side);
          dummy.updateMatrix();
          clipTransforms.push(dummy.matrix.clone());
        }
        d += STEP;
      }
      carry = d - segLen;
    }
  }

  // Trazado físico fiel al plano de 1912 (anillo interior + ÚNICA salida exterior por Patio NE + muelle interior África)
  const routes = getRailwayRoutes();
  addCurvedTrack(routes.innerRing, true);
  addCurvedTrack(routes.neExitBranch, false);
  addCurvedTrack(routes.neToEuropaCurve, false);
  addCurvedTrack(routes.magoriaNorth, false);
  addCurvedTrack(routes.africaDockSpur, false);

  // InstancedMesh de todas las traviesas de roble y placas metálicas
  const sleeperGeo = new THREE.BoxGeometry(1.68, 0.058, 0.19);
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, sleeperMat, sleeperTransforms.length);
  sleeperTransforms.forEach((m, i) => sleeperInst.setMatrixAt(i, m));
  sleeperInst.receiveShadow = true;
  sleeperInst.castShadow = true;
  railGroup.add(sleeperInst);

  const clipGeo = new THREE.BoxGeometry(0.17, 0.022, 0.21);
  const clipInst = new THREE.InstancedMesh(clipGeo, clipMat, clipTransforms.length);
  clipTransforms.forEach((m, i) => clipInst.setMatrixAt(i, m));
  railGroup.add(clipInst);

  // Señal semafórica ferroviaria histórica (1912) junto al único Paso Ferroviario Noreste hacia la Magòria
  const postMat = new THREE.MeshStandardMaterial({ color: 0x2c323a, metalness: 0.65, roughness: 0.45 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb82d25, roughness: 0.45 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.5 });
  for (const sz of [-31.0]) {
    const sem = new THREE.Group();
    sem.position.set(103.5, 0, sz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 6.2, 10), postMat);
    pole.position.y = 3.1;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 0.06), redMat);
    arm.position.set(0.65, 5.4, 0);
    arm.rotation.z = 0.28;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.29, 0.07), whiteMat);
    stripe.position.set(0.95, 5.48, 0);
    stripe.rotation.z = 0.28;
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x38d97c, emissive: 0x16a34a, emissiveIntensity: 1.5 })
    );
    lamp.position.set(0, 5.85, 0.16);
    sem.add(pole, arm, stripe, lamp);
    railGroup.add(sem);
  }

  scene.add(railGroup);
  return railGroup;
}

/**
 * Placas esmaltadas reales de las calles y bloques de Can Batlló + tuberías aéreas entre naves
 */
function addAuthenticFactoryDetails(scene) {
  const details = new THREE.Group();
  details.name = 'CanBatlloAuthenticDetails';

  function makePlaque(line1, line2, w, h, bg = '#15191f', fg = '#f5f2ea', border = '#d4c9b4') {
    const W = 1024;
    const H = Math.max(160, Math.round(W * (h / w)));
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const pad = Math.max(10, Math.round(H * 0.06));
    ctx.strokeStyle = border;
    ctx.lineWidth = Math.max(6, Math.round(H * 0.04));
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    function drawAutoFit(text, yPos, maxPx, minPx, fontFamily) {
      let px = maxPx;
      const maxW = W - pad * 5;
      ctx.font = `bold ${px}px ${fontFamily}`;
      while (px > minPx && ctx.measureText(text).width > maxW) {
        px -= 2;
        ctx.font = `bold ${px}px ${fontFamily}`;
      }
      ctx.fillText(text, W / 2, yPos);
    }

    if (line2) {
      ctx.fillStyle = fg;
      drawAutoFit(line1, H * 0.37, Math.round(H * 0.34), 22, 'Georgia, serif');
      ctx.fillStyle = '#e5cf9c';
      drawAutoFit(line2, H * 0.72, Math.round(H * 0.22), 16, 'Inter, system-ui, sans-serif');
    } else {
      ctx.fillStyle = fg;
      drawAutoFit(line1, H * 0.52, Math.round(H * 0.40), 24, 'Georgia, serif');
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide })
    );
  }

  // Letrero monumental sobre el Portón de C/ Constitució (mirando hacia el Oeste -X, centrado en z=0.9)
  const gateSign = makePlaque('SOBRINOS DE JUAN BATLLÓ', 'FÁBRICA DE HILADOS Y TEJIDOS · 1880', 6.4, 0.85, '#191d24', '#faf5e8', '#c9a96e');
  gateSign.position.set(-95.88, 5.82, 0.9);
  gateSign.rotation.y = -Math.PI / 2;
  details.add(gateSign);

  // Placas esmaltadas históricas de naves (1880–1912, discretas y pegadas a fachada)
  const plaques = [
    ['GRAN NAVE CENTRAL', 'HILADOS Y TEJIDOS · 1880', -65.24, 4.3, -13.5, -Math.PI / 2],
    ['ALMACÉN DE ALGODÓN', 'NAVE #62 · EXPEDICIÓN', -71.72, 4.4, -19.5, Math.PI / 2],
    ['NAVE DE REPASO (#8–11)', 'CLASIFICACIÓN Y TALLERES · 1902', -40.0, 4.4, -27.80, 0],
    ['NAVES EN SHEDS (#63)', 'TEJIDOS · DIENTES DE SIERRA', 21.0, 4.1, -27.86, 0],
    ['NAVE DE ESTAMPADOS (#55)', 'ESTAMPACIÓN Y APRESTOS · 1883', 55.58, 4.6, 8.0, -Math.PI / 2],
    ['PORTERÍA Y DIRECCIÓN', 'OFICINAS Y CONTABILIDAD (#15–17)', -82.4, 4.3, 3.72, Math.PI],
    ['BLANQUEO Y TINTES', 'NAVES SUR (#22–31) · CANAL INFANTA', -25.0, 4.1, 30.44, Math.PI],
    ['PASO AL CAMINO DE HIERRO', 'LÍNEA DE LA MAGÒRIA · 1912', 95.4, 5.65, -36.0, Math.PI / 2],
  ];
  plaques.forEach(([l1, l2, x, y, z, ry, bg, fg, border]) => {
    const p = makePlaque(l1, l2, 2.35, 0.72, bg, fg, border);
    p.position.set(x, y, z);
    p.rotation.y = ry;
    details.add(p);
  });

  // Placas urbanas reales de esquina de calle (estilo cerámica/esmalte azul de Barcelona, 1,22 × 0,42 m, pegadas al ladrillo!)
  function makeStreetCornerPlaque(streetName) {
    const W = 768, H = 264;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    // Borde cerámico exterior blanco hueso + fondo azul esmaltado urbano
    ctx.fillStyle = '#f8f5ee';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1b3b6f';
    ctx.fillRect(10, 10, W - 20, H - 20);
    ctx.strokeStyle = '#f8f5ee';
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 20, W - 40, H - 40);
    // Pequeños remaches de fijación en las 4 esquinas
    ctx.fillStyle = '#cbd5e1';
    for (const [rx, ry] of [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let px = 64;
    ctx.font = `bold ${px}px Georgia, serif`;
    while (px > 26 && ctx.measureText(streetName).width > W - 110) {
      px -= 2;
      ctx.font = `bold ${px}px Georgia, serif`;
    }
    ctx.fillText(streetName, W / 2, H / 2 + 2);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xd8d3c8, roughness: 0.55, metalness: 0.25 });
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.32, metalness: 0.12 });
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.42, 0.03),
      [frameMat, frameMat, frameMat, frameMat, faceMat, frameMat]
    );
    return box;
  }

  // Colocadas en las esquinas reales de cada calle (a ~3,25 m en fachadas de naves y 2,12 m en el muro de 2,45 m)
  const streetCornerPlaques = [
    // C/ de la Constitució (muro perimetral oeste junto al Portón)
    ['C/ DE LA CONSTITUCIÓ', -96.22, 2.12, -3.6, -Math.PI / 2],
    ['C/ DE LA CONSTITUCIÓ', -96.22, 2.12, 5.4, -Math.PI / 2],
    // Calle de África (ambas esquinas al entrar y al llegar a C/ Oceanía)
    ['CALLE DE ÁFRICA', -89.6, 3.25, -1.94, 0],
    ['CALLE DE ÁFRICA', -91.0, 3.25, 3.74, Math.PI],
    ['CALLE DE ÁFRICA', -73.2, 3.25, -1.94, 0],
    // Calle de Oceanía (esquinas en cruces con C/ África, C/ Europa y C/ América)
    ['CALLE DE OCEANÍA', -71.74, 3.25, -3.4, Math.PI / 2],
    ['CALLE DE OCEANÍA', -65.24, 3.25, -20.5, -Math.PI / 2],
    ['CALLE DE OCEANÍA', -65.24, 3.25, 22.5, -Math.PI / 2],
    // Calle de Europa (esquinas oeste en C/ Oceanía y este en C/ Asia)
    ['CALLE DE EUROPA', -63.4, 3.25, -22.14, Math.PI],
    ['CALLE DE EUROPA', -63.4, 3.25, -27.80, 0],
    ['CALLE DE EUROPA', 47.4, 3.25, -22.14, Math.PI],
    ['CALLE DE EUROPA', 47.0, 3.25, -27.86, 0],
    // Calle de América (esquinas oeste en C/ Oceanía y este junto a Calderas/C/ Asia)
    ['CALLE DE AMÉRICA', -63.4, 3.25, 24.14, 0],
    ['CALLE DE AMÉRICA', -63.4, 3.25, 30.44, Math.PI],
    ['CALLE DE AMÉRICA', 47.4, 3.25, 24.14, 0],
    // Calle de Asia (esquinas norte en C/ Europa y sur en C/ América)
    ['CALLE DE ASIA', 49.25, 3.25, -20.4, Math.PI / 2],
    ['CALLE DE ASIA', 55.58, 3.25, -30.5, -Math.PI / 2],
    ['CALLE DE ASIA', 49.25, 3.25, 22.4, Math.PI / 2],
    // Calle de la Virgen del Rosario (esquinas del patio norte)
    ['C/ VIRGEN DEL ROSARIO', -63.4, 3.25, -48.19, Math.PI],
    ['C/ VIRGEN DEL ROSARIO', -17.5, 3.25, -48.19, Math.PI],
    // Paseo Sur (esquinas frente a los Horts y el Canal de la Infanta)
    ['PASEO SUR · HORTS', -63.4, 3.25, 47.47, 0],
    ['PASEO SUR · HORTS', 13.0, 3.25, 47.47, 0],
  ];
  streetCornerPlaques.forEach(([name, x, y, z, ry]) => {
    const sp = makeStreetCornerPlaque(name);
    sp.position.set(x, y, z);
    sp.rotation.y = ry;
    details.add(sp);
  });

  // Tuberías y tirantes metálicos aéreos cruzando Calle de Europa (6,0 m) y Calle de América (6,5 m)
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x2a2f36, metalness: 0.65, roughness: 0.48 });
  for (const px of [-46, -24, 6, 32]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 6.6, 8), pipeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(px, 5.8, -25.0);
    details.add(pipe);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 6.6, 6), pipeMat);
    cable.rotation.x = Math.PI / 2;
    cable.position.set(px + 1.2, 5.2, -25.0);
    details.add(cable);
  }
  for (const px of [-36, -10, 18]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 7.0, 8), pipeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(px, 5.4, 27.2);
    details.add(pipe);
  }

  scene.add(details);
  return details;
}

/**
 * Aplica los materiales PBR realistas sobre todo el modelo GLB cargado y el suelo exterior
 */
export function applyCanBatlloRealisticMaterials(gltfScene, scene, extGround) {
  const brickMat = createCatalanBrickTextures();
  const clayRoofMat = createTerracottaTileRoofMaterial();
  const corrRoofMat = createCorrugatedIndustrialRoofMaterial();
  const streetMat = createStreetPavimentMaterial();
  const interiorFloorMat = createInteriorFloorMaterial();
  const stoneMat = createStonePlasterMaterial();
  const windowMat = createIndustrialWindowMaterial();
  const canalWater = createCanalWaterMaterial();
  const ironMat = createCastIronMaterial();
  const whiteMat = createAgedWhitePlasterMaterial();
  const hortsMat = createHortsGardenMaterial();

  // Nodos que llevan cubierta de teja árabe tradicional frente a cubierta industrial ondulada
  const clayTileNodes = new Set([
    'Bloc11_Nave_Comunitaria_Techo',
    'Naves_Sur_Blanqueo_Techo',
    'Porteria_y_Almacen_Oeste_Techo',
    'Naves_Amadeu_Oller_Bloc12_Techo',
    'Calderas_Techo',
  ]);

  gltfScene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const matName = obj.material.name || '';
    const nodeName = obj.name || (obj.parent && obj.parent.name) || '';

    // Asegurar UVs en metros reales incluso si un mesh no los trajera
    if (!obj.geometry.attributes.uv && obj.geometry.attributes.position) {
      const pos = obj.geometry.attributes.position;
      const nrm = obj.geometry.attributes.normal;
      const uvs = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        const ax = nrm ? Math.abs(nrm.getX(i)) : 0;
        const ay = nrm ? Math.abs(nrm.getY(i)) : 1;
        const az = nrm ? Math.abs(nrm.getZ(i)) : 0;
        if (ay >= ax && ay >= az) {
          uvs[i * 2] = pos.getX(i);
          uvs[i * 2 + 1] = pos.getZ(i);
        } else if (ax >= az) {
          uvs[i * 2] = pos.getZ(i);
          uvs[i * 2 + 1] = pos.getY(i);
        } else {
          uvs[i * 2] = pos.getX(i);
          uvs[i * 2 + 1] = pos.getY(i);
        }
      }
      obj.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }

    if (matName === 'Ladrillo_Catalan') {
      obj.material = brickMat;
    } else if (matName === 'Teja_Pizarra') {
      obj.material = clayTileNodes.has(nodeName) ? clayRoofMat : corrRoofMat;
    } else if (matName === 'Piedra_Montjuic') {
      obj.material = stoneMat;
    } else if (matName === 'Blanco_Encalado') {
      obj.material = whiteMat;
    } else if (matName === 'Hierro_Forjado') {
      obj.material = ironMat;
    } else if (matName === 'Pavimento_Adoquin') {
      obj.material = nodeName === 'Terreno_y_Calles' ? streetMat : interiorFloorMat;
    } else if (matName === 'Azul_Vidrio_Agua') {
      obj.material = nodeName === 'Terreno_y_Calles' ? canalWater.mat : windowMat;
    } else if (matName === 'Verde_Horts') {
      obj.material = hortsMat;
    }
  });

  // Mejorar también el suelo exterior circundante de La Bordeta
  if (extGround) {
    const extMat = streetMat.clone();
    extMat.map = streetMat.map.clone();
    extMat.map.repeat.set(90, 90);
    extMat.map.needsUpdate = true;
    extMat.bumpMap = streetMat.bumpMap.clone();
    extMat.bumpMap.repeat.set(90, 90);
    extMat.bumpMap.needsUpdate = true;
    extMat.color.setHex(0x8e867c);
    extGround.material = extMat;
  }

/**
 * Dos capas diferenciadas de paneles 3D flotantes de alta legibilidad (1024 × 256 px con autoajuste de texto):
 *  1) CAPA HISTÓRICA 1880–1912 (activada por defecto · [B]): nombres y usos fabriles originales del plano de 1912.
 *  2) CAPA ACTUAL / ORIENTACIÓN HOY (desactivada por defecto · [C]): Blocs actuales (Bloc 11, Bloc 8, Bloc 7 EMAV,
 *     Bloc 4 BCN, Bloc 2, Àrea de Joc Infantil, Parc de Can Batlló, Sant Medir, FGC Magòria) para orientarse hoy.
 * Las alturas Y están escalonadas (+5,8 m en la capa actual) para que puedan activarse ambas a la vez sin solaparse.
 */
function buildBlocLocatorLabels(scene) {
  const historicalGroup = new THREE.Group();
  historicalGroup.name = 'CanBatlloLabels1912';
  historicalGroup.visible = true; // Históricos 1912 activos por defecto ([B])

  const currentGroup = new THREE.Group();
  currentGroup.name = 'CanBatlloLabelsActuales';
  currentGroup.visible = false; // Actuales / orientación DESACTIVADOS por defecto ([C])

  function drawFittedText(ctx, text, x, y, maxW, maxPx, minPx, weight = 'bold') {
    let px = maxPx;
    ctx.font = `${weight} ${px}px Inter, system-ui, sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `${weight} ${px}px Inter, system-ui, sans-serif`;
    }
    ctx.fillText(text, x, y);
  }

  function makeReadablePanelSprite({
    eraTag, title, sub, accentHex, bgHex, pillBg, pillFg, titleColor, subColor, scaleW = 17.5,
  }) {
    const W = 1024, H = 256;
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');

    // Fondo con esquinas redondeadas y borde grueso nítido
    ctx.fillStyle = bgHex;
    ctx.beginPath();
    ctx.roundRect(14, 14, W - 28, H - 28, 30);
    ctx.fill();
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 12;
    ctx.stroke();

    // Franja superior con pastilla de época ("1912" vs "AVUI") para distinción instantánea
    ctx.fillStyle = pillBg;
    ctx.beginPath();
    ctx.roundRect(42, 34, 210, 44, 14);
    ctx.fill();
    ctx.fillStyle = pillFg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 26px Inter, system-ui, sans-serif';
    ctx.fillText(eraTag, 147, 57);

    // Título principal autoajustado (nunca desborda ni se corta)
    ctx.fillStyle = titleColor;
    ctx.textAlign = 'left';
    drawFittedText(ctx, title, 272, 60, W - 314, 48, 30, 'bold');

    // Línea divisoria sutil
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(42, 108);
    ctx.lineTo(W - 42, 108);
    ctx.stroke();

    // Subtítulo grande y centrado con alto contraste
    ctx.fillStyle = subColor;
    ctx.textAlign = 'center';
    drawFittedText(ctx, sub, W / 2, 168, W - 96, 40, 26, '600');

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    // depthTest: true para que los edificios tapen de verdad los carteles que están detrás!
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      opacity: 0.94,
    });
    const sp = new THREE.Sprite(mat);
    const baseW = scaleW;
    const baseH = scaleW * (H / W);
    sp.scale.set(baseW, baseH, 1);
    sp.userData.baseW = baseW;
    sp.userData.baseH = baseH;
    return sp;
  }

  const allLabelSprites = [];

  // 1) CAPA HISTÓRICA (1880–1912 · Solo edificios principales; las calles llevan sus placas reales de esquina!)
  const historicalPins = [
    ['GRAN NAU CENTRAL (#45–53)', 'Filatures i Teixits de Cotó · 700 telers (1880)', -8, 22.0, 2, '#f59e0b'],
    ['MAGATZEM DE COTÓ (#62)', 'Bales de cotó i muelle interior · passadís 12\'', -82, 15.2, -27, '#d97706'],
    ['NAU NORD (#8–11)', 'Repàs, classificació i tallers auxiliars (1902)', -40, 14.8, -39, '#d97706'],
    ['NAUS EN SHEDS (#63)', 'Teixits sota dents de serra (llum cenital nord)', 19, 12.6, -43, '#d97706'],
    ['NAU GRAN VIA (#55)', 'Estampació de cilindres i Aprestos (Medalla 1888)', 74, 17.6, 1, '#f59e0b'],
    ['PORTERIA I DIRECCIÓ (#15–17)', 'Portó de ferro · accés carreter a C/ d\'Àfrica', -83, 14.2, 17, '#b45309'],
    ['ESQUINA SUD-OEST (#18–21)', 'Tancament fabril Constitució / Parcerisa', -80, 13.6, 41, '#b45309'],
    ['NAUS SUD (#22–31)', 'Blanqueig i Tints (entre Nau Central i els Horts)', -25, 12.0, 38, '#b45309'],
    ['XEMENEIA 35 m (b) I CALDERES', 'Vapor, carbó i curva ferroviària en S', 41.5, 37.8, 30.8, '#ea580c'],
    ['TORRE DE L\'AIGUA (#56–60)', 'Dipòsit, subestació i Pas Ferroviari NE', 76, 18.6, -52, '#d97706'],
    ['NAUS VIRGEN DEL ROSARIO (#1–7)', 'Façana Nord · C/ Mossèn Amadeu Oller', -36, 12.2, -60, '#b45309'],
    ['CANAL DE LA INFANTA I HORTS', 'Regadiu (1820) i Horts de Can Mangala · C/ Parcerisa', -8, 7.2, 65, '#38bdf8'],
    ['GRAN VIA · CAMINO DE HIERRO →', 'Enllaç exterior Magòria (via mètrica 1912)', 113, 10.2, 2, '#94a3b8'],
  ];

  for (const [title, sub, x, y, z, acc] of historicalPins) {
    const sp = makeReadablePanelSprite({
      eraTag: '1880–1912',
      title,
      sub,
      accentHex: acc,
      bgHex: 'rgba(15, 20, 32, 0.94)',
      pillBg: '#b45309',
      pillFg: '#fef3c7',
      titleColor: '#fde68a',
      subColor: '#e2e8f0',
      scaleW: 10.4,
    });
    sp.position.set(x, y, z);
    historicalGroup.add(sp);
    allLabelSprites.push(sp);
  }

  // 2) CAPA ACTUAL / ORIENTACIÓN HOY (Desactivada por defecto · [C] · Para ubicarse hoy en Can Batlló!)
  const currentPins = [
    ['BLOC 8 · FUTUR ARXIU HISTÒRIC', 'Arxiu de la Ciutat de Barcelona · Projecte Àgora (BCIL)', -8, 25.5, 2, '#10b981'],
    ['BLOC 11 (ALA OEST) · ESPAI COMUNITARI', 'Bar · Biblioteca Josep Pons · Rocòdrom (11/06/2011)', -82, 18.4, -27, '#22c55e'],
    ['BLOC 11 (CANTONADA DE LA L)', 'Tallers comunitaris · enllaç entre ala Oest i ala Sud', -80, 17.0, 34, '#22c55e'],
    ['BLOC 11 (ALA SUD · EN L FINS XEMENEIA)', 'Naus Sud al costat del Bloc 8 · tallers i espais veïnals', -25, 15.2, 38, '#22c55e'],
    ['BLOC 2 · FUNDACIÓ SALVADOR SEGUÍ', 'Local 8 · Memòria obrera · La Nau · Entitats', -40, 18.0, -39, '#14b8a6'],
    ['BLOC 4 · BLOC4BCN', 'Gran Pol Cooperatiu i Economia Social (4.500 m²)', 19, 15.8, -43, '#06b6d4'],
    ['BLOC 7 · EMAV (GRAN VIA 173)', 'Escola de Mitjans Audiovisuals (torre afegida post-1930)', 74, 21.0, 1, '#10b981'],
    ['ÀREA DE JOC INFANTIL · LA BATLLONA', 'Superàrea 1.000 m² · Antic Bloc 12 (fora del portó 1912)', -108, 9.2, -7, '#22c55e'],
    ['CARRER DE L\'ONZE DE JUNY', 'Accés principal actual des de C/ Constitució 19', -106, 9.2, -26, '#38bdf8'],
    ['PARC DE CAN BATLLÓ · ZONA ESPORTIVA', 'Pulmó verd sobre els antics Horts i el Canal de la Infanta', -22, 11.2, 59, '#22c55e'],
    ['HORT DE CAN BATLLÓ', 'Horts comunitaris · costat C/ Constitució / Parcerisa', -86, 11.5, 58, '#22c55e'],
    ['SANT MEDIR / C/ AMADEU OLLER', 'Església de Sant Medir i barri de la Bordeta', -36, 15.6, -68, '#38bdf8'],
    ['GRAN VIA · FGC MAGÒRIA–LA CAMPANA', 'Sortida cap a Plaça Cerdà / Plaça Espanya →', 113, 13.8, 2, '#38bdf8'],
  ];

  for (const [title, sub, x, y, z, acc] of currentPins) {
    const sp = makeReadablePanelSprite({
      eraTag: 'AVUI · HOY',
      title,
      sub,
      accentHex: acc,
      bgHex: 'rgba(6, 44, 38, 0.95)',
      pillBg: '#10b981',
      pillFg: '#022c22',
      titleColor: '#a7f3d0',
      subColor: '#f0fdf4',
      scaleW: 10.8,
    });
    sp.position.set(x, y, z);
    currentGroup.add(sp);
    allLabelSprites.push(sp);
  }

  scene.add(historicalGroup, currentGroup);

  function updateProximity(camPos, isOrbit) {
    if (!camPos) return;
    // A pie: solo se muestran edificios cercanos (< 50 m, con desvanecimiento suave desde 32 m).
    // En vista aérea/órbita: rango amplio para leer toda la planta desde arriba.
    const fadeStart = isOrbit ? 190 : 32;
    const fadeEnd = isOrbit ? 310 : 50;
    const scaleMul = isOrbit ? 1.55 : 1.0;

    for (let i = 0; i < allLabelSprites.length; i++) {
      const sp = allLabelSprites[i];
      const dx = sp.position.x - camPos.x;
      const dy = sp.position.y - camPos.y;
      const dz = sp.position.z - camPos.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist >= fadeEnd) {
        sp.visible = false;
      } else {
        sp.visible = true;
        const alpha = dist <= fadeStart ? 0.94 : 0.94 * (1 - (dist - fadeStart) / (fadeEnd - fadeStart));
        sp.material.opacity = alpha;
        sp.scale.set(sp.userData.baseW * scaleMul, sp.userData.baseH * scaleMul, 1);
      }
    }
  }

  return { historicalGroup, currentGroup, updateProximity };
}

/**
 * Reconstrucción fiel de los techos históricos de la Nave de Gran Via (#55 / actual EMAV):
 *  1) Planta Baja (crujías laterales): forjado de VOLTA CATALANA (bóvedas rebajadas de ladrillo visto
 *     entre viguetas metálicas roblonadas IPE apoyadas en la retícula de pilares de fundición).
 *  2) Cubierta Superior (vinculada al nodo desmontable Nau_GranVia_Estampats_Techo para levantarse con [T]):
 *     ENCAVALLADES históricas de madera de pino envejecido + tirantes metálicos tipo Polonceau,
 *     pendolones, jabalcones, correas longitudinales y cabios rítmicos (exactos a foto 1896 y proyecto EMAV!).
 */
function buildEmavHistoricCeilings(gltfScene, brickMat, ironMat) {
  let gvStruct = null;
  let gvRoof = null;
  gltfScene.traverse((obj) => {
    if (obj.name === 'Nau_GranVia_Estampats_Estructura') gvStruct = obj;
    if (obj.name === 'Nau_GranVia_Estampats_Techo') gvRoof = obj;
  });

  // Textura de madera envejecida de pino industrial para encavallades, correas y cabios
  const wC = makeCanvas(256, 256);
  const wctx = wC.getContext('2d');
  const rnd = makeSeededRand(1883);
  wctx.fillStyle = '#5c422c';
  wctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) {
    const y = rnd() * 256;
    wctx.fillStyle = rnd() > 0.5 ? 'rgba(38,24,14,0.34)' : 'rgba(132,98,66,0.22)';
    wctx.fillRect(0, y, 256, 1.5 + rnd() * 3.5);
  }
  const timberMat = new THREE.MeshStandardMaterial({
    name: 'Madera_Encavallada_EMAV',
    map: finalizeTex(wC, 0.5, 0.5, true),
    roughness: 0.86,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  // 1) VOLTES CATALANES en las dos naves laterales de Planta Baja (x = 56.5..64.4 y x = 81.6..89.5, y = 4.65 m)
  if (gvStruct) {
    const vaultsGrp = new THREE.Group();
    vaultsGrp.name = 'EmavVoltesCatalanes';
    const bayZs = [-25, -15, -5, 5, 15, 25];
    const vaultSpanX = 7.9;
    const beamMat = ironMat;

    // Vigas metálicas longitudinales apoyadas en los pilares laterales (x = 64.4 y x = 81.6)
    for (const bx of [64.4, 81.6]) {
      const longBeam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 64.0), beamMat);
      longBeam.position.set(bx, 4.65, 1.0);
      vaultsGrp.add(longBeam);
    }

    // Viguetas transversales IPE cada 2,5 m + arcos rebajados de Volta Catalana de ladrillo visto
    const archRadius = 2.6;
    const archArc = 2 * Math.asin(1.25 / archRadius); // luz exacta de 2,50 m entre viguetas!
    const vaultGeo = new THREE.CylinderGeometry(
      archRadius, archRadius, vaultSpanX, 12, 1, true,
      -archArc * 0.5, archArc
    );
    // Eje del cilindro a lo largo de X y clave del arco curvada hacia arriba (+Y) en el plano YZ
    vaultGeo.rotateZ(Math.PI / 2);
    vaultGeo.rotateX(-Math.PI / 2);

    const vaultBrickMat = brickMat.clone();
    vaultBrickMat.side = THREE.DoubleSide;

    for (const [cx, sign] of [[60.45, -1], [85.55, 1]]) {
      // Barandilla metálica de la galería superior mirando hacia el atrio central
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 62.0), beamMat);
      rail.position.set(cx - sign * 3.85, 5.45, 1.0);
      vaultsGrp.add(rail);

      for (let vz = -28.75; vz <= 30.0; vz += 2.5) {
        const joist = new THREE.Mesh(new THREE.BoxGeometry(vaultSpanX, 0.24, 0.16), beamMat);
        joist.position.set(cx, 4.66, vz);
        vaultsGrp.add(joist);
        if (vz <= 28.0) {
          const arch = new THREE.Mesh(vaultGeo, vaultBrickMat);
          // Posicionar el arco para que arranque en y = 4.66 y suba ~0.42 m en la clave
          arch.position.set(cx, 4.66 - archRadius * Math.cos(archArc * 0.5), vz + 1.25);
          vaultsGrp.add(arch);
        }
      }
    }
    // Pasarelas de forjado sobre las bóvedas (y = 5.02 m) para sostener la planta superior
    for (const cx of [60.45, 85.55]) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(vaultSpanX, 0.12, 62.0), timberMat);
      slab.position.set(cx, 5.02, 1.0);
      vaultsGrp.add(slab);
    }
    gvStruct.add(vaultsGrp);
  }

  // 2) ENCAVALLADES HISTÓRICAS (Cerchas Polonceau / madera y hierro + correas + cabios) en Nau_GranVia_Estampats_Techo
  if (gvRoof) {
    const trussGrp = new THREE.Group();
    trussGrp.name = 'EmavEncavalladesHistoriques';

    const spanHalf = 8.4; // mitad de cada nave gemela (16.8 m de luz)
    const rise = 3.45;    // de y=8.95 a cumbrera y=12.40
    const rafterLen = Math.hypot(spanHalf, rise);
    const slopeAng = Math.atan2(rise, spanHalf);

    function addBeam3D(p0, p1, thickness, mat) {
      const len = p0.distanceTo(p1);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(thickness, thickness, len), mat);
      mesh.position.copy(p0).add(p1).multiplyScalar(0.5);
      mesh.lookAt(p1);
      trussGrp.add(mesh);
    }

    // 11 pares de cerchas Polonceau/cuchillo a lo largo de los 66 m (cada 5 m: z = -25..+25)
    for (let tz = -25; tz <= 25; tz += 5) {
      for (const cx of [64.4, 81.6]) {
        const pL = new THREE.Vector3(cx - spanHalf, 8.95, tz);
        const pR = new THREE.Vector3(cx + spanHalf, 8.95, tz);
        const pTop = new THREE.Vector3(cx, 8.95 + rise, tz);
        const pMidL = new THREE.Vector3(cx - spanHalf * 0.5, 8.95 + rise * 0.5, tz);
        const pMidR = new THREE.Vector3(cx + spanHalf * 0.5, 8.95 + rise * 0.5, tz);
        const pLowC = new THREE.Vector3(cx, 9.35, tz); // tirante Polonceau ligeramente realzado en centro!
        const pLowL = new THREE.Vector3(cx - spanHalf * 0.44, 9.10, tz);
        const pLowR = new THREE.Vector3(cx + spanHalf * 0.44, 9.10, tz);

        // Pares inclinados de madera maciza
        addBeam3D(pL, pTop, 0.24, timberMat);
        addBeam3D(pR, pTop, 0.24, timberMat);
        // Tornapuntas / bielas comprimidas Polonceau de madera
        addBeam3D(pMidL, pLowL, 0.18, timberMat);
        addBeam3D(pMidR, pLowR, 0.18, timberMat);
        // Pendolón central y tirantes tensados de hierro forjado (geometría clásica Polonceau!)
        addBeam3D(pTop, pLowC, 0.10, ironMat);
        addBeam3D(pL, pLowL, 0.08, ironMat);
        addBeam3D(pR, pLowR, 0.08, ironMat);
        addBeam3D(pLowL, pLowC, 0.08, ironMat);
        addBeam3D(pLowR, pLowC, 0.08, ironMat);
        addBeam3D(pMidL, pLowC, 0.07, ironMat);
        addBeam3D(pMidR, pLowC, 0.07, ironMat);
        addBeam3D(pTop, pLowL, 0.07, ironMat);
        addBeam3D(pTop, pLowR, 0.07, ironMat);
      }
    }

    // Correas longitudinales de madera (6 por faldón) + cabios rítmicos vistos (foto 1896!)
    const purlinGeo = new THREE.BoxGeometry(0.18, 0.20, 64.5);
    const rafterSubGeo = new THREE.BoxGeometry(rafterLen, 0.09, 0.09);
    for (const cx of [64.4, 81.6]) {
      for (const side of [-1, 1]) {
        for (const f of [0.22, 0.48, 0.74, 0.96]) {
          const px = cx + side * spanHalf * (1 - f);
          const py = 8.98 + rise * f;
          const purlin = new THREE.Mesh(purlinGeo, timberMat);
          purlin.position.set(px, py, 1.0);
          trussGrp.add(purlin);
        }
        // Cabios de madera cada 1,6 m bajo el faldón (da el ritmo exacto de la foto histórica de 1896!)
        for (let cz = -29; cz <= 31; cz += 1.6) {
          const rf = new THREE.Mesh(rafterSubGeo, timberMat);
          rf.position.set(cx + side * spanHalf * 0.5, 9.05 + rise * 0.5, cz);
          rf.rotation.z = -side * slopeAng;
          trussGrp.add(rf);
        }
      }
    }

    gvRoof.add(trussGrp);
  }
}

  buildRealisticIndustrialRailway(scene);
  addAuthenticFactoryDetails(scene);
  buildEmavHistoricCeilings(gltfScene, brickMat, ironMat);
  const vatWaters = buildBleachingVatWaters(scene);
  const { historicalGroup, currentGroup, updateProximity } = buildBlocLocatorLabels(scene);

  return {
    setHistoricalLabelsVisible(v) { historicalGroup.visible = !!v; },
    getHistoricalLabelsVisible() { return historicalGroup.visible; },
    setCurrentLabelsVisible(v) { currentGroup.visible = !!v; },
    getCurrentLabelsVisible() { return currentGroup.visible; },
    // Compatibilidad retroactiva
    setLabelsVisible(v) { historicalGroup.visible = !!v; },
    getLabelsVisible() { return historicalGroup.visible; },
    update(elapsed, camPos, isOrbit) {
      // Flujo suave y ondas realistas en el Canal de la Infanta y en las pilas de blanqueo/tinte
      canalWater.map.offset.set((elapsed * 0.042) % 1.0, Math.sin(elapsed * 0.35) * 0.04);
      canalWater.normalMap.offset.set((elapsed * 0.068) % 1.0, (elapsed * 0.022) % 1.0);
      vatWaters.bleachWater.map.offset.set(Math.sin(elapsed * 0.45) * 0.05, (elapsed * 0.025) % 1.0);
      vatWaters.bleachWater.normalMap.offset.set((elapsed * 0.045) % 1.0, (-elapsed * 0.032) % 1.0);
      vatWaters.indigoWater.map.offset.set((-elapsed * 0.022) % 1.0, Math.cos(elapsed * 0.40) * 0.05);
      vatWaters.indigoWater.normalMap.offset.set((-elapsed * 0.038) % 1.0, (elapsed * 0.030) % 1.0);
      updateProximity(camPos, isOrbit);
    },
  };
}
