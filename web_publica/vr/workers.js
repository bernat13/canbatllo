/**
 * Población Obrera Animada de Can Batlló (~125 trabajadoras y trabajadores)
 * Fiel a la realidad histórica de La Bordeta (1.500–2.000 obreros; en 1953 el 80 %
 * de las mujeres solteras del barrio trabajaban en los telares e hilaturas de Can Batlló).
 *
 * Geometrías y materiales compartidos para mantener 60–90 FPS fluidos en PC y Meta Quest.
 */

import * as THREE from 'three';

function createWorkerFactory() {
  const skinTones = [0xefc09a, 0xe6b08a, 0xf3cab0, 0xdca07a].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 })
  );
  const womenCloth = [0x3b5998, 0x7c3a4c, 0x2d6a4f, 0x5b4b8a, 0x8f5236, 0x456268, 0x6b4f4f, 0x354f52].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.84 })
  );
  const menCloth = [0x2f3b4a, 0x475569, 0x3f4e4f, 0x3d352e, 0x2c3e50].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.86 })
  );
  const apronLight = new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.88 });
  const apronDark = new THREE.MeshStandardMaterial({ color: 0x5a4332, roughness: 0.88 });
  const hairMats = [0x2b1d14, 0x3e271a, 0x1c1917, 0x5c4033, 0x9ca3af].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 })
  );
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x251a14, roughness: 0.85 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb8, roughness: 0.90 });

  // Geometrías compartidas (reutilizadas por los ~125 obreros)
  const geoSkirt = new THREE.ConeGeometry(0.27, 0.78, 9);
  const geoBodice = new THREE.BoxGeometry(0.35, 0.44, 0.21);
  const geoApronW = new THREE.BoxGeometry(0.29, 0.60, 0.05);
  const geoPant = new THREE.BoxGeometry(0.14, 0.76, 0.15);
  const geoTorsoM = new THREE.BoxGeometry(0.41, 0.54, 0.23);
  const geoApronM = new THREE.BoxGeometry(0.33, 0.54, 0.05);
  const geoHead = new THREE.BoxGeometry(0.21, 0.23, 0.21);
  const geoHair = new THREE.BoxGeometry(0.23, 0.10, 0.23);
  const geoBun = new THREE.SphereGeometry(0.075, 7, 7);
  const geoCap = new THREE.CylinderGeometry(0.13, 0.14, 0.07, 9);
  const geoArm = new THREE.BoxGeometry(0.10, 0.46, 0.10);
  const geoHand = new THREE.BoxGeometry(0.085, 0.11, 0.085);
  const geoShoe = new THREE.BoxGeometry(0.12, 0.08, 0.21);

  return function makeWorker({ female = true, seed = 0, role = 'tejedora' }) {
    const g = new THREE.Group();
    const skinMat = skinTones[seed % skinTones.length];
    const clothMat = female ? womenCloth[seed % womenCloth.length] : menCloth[seed % menCloth.length];
    const hairMat = hairMats[(seed * 3) % hairMats.length];
    const apronMat = role === 'fogonero' || role === 'ferroviario' ? apronDark : apronLight;

    if (female) {
      const skirt = new THREE.Mesh(geoSkirt, clothMat);
      skirt.position.y = 0.50;
      const bodice = new THREE.Mesh(geoBodice, clothMat);
      bodice.position.y = 1.08;
      const apron = new THREE.Mesh(geoApronW, apronMat);
      apron.position.set(0, 0.76, 0.13);
      g.add(skirt, bodice, apron);
    } else {
      const pL = new THREE.Mesh(geoPant, clothMat);
      pL.position.set(-0.10, 0.42, 0);
      const pR = new THREE.Mesh(geoPant, clothMat);
      pR.position.set(0.10, 0.42, 0);
      const torso = new THREE.Mesh(geoTorsoM, clothMat);
      torso.position.y = 1.07;
      const apron = new THREE.Mesh(geoApronM, apronMat);
      apron.position.set(0, 0.92, 0.13);
      g.add(pL, pR, torso, apron);
    }

    const head = new THREE.Mesh(geoHead, skinMat);
    head.position.y = 1.47;
    const hair = new THREE.Mesh(geoHair, hairMat);
    hair.position.set(0, 1.58, -0.01);
    g.add(head, hair);

    if (female) {
      const bun = new THREE.Mesh(geoBun, seed % 4 === 0 ? scarfMat : hairMat);
      bun.position.set(0, 1.55, -0.13);
      g.add(bun);
    } else {
      const cap = new THREE.Mesh(geoCap, clothMat);
      cap.position.set(0, 1.62, 0.02);
      g.add(cap);
    }

    function armPivot(side) {
      const p = new THREE.Group();
      p.position.set(side * 0.24, 1.26, 0);
      const a = new THREE.Mesh(geoArm, clothMat);
      a.position.y = -0.21;
      const h = new THREE.Mesh(geoHand, skinMat);
      h.position.y = -0.46;
      p.add(a, h);
      g.add(p);
      return p;
    }
    const leftArm = armPivot(-1);
    const rightArm = armPivot(1);

    const sL = new THREE.Mesh(geoShoe, shoeMat);
    sL.position.set(-0.09, 0.04, 0.03);
    const sR = new THREE.Mesh(geoShoe, shoeMat);
    sR.position.set(0.09, 0.04, 0.03);
    g.add(sL, sR);

    g.userData = { leftArm, rightArm, role, phase: (seed * 1.37) % (Math.PI * 2) };
    return g;
  };
}

export function buildFactoryWorkers(scene) {
  const group = new THREE.Group();
  group.name = 'CanBatlloWorkers';
  const makeWorker = createWorkerFactory();
  const workers = [];
  let idx = 1;

  function addStatic(x, y, z, yaw, female, role) {
    const w = makeWorker({ female, seed: idx++, role });
    w.position.set(x, y, z);
    w.rotation.y = yaw;
    group.add(w);
    workers.push(w);
  }

  function addWalker(x0, z0, x1, z1, y, speed, female, role = 'caminante') {
    const w = makeWorker({ female, seed: idx++, role });
    w.userData.walk = { x0, z0, x1, z1, speed };
    w.position.set(x0, y, z0);
    group.add(w);
    workers.push(w);
  }

  // 1) GRAN NAU CENTRAL (BLOC 8): 36 tejedoras/encargados en todos los telares + 14 caminando por pasillos (50 personas)
  const b8Xs = [-50, -39.5, -29, -18.5, -8, 2.5, 13, 23.5, 34];
  const b8Zs = [10.0, 4.2, -0.2, -6.0];
  b8Xs.forEach((lx, xi) => {
    b8Zs.forEach((lz, zi) => {
      const standNorth = zi % 2 === 0;
      const wz = standNorth ? lz - 1.22 : lz + 1.22;
      const yaw = standNorth ? 0 : Math.PI;
      const female = (xi + zi) % 7 !== 0; // ~85 % mujeres tejedoras!
      addStatic(lx + ((xi % 3) - 1) * 0.45, 0.24, wz, yaw, female, 'tejedora');
    });
  });
  // Encargados y portadoras de bobinas recorriendo los pasillos centrales de la Gran Nau Central
  addWalker(-54, 1.9, 36, 1.9, 0.24, 0.08, true);
  addWalker(30, 2.2, -52, 2.2, 0.24, 0.07, false);
  addWalker(-48, 7.1, 28, 7.1, 0.24, 0.09, true);
  addWalker(26, -3.1, -46, -3.1, 0.24, 0.08, true);
  addWalker(-44, -8.8, 30, -8.8, 0.24, 0.10, true);
  addWalker(32, 12.6, -42, 12.6, 0.24, 0.09, true);
  // Grupo en galerías superiores de 1ª planta (y = 4,55 m) supervisando la nave
  for (const gx of [-42, -20, 4, 24]) {
    addStatic(gx, 4.55, 11.4, Math.PI, true, 'tejedora');
    addStatic(gx + 6, 4.55, -7.4, 0, gx > 0, 'tejedora');
  }

  // 2) BLOC 4 (NAVES EN DIENTES DE SERRA / SHEDS): 18 tejedoras bajo la luz cenital norte
  for (const lx of [1, 10, 19, 28, 37]) {
    for (const lz of [-37.5, -43.0, -48.5]) {
      addStatic(lx, 0.24, lz + 1.25, Math.PI, true, 'tejedora');
    }
  }
  addWalker(-2, -34.0, 40, -34.0, 0.24, 0.11, true);
  addWalker(38, -51.5, 0, -51.5, 0.24, 0.10, true);
  addStatic(16, 0.24, -33.5, Math.PI, false, 'encargado');

  // 3) GRAN NAVE DE GRAN VIA (#55 · ESTAMPACIÓN Y APRESTOS): 16 estampadores y tintoreras
  for (const sz of [-20, -10, 0, 10, 20]) {
    addStatic(66, 0.24, sz + 1.85, Math.PI, sz < 0, 'estampador');
    addStatic(82, 0.24, sz - 1.85, 0, sz >= 0, 'estampador');
  }
  addWalker(73.5, -24, 73.5, 24, 0.24, 0.08, false);
  addWalker(75.5, 22, 75.5, -22, 0.24, 0.09, true);
  addWalker(61.5, -18, 61.5, 18, 0.24, 0.10, true);
  addWalker(86.5, 16, 86.5, -16, 0.24, 0.09, false);
  addStatic(63, 0.24, 5, Math.PI / 2, true, 'estampador');
  addStatic(79, 0.24, -5, -Math.PI / 2, false, 'estampador');

  // 4) CASA DE CALDERAS Y CHIMENEA DE 35 M (GL x: 17.5..35.5, z: 32.5..45.5): 8 fogoneros y maquinistas
  addStatic(19.2, 0.24, 41.7, Math.PI / 2, false, 'fogonero');
  addStatic(19.4, 0.24, 37.1, Math.PI / 2, false, 'fogonero');
  addStatic(21.8, 0.24, 39.5, 0, false, 'fogonero');
  addStatic(30.8, 0.24, 38.7, Math.PI / 2, false, 'fogonero');
  addStatic(31.4, 0.24, 35.9, Math.PI / 2, false, 'fogonero');
  addStatic(34.2, 0.24, 40.7, -Math.PI / 2, false, 'fogonero');
  addWalker(19.2, 34.4, 34.0, 34.4, 0.24, 0.12, false, 'fogonero');
  addStatic(37.5, 0.0, 31.8, 0.4, false, 'fogonero');

  // 5) NAVES SUR / ALA SUR BLOC 11 (BLANQUEO Y TINTES, GL x: -65..15, z: 30.5..42.5)
  //    Las 8 pilas de agua ocupan z = 33.4..39.8; TODOS los obreros van por los pasillos secos (z=32.1 Norte y z=41.0 Sur)!
  for (const bx of [-57.0, -47.9, -38.7, -29.6, -20.4, -11.3, -2.1, 7.0]) {
    const northSide = Math.round(bx) % 2 === 0;
    addStatic(bx, 0.24, northSide ? 32.3 : 40.8, northSide ? 0 : Math.PI, bx < -15, 'estampador');
  }
  addWalker(-58, 31.7, 9, 31.7, 0.24, 0.09, true);
  addWalker(9, 41.3, -58, 41.3, 0.24, 0.10, false);

  // 6) CALLES DE LOS 5 CONTINENTES (ESTRECHAS 1912), PASOS FERROVIARIOS Y HORTS
  // Grupo de mujeres obreras conversando en Calle de Europa (evocando la foto de 1963!)
  for (const [gx, gz, gyaw] of [
    [-38.5, -23.0, 0.3], [-37.3, -22.9, -0.2], [-36.1, -23.1, -0.5],
    [-37.8, -23.6, 2.8], [-36.6, -23.5, 3.1],
  ]) {
    addStatic(gx, 0.0, gz, gyaw, true, 'tejedora');
  }
  // Caminantes por las calles estrechas de Europa (z=-22.9/-27.1), América (z=25.0/29.5), Oceanía (x=-70.6/-66.2), Asia (x=50.2) y África (z=2.8/-1.0)
  addWalker(-58, -23.0, 32, -23.0, 0.0, 0.06, true);
  addWalker(28, -27.1, -56, -27.1, 0.0, 0.07, true);
  addWalker(-50, -26.8, 12, -26.8, 0.0, 0.08, false);
  addWalker(-52, 25.1, 24, 25.1, 0.0, 0.07, true);
  addWalker(22, 29.4, -48, 29.4, 0.0, 0.06, false);
  addWalker(-70.6, -14, -70.6, 18, 0.0, 0.09, true);
  addWalker(-66.2, 16, -66.2, -16, 0.0, 0.08, false);
  addWalker(50.2, -16, 50.2, 18, 0.0, 0.09, true);
  addWalker(-89, 2.8, -74, 2.8, 0.0, 0.11, true);
  addWalker(-75, -1.0, -89, -1.0, 0.0, 0.10, false);

  // Guardagujas / ferroviarios vigilando el Paso Ferroviario Noreste hacia la Magòria y el muelle de C/ África
  addStatic(92.5, 0.0, -32.2, Math.PI, false, 'ferroviario');
  addStatic(99.2, 0.0, -32.5, -Math.PI / 2, false, 'ferroviario');
  addStatic(-86.0, 0.0, 3.2, Math.PI, false, 'ferroviario');

  // Portero en C/ Constitució, 10 en BLOC 2 (#8–11), 10 en BLOC 11 (#62) y 10 en PORTERÍA Y DIRECCIÓN (#15–17)!
  addStatic(-94.2, 0.0, 3.0, -Math.PI / 2, false, 'portero');
  for (const bx of [-52, -43, -31, -22]) {
    addStatic(bx - 0.8, 0.24, -38.0, 0, true, 'tejedora');
    addStatic(bx + 0.8, 0.24, -44.0, Math.PI, bx !== -22, 'tejedora');
  }
  addWalker(-54, -41.0, -20, -41.0, 0.24, 0.09, true);
  addStatic(-27.0, 0.24, -41.2, -Math.PI / 2, false, 'encargado');

  // Interior del BLOC 11 real (#62 · GL x: -92..-74, z: -47..-7 · hoy Bar y Biblioteca Popular Josep Pons)
  for (const bz of [-40.0, -32.0, -18.0, -11.5]) {
    addStatic(-80.5, 0.24, bz + 1.45, Math.PI, true, 'tejedora');
    addStatic(-86.2, 0.24, bz, Math.PI / 2, false, 'estampador');
  }
  addWalker(-84.5, -42.0, -84.5, -10.0, 0.24, 0.09, true);
  addStatic(-76.5, 0.24, -26.0, Math.PI / 2, false, 'encargado');

  // Interior de PORTERÍA Y EDIFICIO DE DIRECCIÓN (#15–17 · GL x: -93..-71.8, z: 3.8..26.0)
  // Portero en el mostrador + 6 administrativos/contables en las mesas + director/ingeniero + 2 caminantes
  addStatic(-82.4, 0.24, 7.8, Math.PI, false, 'portero');
  for (const [dx, dz, isFem] of [
    [-87.2, 9.6, false], [-87.2, 14.8, true], [-87.2, 20.0, false],
    [-77.6, 9.6, true],  [-77.6, 14.8, false], [-77.6, 20.0, true],
  ]) {
    addStatic(dx, 0.24, dz, 0, isFem, 'encargado');
  }
  addStatic(-83.2, 0.24, 22.8, Math.PI / 3, false, 'encargado');
  addStatic(-81.6, 0.24, 22.8, -Math.PI / 3, false, 'portero');
  addWalker(-82.4, 9.5, -82.4, 21.2, 0.24, 0.08, true);

  // Operarios y mecánicos en las pequeñas naves compartimentadas de la Façana Nord (#1–6, #7–7', #62 y #56–60)
  for (const [nx, nz, role] of [
    [-84.5, -60.4, 'encargado'], [-79.0, -60.4, 'estampador'], [-67.8, -60.4, 'fogonero'],
    [-57.0, -60.4, 'estampador'], [-46.8, -60.4, 'fogonero'], [-36.2, -60.4, 'tejedora'],
    [-25.8, -60.4, 'estampador'], [-15.2, -60.4, 'encargado'],
    [7.5, -61.0, 'tejedora'], [25.5, -61.0, 'estampador'], [43.5, -61.0, 'fogonero'],
    [56.0, -60.0, 'ferroviario'], [64.0, -60.0, 'fogonero'], [80.0, -60.0, 'ferroviario'],
  ]) {
    addStatic(nx, 0.24, nz, Math.PI, role === 'tejedora', role);
  }

  // Hortelanos cuidando los Horts de Can Mangala junto al Canal de la Infanta
  addStatic(-64, 0.24, 55.5, 0.4, false, 'fogonero');
  addStatic(-18, 0.24, 56.0, -0.6, true, 'fogonero');
  addStatic(26, 0.24, 55.5, 0.9, false, 'fogonero');
  addWalker(-56, 51.4, 24, 51.4, 0.22, 0.05, true);

  scene.add(group);

  function update(elapsed) {
    for (let i = 0; i < workers.length; i++) {
      const w = workers[i];
      const { leftArm, rightArm, role, phase, walk } = w.userData;
      if (walk) {
        const s = Math.sin(elapsed * walk.speed + phase);
        const t = (s + 1.0) * 0.5;
        const dir = Math.cos(elapsed * walk.speed + phase) >= 0 ? 1 : -1;
        const dx = walk.x1 - walk.x0;
        const dz = walk.z1 - walk.z0;
        w.position.x = walk.x0 + t * dx;
        w.position.z = walk.z0 + t * dz;
        w.rotation.y = Math.atan2(dx * dir, dz * dir);
        const sw = Math.sin(elapsed * 5.2 + phase) * 0.48;
        leftArm.rotation.x = sw;
        rightArm.rotation.x = -sw;
      } else if (role === 'fogonero') {
        const sw = Math.sin(elapsed * 3.1 + phase) * 0.46;
        leftArm.rotation.x = -0.62 + sw;
        rightArm.rotation.x = -0.62 + sw;
      } else if (role === 'ferroviario') {
        rightArm.rotation.x = -1.25 + Math.sin(elapsed * 2.6 + phase) * 0.35;
        leftArm.rotation.x = -0.15;
      } else {
        leftArm.rotation.x = -0.72 + Math.sin(elapsed * 4.4 + phase) * 0.26;
        rightArm.rotation.x = -0.72 + Math.cos(elapsed * 4.4 + phase) * 0.26;
      }
    }
  }

  return { group, count: workers.length, update };
}
