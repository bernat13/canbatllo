/**
 * Maquinaria Industrial Textil Realista + Red Ferroviaria Interior de Tracción Mixta (1912)
 *  - Modelo mixto fiel al entorno textil de Can Batlló (sin locomotora de vapor con chispas
 *    junto a los almacenes de algodón):
 *      1) Tracción animal (caballo de tiro percherón + arriero + 2 vagones plataforma con balas
 *         de algodón) recorriendo el anillo completo de los 5 Continentes y la Curva en S de la Chimenea.
 *      2) Tracción humana (vagoneta Decauville de algodón empujada por 2 obreros en Calle de África ->
 *         pasillo interior 12' -> muelle #12'' detrás del Bloc 11; y vagoneta volquete de carbón
 *         empujada por 2 fogoneros desde el Patio NE por Calle de Asia -> Curva S Chimenea -> Calderas).
 *      3) Apartadero exterior del Camino de Hierro de la Magòria (vía métrica 1912, x = +107) con
 *         corte de vagones de mercancías esperando recogida/trasbordo por la línea exterior.
 *  - Telares mecánicos tipo Lancashire (36 en Gran Nau Central + 15 en Bloc 4), Calderas Lancashire
 *    y máquina Corliss, estampación de cilindros de cobre (#55 / Bloc 7) y almacenes del Bloc 11 y Bloc 2.
 */

import * as THREE from 'three';
import { getRailwayRoutes } from './surface_materials.js';

function makeFabricTexture(type = 'warp') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (type === 'warp') {
    ctx.fillStyle = '#ece6da';
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? 'rgba(180,170,152,0.45)' : 'rgba(255,252,245,0.5)';
      ctx.fillRect(x, 0, 2, 256);
    }
    for (let y = 0; y < 256; y += 8) {
      ctx.fillStyle = 'rgba(165,156,142,0.22)';
      ctx.fillRect(0, y, 256, 1.5);
    }
  } else {
    // Tela catalana estampada de 1883 (rayas azul añil y ocre sobre algodón crudo)
    ctx.fillStyle = '#f2ece0';
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = '#2c5478';
      ctx.fillRect(x, 0, 10, 256);
      ctx.fillStyle = '#a84c36';
      ctx.fillRect(x + 14, 0, 5, 256);
    }
    for (let y = 12; y < 256; y += 28) {
      ctx.fillStyle = 'rgba(44,84,120,0.35)';
      for (let x = 22; x < 256; x += 32) {
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Muestreador por longitud de arco para un tramo abierto de vía férrea.
 */
function buildOpenPathSampler(pts) {
  const n = pts.length;
  const cum = [0];
  let total = 0;
  for (let i = 0; i < n - 1; i++) {
    total += pts[i].distanceTo(pts[i + 1]);
    cum.push(total);
  }
  function sample(distRaw) {
    const d = Math.max(0, Math.min(total, distRaw));
    let lo = 0, hi = n - 2;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid + 1] < d) lo = mid + 1;
      else hi = mid;
    }
    const segLen = Math.max(1e-5, cum[lo + 1] - cum[lo]);
    const t = (d - cum[lo]) / segLen;
    const a = pts[lo], b = pts[lo + 1];
    return {
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      yaw: Math.atan2(b.x - a.x, b.z - a.z),
    };
  }
  return { sample, total };
}

/**
 * Muestreador por longitud de arco para un bucle cerrado de vía férrea.
 */
function buildClosedPathSampler(pts) {
  const n = pts.length;
  const cum = [0];
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += pts[i].distanceTo(pts[(i + 1) % n]);
    cum.push(total);
  }
  function sample(distRaw) {
    const d = ((distRaw % total) + total) % total;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid + 1] < d) lo = mid + 1;
      else hi = mid;
    }
    const segLen = Math.max(1e-5, cum[lo + 1] - cum[lo]);
    const t = (d - cum[lo]) / segLen;
    const a = pts[lo], b = pts[(lo + 1) % n];
    return {
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      yaw: Math.atan2(b.x - a.x, b.z - a.z),
    };
  }
  return { sample, total };
}

/**
 * Red Ferroviaria Interior de Tracción Mixta (1912) — SIN locomotora de vapor dentro de la fábrica:
 *  1. Tracción animal: Caballo de tiro percherón animado + arriero + 2 vagones de balas de algodón
 *     recorriendo todo el anillo interior (Europa -> Oceanía -> América -> Curva S Chimenea -> Asia).
 *  2. Tracción humana (Decauville 1): Vagoneta de algodón empujada por 2 obreros en Calle de África ->
 *     curva 90° Norte por pasillo interior 12' -> muelle #12'' (detrás del Bloc 11).
 *  3. Tracción humana (Decauville 2): Vagoneta volquete de carbón empujada por 2 fogoneros desde el
 *     Patio Noreste -> Calle de Asia -> Curva S Chimenea -> Sala de Calderas.
 *  4. Apartadero exterior del Camino de Hierro (Magòria, x = +107): 3 vagones de mercancías estacionados.
 */
function buildMixedTractionRailway1912(root, sharedMats) {
  const { ironMat, brassMat, woodMat, steelWheelMat } = sharedMats;
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x262b32, metalness: 0.65, roughness: 0.42 });
  const redFrameMat = new THREE.MeshStandardMaterial({ color: 0x8f2d24, metalness: 0.28, roughness: 0.52 });
  const coalMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.96 });
  const burlapMat = new THREE.MeshStandardMaterial({ color: 0xd6c6ab, roughness: 0.92 });
  const horseCoatMat = new THREE.MeshStandardMaterial({ color: 0x6b4428, roughness: 0.82 });
  const horseManeMat = new THREE.MeshStandardMaterial({ color: 0x231710, roughness: 0.92 });
  const harnessMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.72 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xefc29c, roughness: 0.72 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xd8dce3, roughness: 0.85 });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.84 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.88 });
  const coalShirtMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.90 });

  const routes = getRailwayRoutes();
  const allWheels = [];

  function buildFreightWagon(kind, len = 4.2) {
    const w = new THREE.Group();
    const ch = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.20, len), redFrameMat);
    ch.position.y = 0.58;
    ch.castShadow = true;
    w.add(ch);
    const axleZ = len * 0.30;
    for (const wz of [-axleZ, axleZ]) {
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.18, 8), ironMat);
      axle.rotation.z = Math.PI / 2;
      axle.position.set(0, 0.445, wz);
      w.add(axle);
      for (const wx of [-0.50, 0.50]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.085, 14), steelWheelMat);
        wh.rotation.z = Math.PI / 2;
        wh.position.set(wx, 0.445, wz);
        w.add(wh);
        allWheels.push(wh);
      }
    }
    if (kind === 'coal') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.02, len - 0.25), darkMetalMat);
      box.position.y = 1.18;
      box.castShadow = true;
      const heap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), coalMat);
      heap.scale.set(0.75, 0.46, (len - 0.4) * 0.46);
      heap.position.y = 1.66;
      w.add(box, heap);
    } else {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.12, len - 0.15), woodMat);
      deck.position.y = 0.72;
      w.add(deck);
      for (const sz of [-len * 0.40, 0, len * 0.40]) {
        for (const sx of [-0.76, 0.76]) {
          const st = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.92, 0.055), ironMat);
          st.position.set(sx, 1.18, sz);
          w.add(st);
        }
      }
      const nBales = len > 3.2 ? 3 : 2;
      for (let i = 0; i < nBales; i++) {
        const bz = nBales === 3 ? (i - 1) * 1.18 : (i === 0 ? -0.58 : 0.58);
        const bale = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.88, 1.00), burlapMat);
        bale.position.set(0, 1.22, bz);
        bale.castShadow = true;
        w.add(bale);
        const strap = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.91, 0.06), ironMat);
        strap.position.set(0, 1.22, bz);
        w.add(strap);
      }
    }
    root.add(w);
    return w;
  }

  // --- A) CABALLO DE TIRO PERCHERÓN + ARRIERO (Tracción Animal en el anillo interior!) ---
  const horseTeam = new THREE.Group();
  const horse = new THREE.Group();
  horseTeam.add(horse);

  // Tronco musculoso del caballo de tiro
  const hBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.78, 1.85), horseCoatMat);
  hBody.position.set(0, 1.22, 0.10);
  hBody.castShadow = true;
  horse.add(hBody);

  // Cuello y cabeza inclinados hacia adelante (+Z)
  const hNeck = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.74, 0.46), horseCoatMat);
  hNeck.position.set(0, 1.62, 1.02);
  hNeck.rotation.x = 0.42;
  const hHead = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.34, 0.68), horseCoatMat);
  hHead.position.set(0, 1.84, 1.44);
  hHead.rotation.x = 0.28;
  const hMane = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.70, 0.20), horseManeMat);
  hMane.position.set(0, 1.72, 0.88);
  hMane.rotation.x = 0.42;
  const hTail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.14), horseManeMat);
  hTail.position.set(0, 1.05, -0.90);
  hTail.rotation.x = -0.22;
  // Collera de tiro de cuero + varas metálicas de arrastre hacia el vagón
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.075, 8, 14), harnessMat);
  collar.position.set(0, 1.32, 0.86);
  horse.add(hNeck, hHead, hMane, hTail, collar);
  for (const sx of [-0.46, 0.46]) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.45, 6), woodMat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(sx, 0.98, -0.55);
    horse.add(shaft);
  }
  // 4 patas articuladas para caminar al paso
  const horseLegs = [];
  for (const [lx, lz, side] of [
    [-0.25, 0.72, 1], [0.25, 0.72, -1],
    [-0.25, -0.58, -1], [0.25, -0.58, 1],
  ]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(lx, 0.90, lz);
    const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.88, 0.17), horseCoatMat);
    legMesh.position.y = -0.44;
    const hoof = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.18), horseManeMat);
    hoof.position.y = -0.84;
    legPivot.add(legMesh, hoof);
    legPivot.userData = { side };
    horse.add(legPivot);
    horseLegs.push(legPivot);
  }

  // Arriero caminando al costado del caballo llevando la brida
  const driver = new THREE.Group();
  driver.position.set(0.95, 0, 0.65);
  const dTorso = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.56, 0.24), vestMat);
  dTorso.position.y = 1.12;
  const dHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.22), skinMat);
  dHead.position.y = 1.54;
  const dCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.07, 10), horseManeMat);
  dCap.position.y = 1.68;
  const dLegL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.15), pantsMat);
  dLegL.position.set(-0.09, 0.42, 0);
  const dLegR = dLegL.clone();
  dLegR.position.x = 0.09;
  const dArmL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.11), shirtMat);
  dArmL.position.set(-0.26, 1.14, 0.14);
  dArmL.rotation.x = -0.65; // sujetando la rienda
  const dArmR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.48, 0.11), shirtMat);
  dArmR.position.set(0.26, 1.12, 0);
  driver.add(dTorso, dHead, dCap, dLegL, dLegR, dArmL, dArmR);
  horseTeam.add(driver);
  root.add(horseTeam);

  // 2 vagones plataforma con balas de algodón arrastrados por el caballo de tiro
  const horseWagons = [buildFreightWagon('cotton', 4.1), buildFreightWagon('cotton', 4.1)];
  const ringSampler = buildClosedPathSampler(routes.innerRing);

  // --- B) CONSTRUCTORES DE VAGONETAS DECAUVILLE EMPUJADAS A MANO POR 2 OBREROS ---
  function buildHandPushedCart(kind, shirtMaterial) {
    const grp = new THREE.Group();
    const wheels = [];
    const ch = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.15, 2.35), ironMat);
    ch.position.y = 0.44;
    ch.castShadow = true;
    grp.add(ch);
    for (const wz of [-0.72, 0.72]) {
      for (const wx of [-0.50, 0.50]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.07, 12), steelWheelMat);
        wh.rotation.z = Math.PI / 2;
        wh.position.set(wx, 0.375, wz);
        grp.add(wh);
        wheels.push(wh);
      }
    }
    if (kind === 'coal') {
      // Volquete metálico en V típico Decauville lleno de carbón
      const tub = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.76, 2.05), darkMetalMat);
      tub.position.y = 0.90;
      tub.castShadow = true;
      const heap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), coalMat);
      heap.scale.set(0.78, 0.48, 1.12);
      heap.position.y = 1.28;
      grp.add(tub, heap);
    } else {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.10, 2.25), woodMat);
      deck.position.y = 0.54;
      grp.add(deck);
      for (const bz of [-0.54, 0.54]) {
        const bale = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.80, 0.94), burlapMat);
        bale.position.set(0, 0.98, bz);
        bale.castShadow = true;
        grp.add(bale);
      }
    }

    // 2 obreros empujando la vagoneta desde atrás (-Z) con piernas animadas
    const pushers = [];
    for (const px of [-0.36, 0.36]) {
      const p = new THREE.Group();
      p.position.set(px, 0, -1.62);
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.52, 0.22), shirtMaterial);
      torso.position.set(0, 1.08, 0.08);
      torso.rotation.x = 0.28; // inclinados empujando!
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.22, 0.21), skinMat);
      head.position.set(0, 1.46, 0.20);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.06, 8), darkMetalMat);
      cap.position.set(0, 1.59, 0.22);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.52, 0.10), shirtMaterial);
      armL.position.set(-0.20, 1.18, 0.32);
      armL.rotation.x = -1.25;
      const armR = armL.clone();
      armR.position.x = 0.20;
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.76, 0.14), pantsMat);
      legL.position.set(-0.08, 0.40, 0);
      const legR = legL.clone();
      legR.position.x = 0.08;
      p.add(torso, head, cap, armL, armR, legL, legR);
      p.userData = { legL, legR };
      grp.add(p);
      pushers.push(p);
    }

    root.add(grp);
    return { grp, wheels, pushers };
  }

  // Vagoneta Decauville 1 (Algodón): Calle de África <-> curva 90° Norte pasillo 12' <-> muelle #12''
  const africaCart = buildHandPushedCart('cotton', shirtMat);
  const africaSampler = buildOpenPathSampler(routes.africaCartRoute);

  // Vagoneta Decauville 2 (Carbón): Patio Noreste <-> Calle de Asia <-> Curva S Chimenea <-> Calderas
  const coalCart = buildHandPushedCart('coal', coalShirtMat);
  const coalSampler = buildOpenPathSampler(routes.coalCartRoute);

  // --- C) APARTADERO EXTERIOR DEL CAMINO DE HIERRO DE LA MAGÒRIA (x = +107, fuera del muro Este) ---
  // Corte de 3 vagones de vía métrica estacionados junto al Paso Noreste esperando trasbordo / recogida exterior
  const parkedKinds = ['coal', 'coal', 'cotton'];
  parkedKinds.forEach((k, idx) => {
    const w = buildFreightWagon(k, 4.4);
    w.position.set(107.0, 0.0, -4.0 + idx * 5.1);
    w.rotation.y = 0;
  });

  // 2 vagones adicionales estacionados en el apartadero del Patio Noreste listos para descarga a vagonetas
  const patioCoal = buildFreightWagon('coal', 4.1);
  patioCoal.position.set(90.5, 0.0, -36.0);
  patioCoal.rotation.y = Math.PI / 2;

  let wheelAccum = 0;
  let lastT = 0;

  function updateCartPingPong(cartObj, sampler, elapsed, speed, phaseOffset) {
    const usable = Math.max(4.0, sampler.total - 4.0);
    const halfPeriod = usable / speed + 2.2;
    const cyc = (elapsed + phaseOffset) % (halfPeriod * 2);
    const goingForward = cyc < halfPeriod;
    const localT = goingForward ? cyc : cyc - halfPeriod;
    const moveDur = usable / speed;
    const u = Math.min(1.0, localT / moveDur);
    const moving = u < 0.998;
    const dist = goingForward ? (2.0 + u * usable) : (2.0 + (1.0 - u) * usable);
    const p = sampler.sample(dist);
    cartObj.grp.position.set(p.x, 0.0, p.z);
    cartObj.grp.rotation.y = goingForward ? p.yaw : p.yaw + Math.PI;
    if (moving) {
      const step = elapsed * 6.5;
      cartObj.wheels.forEach((wh) => { wh.rotation.x = step; });
      cartObj.pushers.forEach((pr, idx) => {
        const sw = Math.sin(step + idx * Math.PI) * 0.42;
        pr.userData.legL.rotation.x = sw;
        pr.userData.legR.rotation.x = -sw;
      });
    }
  }

  function updateTrain(elapsed) {
    const dt = Math.min(0.05, Math.max(0, elapsed - lastT));
    lastT = elapsed;

    // 1) Caballo de tiro + arriero + 2 vagones de algodón por el anillo interior y Curva en S de la Chimenea
    const horseSpeed = 2.85; // m/s (paso enérgico de caballo de tiro)
    const headDist = (elapsed * horseSpeed + 86.0) % ringSampler.total;
    const pHorse = ringSampler.sample(headDist);
    horseTeam.position.set(pHorse.x, 0.0, pHorse.z);
    horseTeam.rotation.y = pHorse.yaw;

    const gait = elapsed * 5.6;
    horseLegs.forEach((lp) => {
      lp.rotation.x = Math.sin(gait) * 0.34 * lp.userData.side;
    });
    dLegL.rotation.x = Math.sin(gait) * 0.40;
    dLegR.rotation.x = -Math.sin(gait) * 0.40;
    dArmR.rotation.x = -Math.sin(gait) * 0.32;

    const wagonOffsets = [-3.9, -8.8];
    horseWagons.forEach((w, idx) => {
      const pw = ringSampler.sample(headDist + wagonOffsets[idx]);
      w.position.set(pw.x, 0.0, pw.z);
      w.rotation.y = pw.yaw;
    });

    wheelAccum += (horseSpeed * dt) / 0.28;
    for (const wh of allWheels) wh.rotation.x = wheelAccum;

    // 2) Vagoneta Decauville de algodón empujada por 2 obreros (Calle de África <-> pasillo 12' <-> muelle #12'')
    updateCartPingPong(africaCart, africaSampler, elapsed, 1.75, 4.0);

    // 3) Vagoneta Decauville de carbón empujada por 2 fogoneros (Patio NE <-> Asia <-> Curva S <-> Calderas)
    updateCartPingPong(coalCart, coalSampler, elapsed, 1.85, 18.0);
  }

  return { updateTrain, getLocoPosition: () => horseTeam.position };
}

/**
 * Construye un Telar Mecánico Histórico Lancashire (1880) detallado con partes animadas
 */
function buildDetailedPowerLoom(shared) {
  const g = new THREE.Group();
  const { ironGreenMat, ironMat, woodMat, brassMat, warpMat, clothMat, beltMat } = shared;

  // Dos bastidores laterales de fundición con puente superior arqueado
  for (const sx of [-1.45, 1.45]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 1.48), ironGreenMat);
    base.position.set(sx, 0.09, 0);
    const postF = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.14), ironGreenMat);
    postF.position.set(sx, 0.72, 0.56);
    const postB = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.25, 0.14), ironGreenMat);
    postB.position.set(sx, 0.72, -0.56);
    const midBar = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.12, 1.24), ironGreenMat);
    midBar.position.set(sx, 0.88, 0);
    const archPost = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.95, 0.10), ironGreenMat);
    archPost.position.set(sx, 1.72, -0.05);
    g.add(base, postF, postB, midBar, archPost);
  }
  // Travesaños y puente superior del telar
  const topArch = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.14, 0.14), ironGreenMat);
  topArch.position.set(0, 2.20, -0.05);
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.12, 0.14), woodMat);
  frontRail.position.set(0, 1.06, 0.58);
  const backRail = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.12, 0.14), ironMat);
  backRail.position.set(0, 1.06, -0.58);
  g.add(topArch, frontRail, backRail);

  // Plegador trasero de urdimbre (bobina grande con flanges metálicos) + plegador delantero de tela tejida
  const warpBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.68, 12), warpMat);
  warpBeam.rotation.z = Math.PI / 2;
  warpBeam.position.set(0, 0.62, -0.56);
  const clothBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 2.68, 12), clothMat);
  clothBeam.rotation.z = Math.PI / 2;
  clothBeam.position.set(0, 0.64, 0.52);
  g.add(warpBeam, clothBeam);

  // Plano inclinado de hilos tensados de urdimbre y tela recién tejida
  const warpSheet = new THREE.Mesh(new THREE.BoxGeometry(2.60, 0.025, 1.12), warpMat);
  warpSheet.position.set(0, 1.09, 0.0);
  g.add(warpSheet);

  // Marcos de lizos (heddles) que suben y bajan alternadamente
  const heddle1 = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.34, 0.035), woodMat);
  heddle1.position.set(0, 1.24, -0.14);
  const heddle2 = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.34, 0.035), woodMat);
  heddle2.position.set(0, 1.16, -0.02);
  g.add(heddle1, heddle2);

  // Batán oscilante de madera + lanzadera volante de latón
  const batten = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.14, 0.12), woodMat);
  batten.position.set(0, 1.26, 0.22);
  const shuttle = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.11), brassMat);
  shuttle.position.set(0, 1.16, 0.26);
  g.add(batten, shuttle);

  // Polea lateral de transmisión y correa de cuero subiendo al embarrado aéreo (como foto 1896!)
  const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 12), ironMat);
  pulley.rotation.z = Math.PI / 2;
  pulley.position.set(1.60, 0.88, -0.22);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.05, 0.10), beltMat);
  belt.position.set(1.60, 2.40, -0.22);
  g.add(pulley, belt);

  return { group: g, heddle1, heddle2, batten, shuttle, pulley };
}

export function buildFactoryMachinery(scene) {
  const root = new THREE.Group();
  root.name = 'CanBatlloMachinery';

  const ironMat = new THREE.MeshStandardMaterial({ color: 0x262c34, metalness: 0.74, roughness: 0.36 });
  const ironGreenMat = new THREE.MeshStandardMaterial({ color: 0x2b463d, metalness: 0.45, roughness: 0.52 });
  const steelWheelMat = new THREE.MeshStandardMaterial({ color: 0x737b84, metalness: 0.86, roughness: 0.28 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc8963e, metalness: 0.82, roughness: 0.26 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb86b3a, metalness: 0.82, roughness: 0.28 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6f4525, roughness: 0.80 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0x4a311e, roughness: 0.88 });
  const brickRefMat = new THREE.MeshStandardMaterial({ color: 0x8d4232, roughness: 0.90 });
  const warpMat = new THREE.MeshStandardMaterial({ map: makeFabricTexture('warp'), roughness: 0.86 });
  const clothMat = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.84 });
  const printedClothMat = new THREE.MeshStandardMaterial({ map: makeFabricTexture('printed'), roughness: 0.82, side: THREE.DoubleSide });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xff8c2a,
    emissive: 0xff5a00,
    emissiveIntensity: 2.3,
    roughness: 0.28,
  });

  const shared = { ironMat, ironGreenMat, steelWheelMat, brassMat, copperMat, woodMat, beltMat, warpMat, clothMat, glowMat };

  // =========================================================================
  // 1. RED FERROVIARIA DE TRACCIÓN MIXTA 1912 (TRACCIÓN ANIMAL + VAGONETAS A MANO + MAGÒRIA)
  // =========================================================================
  const trainCtrl = buildMixedTractionRailway1912(root, shared);

  // =========================================================================
  // 2. GRAN NAU CENTRAL (BLOC 8): 36 TELARES LANCASHIRE + EMBARRADOS AÉREOS + SELFACTINES
  // =========================================================================
  const looms = [];
  const lineShafts = [];

  // 4 ejes de transmisión aéreos giratorios (embarrados y poleas a y = 3,92 m) a lo largo de los 100 m de nave
  for (const sz of [10.0, 4.2, -0.2, -6.0]) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 92.0, 10), steelWheelMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(-9.0, 3.92, sz - 0.22);
    root.add(shaft);
    lineShafts.push(shaft);
  }

  // 36 telares mecánicos detallados en la Gran Nau Central (9 columnas x 4 filas)
  const b8Xs = [-50, -39.5, -29, -18.5, -8, 2.5, 13, 23.5, 34];
  const b8Zs = [10.0, 4.2, -0.2, -6.0];
  b8Xs.forEach((lx, xi) => {
    b8Zs.forEach((lz, zi) => {
      const loom = buildDetailedPowerLoom(shared);
      loom.group.position.set(lx, 0.24, lz);
      loom.phase = xi * 0.73 + zi * 1.41;
      root.add(loom.group);
      looms.push(loom);
    });
  });

  // 18 telares adicionales en BLOC 4 (Naves en Dientes de Serra, bajo los lucernarios norte!)
  // CAD X: 96..142 (GL x: -4..+42), Y: 106..120 (GL z: -36..-50)
  for (const lx of [1, 10, 19, 28, 37]) {
    for (const lz of [-37.5, -43.0, -48.5]) {
      const loom = buildDetailedPowerLoom(shared);
      loom.group.position.set(lx, 0.24, lz);
      loom.phase = lx * 0.2 + lz * 0.3;
      root.add(loom.group);
      looms.push(loom);
    }
  }

  // =========================================================================
  // 3. CASA DE CALDERAS (CALLE DE AMÉRICA): 2 CALDERAS LANCASHIRE + MÁQUINA VAPOR CORLISS + DINAMO
  //    GL x: 17.5..35.5, z: 32.5..45.5
  // =========================================================================
  const boilerLights = [];
  for (const bz of [41.7, 37.1]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(10.6, 1.35, 3.1), brickRefMat);
    base.position.set(25.8, 0.92, bz);
    base.castShadow = true;
    root.add(base);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 10.2, 18), ironMat);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(25.8, 2.38, bz);
    drum.castShadow = true;
    root.add(drum);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 1.05, 14), ironMat);
    dome.position.set(25.8, 3.85, bz);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.4, 10), copperMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(28.1, 4.35, bz);
    const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.08, 12), brassMat);
    gauge.rotation.z = Math.PI / 2;
    gauge.position.set(20.55, 2.55, bz);
    root.add(dome, pipe, gauge);
    for (const off of [-0.55, 0.55]) {
      const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.95, 0.72), ironMat);
      doorFrame.position.set(20.52, 1.22, bz + off);
      const embers = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.65, 0.52), glowMat);
      embers.position.set(20.50, 1.18, bz + off);
      root.add(doorFrame, embers);
    }
    const pl = new THREE.PointLight(0xff6b1a, 4.8, 18);
    pl.position.set(19.4, 1.5, bz);
    root.add(pl);
    boilerLights.push(pl);
  }

  // Máquina de vapor Corliss con pistón animado + Volante de inercia de 4,0 m + Dinamo eléctrica
  const engineBed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.95, 6.8), new THREE.MeshStandardMaterial({ color: 0x8f877b, roughness: 0.9 }));
  engineBed.position.set(32.8, 0.72, 39.3);
  root.add(engineBed);

  const steamCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.2, 16), ironGreenMat);
  steamCyl.rotation.x = Math.PI / 2;
  steamCyl.position.set(32.1, 1.95, 41.5);
  root.add(steamCyl);

  const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 10), steelWheelMat);
  pistonRod.rotation.x = Math.PI / 2;
  pistonRod.position.set(32.1, 1.95, 39.7);
  root.add(pistonRod);

  const flywheelGroup = new THREE.Group();
  flywheelGroup.position.set(33.0, 2.55, 38.1);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.18, 12, 32), ironGreenMat);
  rim.rotation.y = Math.PI / 2;
  flywheelGroup.add(rim);
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 3.8, 8), ironGreenMat);
    spoke.rotation.x = (i * Math.PI) / 8;
    flywheelGroup.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.78, 14), brassMat);
  hub.rotation.z = Math.PI / 2;
  flywheelGroup.add(hub);
  root.add(flywheelGroup);

  const dynamo = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.35, 16), copperMat);
  dynamo.rotation.z = Math.PI / 2;
  dynamo.position.set(33.0, 1.72, 35.9);
  root.add(dynamo);

  // =========================================================================
  // 4. GRAN NAVE DE GRAN VIA (#55): MÁQUINAS DE ESTAMPACIÓN DE CILINDROS (1883) Y SECADEROS
  //    GL x: 60..88, z: -28..+28
  // =========================================================================
  const copperRollers = [];
  for (const sz of [-20, -10, 0, 10, 20]) {
    for (const sx of [66, 82]) {
      const press = new THREE.Group();
      press.position.set(sx, 0.24, sz);
      for (const fx of [-2.4, 2.4]) {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.3, 1.8), ironGreenMat);
        stand.position.set(fx, 1.15, 0);
        press.add(stand);
      }
      // Gran tambor central de presión + 2 cilindros grabados de cobre giratorios
      const mainDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 4.6, 18), ironMat);
      mainDrum.rotation.z = Math.PI / 2;
      mainDrum.position.set(0, 1.48, 0);
      press.add(mainDrum);
      for (const rz of [-0.72, 0.72]) {
        const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 4.65, 14), copperMat);
        cr.rotation.z = Math.PI / 2;
        cr.position.set(0, 0.95, rz);
        press.add(cr);
        copperRollers.push(cr);
      }
      // Paños largos de tela estampada subiendo hacia los secaderos superiores (foto 1896!)
      const hang1 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.4), printedClothMat);
      hang1.position.set(0, 3.6, -0.55);
      const hang2 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.4), printedClothMat);
      hang2.position.set(0, 3.6, 0.55);
      const topRoller = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.7, 10), woodMat);
      topRoller.rotation.z = Math.PI / 2;
      topRoller.position.set(0, 5.8, 0);
      press.add(hang1, hang2, topRoller);
      root.add(press);
    }
  }

  // =========================================================================
  // 4B. INTERIOR DEL BLOC 2 (#8–11) Y DEL BLOC 11 REAL (#62, C/ CONSTITUCIÓ 19):
  //     MESAS DE REPASO, CLASIFICACIÓN, BALAS DE ALGODÓN Y EMPAQUETADO TEXTIL
  // =========================================================================
  for (const bx of [-52, -43, -31, -22]) {
    for (const bz of [-36.5, -45.5]) {
      const tbl = new THREE.Group();
      tbl.position.set(bx, 0.24, bz);
      const top = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 1.8), woodMat);
      top.position.y = 0.92;
      tbl.add(top);
      for (const lx of [-2.3, 2.3]) {
        for (const lz of [-0.72, 0.72]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.92, 0.12), ironMat);
          leg.position.set(lx, 0.46, lz);
          tbl.add(leg);
        }
      }
      // Pilas de telas dobladas y rollos de algodón sobre cada mesa de repaso
      const stack1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 1.1), clothMat);
      stack1.position.set(-1.3, 1.20, 0);
      const stack2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 1.1), printedClothMat);
      stack2.position.set(0.3, 1.16, 0);
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.35, 12), clothMat);
      roll.rotation.x = Math.PI / 2;
      roll.position.set(1.75, 1.21, 0);
      tbl.add(stack1, stack2, roll);
      root.add(tbl);
    }
  }

  // Interior del BLOC 11 real (#62 · GL x: -92..-74, z: -47..-7): almacén de balas de algodón y mesas de clasificación
  const baleMatB11 = new THREE.MeshStandardMaterial({ color: 0xc9b48a, roughness: 0.92 });
  for (const bz of [-40.0, -32.0, -18.0, -11.5]) {
    // Mesas de clasificación y expedición en el lado Este de Bloc 11
    const tbl = new THREE.Group();
    tbl.position.set(-80.0, 0.24, bz);
    const top = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 1.8), woodMat);
    top.position.y = 0.92;
    tbl.add(top);
    for (const lx of [-2.0, 2.0]) {
      for (const lz of [-0.72, 0.72]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.92, 0.12), ironMat);
        leg.position.set(lx, 0.46, lz);
        tbl.add(leg);
      }
    }
    const st1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.42, 1.05), clothMat);
    st1.position.set(-1.0, 1.20, 0);
    const st2 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.36, 1.05), printedClothMat);
    st2.position.set(0.8, 1.16, 0);
    tbl.add(st1, st2);
    root.add(tbl);

    // Pilas de balas de algodón en el lado Oeste (junto al muelle de C/ Constitució)
    for (let lvl = 0; lvl < 2; lvl++) {
      const bale = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.15, 1.6), baleMatB11);
      bale.position.set(-88.5, 0.24 + 0.58 + lvl * 1.18, bz + (lvl === 1 ? 0.2 : 0));
      bale.castShadow = true;
      root.add(bale);
    }
  }

  // =========================================================================
  // 4C. INTERIOR DE PORTERÍA Y EDIFICIO DE DIRECCIÓN (#15–17 · GL x: -93..-71.8, z: 3.8..26.0)
  //     Despachos de dirección, contabilidad, muestrarios de telas y mostrador de portería
  // =========================================================================
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x4a2e1b, roughness: 0.58 });
  const paperMat = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.88 });
  const ledgerMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.78 });
  const lampGreenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x166534, emissiveIntensity: 0.45, roughness: 0.25 });

  // Mostrador de Portería y control de turnos frente a la puerta norte (C/ África)
  const counter = new THREE.Group();
  counter.position.set(-82.4, 0.24, 6.8);
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.08, 0.85), walnutMat);
  cBody.position.y = 0.54;
  cBody.castShadow = true;
  const cTop = new THREE.Mesh(new THREE.BoxGeometry(5.85, 0.10, 1.02), woodMat);
  cTop.position.y = 1.12;
  const cBook = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.44), ledgerMat);
  cBook.position.set(-1.1, 1.21, 0.05);
  const cClock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 0.24), brassMat);
  cClock.position.set(1.9, 1.48, -0.15);
  counter.add(cBody, cTop, cBook, cClock);
  root.add(counter);

  // 6 grandes mesas de Dirección, Contabilidad y Delineación con lámparas de banquero y libros
  for (const dx of [-87.2, -77.6]) {
    for (const dz of [10.6, 15.8, 21.0]) {
      const desk = new THREE.Group();
      desk.position.set(dx, 0.24, dz);
      const top = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.55), walnutMat);
      top.position.y = 0.82;
      top.castShadow = true;
      const pedL = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.78, 1.38), walnutMat);
      pedL.position.set(-1.28, 0.39, 0);
      const pedR = pedL.clone();
      pedR.position.x = 1.28;
      // Silla de madera detrás del escritorio
      const chSeat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.52), walnutMat);
      chSeat.position.set(0, 0.48, -1.05);
      const chBack = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.52, 0.08), walnutMat);
      chBack.position.set(0, 0.78, -1.28);
      // Libros contables, planos desplegados y lámpara verde de latón
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.03, 0.78), paperMat);
      sheet.position.set(-0.2, 0.895, 0.08);
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.34), ledgerMat);
      book.position.set(0.95, 0.94, -0.18);
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.36, 10), brassMat);
      lampBase.position.set(-1.2, 1.06, 0.38);
      const lampShade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.20), lampGreenMat);
      lampShade.position.set(-1.2, 1.26, 0.34);
      desk.add(top, pedL, pedR, chSeat, chBack, sheet, book, lampBase, lampShade);
      root.add(desk);
    }
  }

  // Estanterías archivadoras y muestrarios textiles adosados a las paredes Oeste y Este
  for (const sz of [10.0, 15.5, 21.0]) {
    for (const [sx, srot] of [[-91.5, 0], [-73.3, Math.PI]]) {
      const cab = new THREE.Group();
      cab.position.set(sx, 0.24, sz);
      cab.rotation.y = srot;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.35, 3.2), walnutMat);
      body.position.y = 1.18;
      body.castShadow = true;
      const folders = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.36, 2.8), paperMat);
      folders.position.set(0.12, 1.45, 0);
      const samples = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.36, 2.8), printedClothMat);
      samples.position.set(0.12, 0.85, 0);
      cab.add(body, folders, samples);
      root.add(cab);
    }
  }

  // =========================================================================
  // 4D. EQUIPAMIENTO INTERIOR DE LAS PEQUEÑAS NAVES COMPARTIMENTADAS DE LA FAÇANA NORD
  //     (#1–6, #7–7', #62 y #56–60: talleres de mantenimiento, carpintería, repuestos y depósitos)
  // =========================================================================
  const crateMat = new THREE.MeshStandardMaterial({ color: 0xa68356, roughness: 0.90 });
  const barrelMat = new THREE.MeshStandardMaterial({ color: 0x374151, metalness: 0.45, roughness: 0.55 });
  function addWorkshopBay(cx, cz, kind = 'bench') {
    const b = new THREE.Group();
    b.position.set(cx, 0.24, cz);
    if (kind === 'bench') {
      // Banco de taller mecánico/carpintería + cajas de recambios + torno/yunque
      const top = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.15), woodMat);
      top.position.set(0, 0.90, -1.6);
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.90, 1.0), ironMat);
      leg1.position.set(-1.35, 0.45, -1.6);
      const leg2 = leg1.clone();
      leg2.position.x = 1.35;
      const vise = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.42), ironGreenMat);
      vise.position.set(-0.7, 1.12, -1.55);
      const crate1 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.85, 0.95), crateMat);
      crate1.position.set(1.2, 0.425, 1.2);
      const crate2 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.72, 0.85), crateMat);
      crate2.position.set(0.1, 0.36, 1.3);
      b.add(top, leg1, leg2, vise, crate1, crate2);
    } else {
      // Almacén de cajones, balas y barriles de aceite/tinte
      for (const [ox, oy, oz] of [[-1.1, 0.48, -0.8], [0.2, 0.48, -0.8], [-0.5, 1.38, -0.8]]) {
        const cr = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.96, 1.05), crateMat);
        cr.position.set(ox, oy, oz);
        b.add(cr);
      }
      for (const ox of [1.25, 2.05]) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.95, 10), barrelMat);
        bar.position.set(ox, 0.475, 0.55);
        b.add(bar);
      }
    }
    root.add(b);
  }
  // #1–6 (GL x: -90..-68, z: -59.5)
  for (const wx of [-84.5, -79.0, -73.4, -67.8]) addWorkshopBay(wx, -60.2, wx < -75 ? 'bench' : 'store');
  // #7–7' (GL x: -57..-15, z: -60.0)
  for (const [wx, k] of [[-57.0, 'bench'], [-46.8, 'bench'], [-36.2, 'store'], [-25.8, 'bench'], [-15.2, 'store']]) {
    addWorkshopBay(wx, -60.2, k);
  }
  // #62 detrás de los Sheds (GL x: -1.5..+43.5, z: -61.2)
  for (const wx of [-1.5, 7.5, 16.5, 25.5, 34.5, 43.5]) addWorkshopBay(wx, -61.2, 'store');
  // #56–60 esquina NE junto al Patio Ferroviario (GL x: 56..88, z: -59.5)
  for (const [wx, k] of [[56.0, 'store'], [64.0, 'bench'], [72.0, 'store'], [80.0, 'store'], [88.0, 'bench']]) {
    addWorkshopBay(wx, -59.8, k);
  }

  // =========================================================================
  // 5. HUMO DE LA CHIMENEA OCTOGONAL DE 35 M (GL x=41.5, z=30.8) + FAROLAS NOCTURNAS
  // =========================================================================
  const smokePuffs = [];
  const smokeMat = new THREE.MeshStandardMaterial({
    color: 0xd8dde4,
    transparent: true,
    opacity: 0.42,
    roughness: 1.0,
    depthWrite: false,
  });
  for (let i = 0; i < 14; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.95 + (i % 3) * 0.25, 10, 8), smokeMat.clone());
    puff.userData = { phase: i / 14, baseX: 41.5, baseZ: 30.8 };
    root.add(puff);
    smokePuffs.push(puff);
  }

  const nightLights = [];
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xffb347, emissiveIntensity: 0.3 });
  const lampPositions = [
    [-42, 7.6, 2], [-18, 7.6, 2], [6, 7.6, 2], [30, 7.6, 2],
    [-32, 6.2, -24], [0, 6.2, -24], [32, 6.2, -24],
    [-22, 6.2, 28.5], [16, 6.2, 28.5], [36, 6.2, 28.5],
    [74, 6.8, 12], [74, 6.8, -14], [-92, 5.2, 1], [-82.4, 5.2, 15.0], [95, 5.8, -36], [95, 5.8, 39],
  ];
  const shadeGeo = new THREE.ConeGeometry(0.42, 0.25, 10);
  const bulbGeo = new THREE.SphereGeometry(0.18, 8, 8);
  lampPositions.forEach(([lx, ly, lz]) => {
    const shade = new THREE.Mesh(shadeGeo, ironMat);
    shade.position.set(lx, ly + 0.14, lz);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(lx, ly, lz);
    root.add(shade, bulb);
    const pl = new THREE.PointLight(0xffc978, 0.0, 28, 1.6);
    pl.position.set(lx, ly - 0.3, lz);
    root.add(pl);
    nightLights.push(pl);
  });

  scene.add(root);

  function setNightMode(isNight) {
    bulbMat.emissiveIntensity = isNight ? 2.6 : 0.25;
    nightLights.forEach((l) => { l.intensity = isNight ? 9.5 : 0.0; });
  }

  function update(elapsed) {
    // 1. Tren de vapor recorriendo todo el circuito (interior + salida a Magòria)
    trainCtrl.updateTrain(elapsed);

    // 2. Giro del volante Corliss, pistón, embarrados aéreos y cilindros de cobre
    flywheelGroup.rotation.x = elapsed * 2.2;
    pistonRod.position.z = 39.7 + Math.sin(elapsed * 2.2) * 0.42;
    for (const sh of lineShafts) sh.rotation.x = elapsed * 4.5;
    for (const cr of copperRollers) cr.rotation.x = elapsed * 1.8;

    // 3. Telares Lancashire: lizos arriba/abajo, batán oscilante, lanzadera volante y polea
    for (let i = 0; i < looms.length; i++) {
      const lm = looms[i];
      const w = elapsed * 6.0 + lm.phase;
      const s = Math.sin(w);
      lm.heddle1.position.y = 1.24 + s * 0.08;
      lm.heddle2.position.y = 1.24 - s * 0.08;
      lm.batten.position.z = 0.22 + Math.cos(w) * 0.12;
      lm.shuttle.position.x = Math.sin(w * 0.5) * 1.12;
      lm.pulley.rotation.x = elapsed * 5.2;
    }

    // 4. Hogares de calderas + humo de la chimenea de 35 m
    boilerLights.forEach((l, idx) => {
      l.intensity = 4.4 + Math.sin(elapsed * 7.5 + idx * 2.1) * 0.9;
    });
    for (const p of smokePuffs) {
      const t = (elapsed * 0.11 + p.userData.phase) % 1.0;
      p.position.set(
        p.userData.baseX + t * 11.5 + Math.sin(t * 6.0) * 0.7,
        35.3 + t * 16.0,
        p.userData.baseZ - t * 4.5
      );
      p.scale.setScalar(0.85 + t * 2.8);
      p.material.opacity = Math.sin(t * Math.PI) * 0.38;
    }
  }

  return { root, update, setNightMode, getTrainPosition: trainCtrl.getLocoPosition };
}
