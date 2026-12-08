/**
 * Motor 3D + Realidad Virtual WebXR (Meta Quest) · Fábrica Original de Can Batlló (1880–1912)
 *  - Carga el modelo arquitectónico 1:1 (assets/fabrica_can_batllo.glb)
 *  - Visita guiada con Maestro Joan o Laia (10 paradas con voz es-ES y cartel 3D VR)
 *  - Maquinaria textil animada (telares, calderas, volante, chimenea 35 m, vagoneta 1912)
 *  - Obreras y obreros animados en toda la fábrica
 *  - Modos 3ª Persona, 1ª Persona (manos VR + linterna), Órbita, Portón [E], Tejados [T] y Noche [N]
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { buildFactoryMachinery } from './textile_machinery.js';
import { buildFactoryWorkers } from './workers.js';
import { createGuidedTour, TOURS } from './guided_tour.js';
import { LANG_MAP, getUiStrings } from './tour_i18n.js';
import { applyCanBatlloRealisticMaterials } from './surface_materials.js';

function buildThirdPersonAvatar() {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.7 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0xa64b38, roughness: 0.78 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.85 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.54, 0.22), jacketMat);
  torso.position.y = 1.10;
  torso.castShadow = true;
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.14), packMat);
  pack.position.set(0, 1.12, 0.16);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.25, 0.23), skinMat);
  head.position.y = 1.55;
  head.castShadow = true;
  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.11, 0.25), hairMat);
  hair.position.set(0, 1.66, 0.01);

  function limb(w, h, d, mat, x, y) {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.y = -h * 0.5;
    m.castShadow = true;
    p.add(m);
    root.add(p);
    return p;
  }
  const leftArm = limb(0.11, 0.52, 0.11, jacketMat, -0.26, 1.34);
  const rightArm = limb(0.11, 0.52, 0.11, jacketMat, 0.26, 1.34);
  const leftLeg = limb(0.14, 0.78, 0.15, pantsMat, -0.10, 0.82);
  const rightLeg = limb(0.14, 0.78, 0.15, pantsMat, 0.10, 0.82);
  root.add(torso, pack, head, hair);

  return { root, leftArm, rightArm, leftLeg, rightLeg };
}

function buildFirstPersonHands() {
  const rig = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.65 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 });
  const torchMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.7, roughness: 0.3 });

  for (const side of [-1, 1]) {
    const h = new THREE.Group();
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.052, 0.34, 10), sleeveMat);
    sl.rotation.x = Math.PI / 2;
    sl.position.set(0, -0.02, 0.20);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.10), skinMat);
    palm.position.set(0, -0.01, -0.02);
    h.add(sl, palm);
    if (side === 1) {
      const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.020, 0.20, 10), torchMat);
      torch.rotation.x = Math.PI / 2;
      torch.position.set(0, 0.02, -0.08);
      h.add(torch);
    }
    h.position.set(side * 0.26, -0.24, -0.42);
    rig.add(h);
  }
  const flashlight = new THREE.SpotLight(0xfff4d4, 0.0, 38, Math.PI / 4, 0.55, 1.4);
  flashlight.position.set(0.24, -0.20, -0.52);
  flashlight.target.position.set(0.18, -0.22, -6.0);
  rig.add(flashlight, flashlight.target);
  return { rig, flashlight };
}

async function init() {
  const wrap = document.getElementById('three-canvas-wrap');
  const loadingEl = document.getElementById('viewer-loading');
  const loaderMsg = document.getElementById('loader-msg');
  const loaderFill = document.getElementById('loader-fill');

  // Escena, cámara y renderer WebXR
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfe0f5);
  scene.fog = new THREE.FogExp2(0xcfe0f5, 0.0028);

  const camera = new THREE.PerspectiveCamera(60, wrap.clientWidth / wrap.clientHeight, 0.15, 650);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.xr.enabled = true;
  wrap.appendChild(renderer.domElement);

  // Botón oficial WebXR para Meta Quest
  const vrHost = document.getElementById('vr-btn-host');
  if (vrHost) vrHost.appendChild(VRButton.createButton(renderer));

  // Rig del jugador (usado tanto en escritorio como en Meta Quest WebXR!)
  const playerRig = new THREE.Group();
  playerRig.position.set(-107.0, 0.0, 1.0);
  scene.add(playerRig);
  playerRig.add(camera);

  const avatar3P = buildThirdPersonAvatar();
  playerRig.add(avatar3P.root);
  const fpHands = buildFirstPersonHands();
  fpHands.rig.visible = false;
  camera.add(fpHands.rig);

  // Iluminación solar realista (Barcelona mediterránea) + hemisférica
  const hemiLight = new THREE.HemisphereLight(0xdcebff, 0x8b7d6b, 0.85);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff6e5, 2.1);
  sunLight.position.set(-85, 115, 78);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 360;
  const d = 130;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  // Suelo exterior extendido de La Bordeta
  const extGround = new THREE.Mesh(
    new THREE.PlaneGeometry(800, 800),
    new THREE.MeshStandardMaterial({ color: 0xb9b0a1, roughness: 0.95 })
  );
  extGround.rotation.x = -Math.PI / 2;
  extGround.position.y = -0.08;
  extGround.receiveShadow = true;
  scene.add(extGround);

  // Controles de Órbita (para vista aérea)
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enabled = false;
  orbit.enableDamping = true;
  orbit.maxPolarAngle = Math.PI * 0.49;
  orbit.minDistance = 8;
  orbit.maxDistance = 260;

  // Referencias a nodos interactivos del GLB
  const roofNodes = [];
  let gateLeft = null;
  let gateRight = null;
  let gateOpen = false;
  let roofsOpen = false;
  let nightMode = false;

  // Cargar modelo 1:1 de Can Batlló (.glb) y aplicar texturas PBR realistas (ladrillo, teja, asfalto, piedra)
  const loader = new GLTFLoader();
  let surfaceFx = null;
  let loadedGltfScene = null;
  await new Promise((resolve, reject) => {
    loader.load(
      'assets/fabrica_can_batllo.glb',
      (gltf) => {
        loadedGltfScene = gltf.scene;
        surfaceFx = applyCanBatlloRealisticMaterials(gltf.scene, scene, extGround);
        gltf.scene.traverse((obj) => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
          if (obj.name && obj.name.endsWith('_Techo')) {
            obj.userData.baseY = obj.position.y;
            roofNodes.push(obj);
          }
          if (obj.name === 'Puerta_Principal_Izq') gateLeft = obj;
          if (obj.name === 'Puerta_Principal_Der') gateRight = obj;
        });
        scene.add(gltf.scene);
        loaderFill.style.width = '100%';
        resolve();
      },
      (xhr) => {
        if (xhr.total > 0) {
          const pct = Math.min(96, Math.round((xhr.loaded / xhr.total) * 100));
          loaderFill.style.width = `${pct}%`;
          loaderMsg.textContent = `Cargando Fábrica Original de Can Batlló... ${pct}%`;
        }
      },
      (err) => {
        loaderMsg.textContent = 'Error cargando assets/fabrica_can_batllo.glb. Ejecuta mediante servidor HTTP local.';
        reject(err);
      }
    );
  });

  // Envolver hojas del portón en pivotes en sus bisagras (CAD X=4.6 -> GL x=-95.4, Y=66.0/72.2 -> GL z=+4.0/-2.2)
  function wrapGatePivot(mesh, px, pz) {
    if (!mesh || !mesh.parent) return null;
    const pivot = new THREE.Group();
    pivot.position.set(px, 0, pz);
    mesh.parent.add(pivot);
    mesh.position.set(-px, 0, -pz);
    pivot.add(mesh);
    return pivot;
  }
  const gatePivotL = wrapGatePivot(gateLeft, -95.4, 4.0);
  const gatePivotR = wrapGatePivot(gateRight, -95.4, -2.2);

  // =========================================================================
  // MOTOR DE COLISIONES REALES CONTRA TODAS LAS PAREDES DEL GLB Y PORTÓN CERRADO
  // Extrae todos los segmentos verticales a altura de torso (y = 0,85..1,65 m)
  // directamente de los triángulos del GLB: las puertas abiertas (huecos) dejan
  // pasar libremente y toda pared, ventana, tabique o portón cerrado bloquea el paso!
  // =========================================================================
  function buildWallCollider(gltfScene) {
    const CELL = 4.0;
    const grid = new Map();
    const seen = new Set();
    const segments = [];
    const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3();
    const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), cr = new THREE.Vector3();

    function addSeg(ax, az, bx, bz) {
      if (Math.hypot(ax - bx, az - bz) < 0.05) return;
      // Deduplicar pares de triángulos de la misma cara de muro
      const q = (v) => Math.round(v * 20);
      const k1 = `${q(ax)},${q(az)}|${q(bx)},${q(bz)}`;
      const k2 = `${q(bx)},${q(bz)}|${q(ax)},${q(az)}`;
      if (seen.has(k1) || seen.has(k2)) return;
      seen.add(k1);
      const seg = [ax, az, bx, bz];
      const idx = segments.length;
      segments.push(seg);
      const minX = Math.floor(Math.min(ax, bx) / CELL);
      const maxX = Math.floor(Math.max(ax, bx) / CELL);
      const minZ = Math.floor(Math.min(az, bz) / CELL);
      const maxZ = Math.floor(Math.max(az, bz) / CELL);
      for (let cx = minX; cx <= maxX; cx++) {
        for (let cz = minZ; cz <= maxZ; cz++) {
          const key = `${cx},${cz}`;
          let arr = grid.get(key);
          if (!arr) { arr = []; grid.set(key, arr); }
          arr.push(idx);
        }
      }
    }

    gltfScene.updateMatrixWorld(true);
    gltfScene.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry || !obj.geometry.attributes.position) return;
      const name = obj.name || (obj.parent && obj.parent.name) || '';
      if (
        name === 'Terreno_y_Calles' ||
        name === 'Puerta_Principal_Izq' ||
        name === 'Puerta_Principal_Der' ||
        name.endsWith('_Techo')
      ) return;

      const pos = obj.geometry.attributes.position;
      const idxAttr = obj.geometry.index;
      const triCount = idxAttr ? idxAttr.count / 3 : pos.count / 3;
      const matW = obj.matrixWorld;

      for (let t = 0; t < triCount; t++) {
        const i0 = idxAttr ? idxAttr.getX(t * 3) : t * 3;
        const i1 = idxAttr ? idxAttr.getX(t * 3 + 1) : t * 3 + 1;
        const i2 = idxAttr ? idxAttr.getX(t * 3 + 2) : t * 3 + 2;
        va.fromBufferAttribute(pos, i0).applyMatrix4(matW);
        vb.fromBufferAttribute(pos, i1).applyMatrix4(matW);
        vc.fromBufferAttribute(pos, i2).applyMatrix4(matW);

        const yMin = Math.min(va.y, vb.y, vc.y);
        const yMax = Math.max(va.y, vb.y, vc.y);
        if (yMin >= 1.65 || yMax <= 0.85) continue;

        e1.subVectors(vb, va);
        e2.subVectors(vc, va);
        cr.crossVectors(e1, e2);
        const len = cr.length();
        if (len < 1e-5) continue;
        if (Math.abs(cr.y / len) >= 0.35) continue; // solo caras verticales (muros/ventanas/pilas)

        const d01 = (va.x - vb.x) ** 2 + (va.z - vb.z) ** 2;
        const d12 = (vb.x - vc.x) ** 2 + (vb.z - vc.z) ** 2;
        const d20 = (vc.x - va.x) ** 2 + (vc.z - va.z) ** 2;
        if (d01 >= d12 && d01 >= d20) addSeg(va.x, va.z, vb.x, vb.z);
        else if (d12 >= d01 && d12 >= d20) addSeg(vb.x, vb.z, vc.x, vc.z);
        else addSeg(vc.x, vc.z, va.x, va.z);
      }
    });

    const PLAYER_R = 0.44;
    const closedGateSeg = [-95.4, -2.4, -95.4, 4.2];
    const visited = new Uint32Array(segments.length);
    let stamp = 0;

    function resolveCircle(px, pz, isGateClosed) {
      let x = px, z = pz;
      let hitClosedGate = false;

      function pushAgainst(ax, az, bx, bz, isGate) {
        const dx = bx - ax, dz = bz - az;
        const l2 = dx * dx + dz * dz;
        const t = l2 > 1e-8 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
        const cx = ax + t * dx, cz = az + t * dz;
        const rx = x - cx, rz = z - cz;
        const d2 = rx * rx + rz * rz;
        if (d2 < PLAYER_R * PLAYER_R) {
          const d = Math.sqrt(d2);
          if (d > 1e-5) {
            const push = PLAYER_R - d;
            x += (rx / d) * push;
            z += (rz / d) * push;
          } else {
            x += PLAYER_R * 0.5;
          }
          if (isGate) hitClosedGate = true;
        }
      }

      for (let iter = 0; iter < 3; iter++) {
        stamp++;
        const minCX = Math.floor((x - PLAYER_R) / CELL);
        const maxCX = Math.floor((x + PLAYER_R) / CELL);
        const minCZ = Math.floor((z - PLAYER_R) / CELL);
        const maxCZ = Math.floor((z + PLAYER_R) / CELL);
        for (let cx = minCX; cx <= maxCX; cx++) {
          for (let cz = minCZ; cz <= maxCZ; cz++) {
            const bucket = grid.get(`${cx},${cz}`);
            if (!bucket) continue;
            for (let k = 0; k < bucket.length; k++) {
              const id = bucket[k];
              if (visited[id] === stamp) continue;
              visited[id] = stamp;
              const s = segments[id];
              pushAgainst(s[0], s[1], s[2], s[3], false);
            }
          }
        }
        if (isGateClosed) {
          pushAgainst(closedGateSeg[0], closedGateSeg[1], closedGateSeg[2], closedGateSeg[3], true);
        }
      }
      return { x, z, hitClosedGate };
    }

    function moveWithCollisions(startX, startZ, dx, dz, isGateClosed) {
      const dist = Math.hypot(dx, dz);
      if (dist < 1e-6) return { x: startX, z: startZ, hitClosedGate: false };
      // Sub-pasos de máx. 0,18 m para impedir atravesar muros finos incluso corriendo con Shift
      const steps = Math.max(1, Math.ceil(dist / 0.18));
      const sx = dx / steps, sz = dz / steps;
      let x = startX, z = startZ, hitGate = false;
      for (let i = 0; i < steps; i++) {
        const res = resolveCircle(x + sx, z + sz, isGateClosed);
        x = Math.max(-120, Math.min(120, res.x));
        z = Math.max(-90, Math.min(90, res.z));
        if (res.hitClosedGate) hitGate = true;
      }
      return { x, z, hitClosedGate: hitGate };
    }

    return { moveWithCollisions };
  }

  const wallCollider = buildWallCollider(loadedGltfScene);

  // Maquinaria textil animada y obreras/obreros
  const machinery = buildFactoryMachinery(scene);
  const workers = buildFactoryWorkers(scene);

  // Estado de cámara y navegación
  let camMode = '3p'; // '3p' | '1p' | 'orbit'
  let playerYaw = -Math.PI / 2;
  let camPitch = -0.14;
  let dragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  const keys = {};

  function applyCameraMode(mode) {
    camMode = mode;
    const isXR = renderer.xr.isPresenting;
    document.getElementById('btn-mode-3p').classList.toggle('active', mode === '3p');
    document.getElementById('btn-mode-1p').classList.toggle('active', mode === '1p');
    document.getElementById('btn-mode-orbit').classList.toggle('active', mode === 'orbit');
    document.getElementById('fps-crosshair').style.display = mode === '1p' && !isXR ? 'block' : 'none';

    if (mode === 'orbit') {
      avatar3P.root.visible = false;
      fpHands.rig.visible = false;
      if (camera.parent === playerRig) {
        playerRig.remove(camera);
        scene.add(camera);
      }
      camera.position.set(90, 88, 108);
      orbit.target.set(0, 6, 0);
      orbit.enabled = true;
      orbit.update();
    } else {
      orbit.enabled = false;
      if (camera.parent !== playerRig) {
        scene.remove(camera);
        playerRig.add(camera);
      }
      avatar3P.root.visible = (mode === '3p' && !isXR);
      fpHands.rig.visible = (mode === '1p' && !isXR);
      updateDesktopCamera();
    }
  }

  function updateDesktopCamera() {
    if (renderer.xr.isPresenting || camMode === 'orbit') return;
    if (camMode === '1p') {
      camera.position.set(0, 1.65, 0);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = 0;
      camera.rotation.x = camPitch;
    } else {
      const dist = 5.4;
      camera.position.set(0, 2.55 - camPitch * 2.2, dist);
      camera.lookAt(playerRig.localToWorld(new THREE.Vector3(0, 1.55, -2.5)));
    }
  }

  function setGateState(open) {
    gateOpen = open;
    document.getElementById('btn-toggle-gate').classList.toggle('active', gateOpen);
  }

  function setRoofsState(open) {
    roofsOpen = open;
    document.getElementById('btn-toggle-roofs').classList.toggle('active', roofsOpen);
  }

  function setNightState(isNight) {
    nightMode = isNight;
    document.getElementById('btn-toggle-night').classList.toggle('active', nightMode);
    scene.background.setHex(nightMode ? 0x0b1222 : 0xcfe0f5);
    scene.fog.color.setHex(nightMode ? 0x0b1222 : 0xcfe0f5);
    sunLight.intensity = nightMode ? 0.28 : 2.1;
    hemiLight.intensity = nightMode ? 0.26 : 0.85;
    fpHands.flashlight.intensity = nightMode ? 5.5 : 0.0;
    machinery.setNightMode(nightMode);
  }

  // Capas de paneles 3D ([B] 1912 y [C] Hoy)
  const toggleHistBtn = document.getElementById('btn-toggle-blocs');
  const toggleCurrentBtn = document.getElementById('btn-toggle-current');
  function applyHistoricalLabels(visible) {
    if (!surfaceFx || !surfaceFx.setHistoricalLabelsVisible) return;
    surfaceFx.setHistoricalLabelsVisible(!!visible);
    toggleHistBtn?.classList.toggle('active', !!visible);
  }
  function applyCurrentLabels(visible) {
    if (!surfaceFx || !surfaceFx.setCurrentLabelsVisible) return;
    surfaceFx.setCurrentLabelsVisible(!!visible);
    toggleCurrentBtn?.classList.toggle('active', !!visible);
  }
  function toggleHistoricalLabels() {
    if (!surfaceFx || !surfaceFx.getHistoricalLabelsVisible) return;
    applyHistoricalLabels(!surfaceFx.getHistoricalLabelsVisible());
  }
  function toggleCurrentLabels() {
    if (!surfaceFx || !surfaceFx.getCurrentLabelsVisible) return;
    applyCurrentLabels(!surfaceFx.getCurrentLabelsVisible());
  }

  // Idioma activo (Català, Castellano, Euskara, Galego, English · sin banderas)
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = (urlParams.get('lang') || '').toLowerCase();
  const savedLang = (() => {
    try { return localStorage.getItem('canbatllo_vr_lang') || ''; } catch { return ''; }
  })();
  let currentLang = LANG_MAP[urlLang] ? urlLang : (LANG_MAP[savedLang] ? savedLang : 'es');
  let uiStrings = getUiStrings(currentLang);
  let voiceOn = true;
  let autoOn = false;

  // Visitas Guiadas (Fábrica 1912 · 12 paradas  |  Can Batlló Hoy y 11J 2011 · 10 paradas)
  const stopsListEl = document.getElementById('stops-list');
  const sidebarTourHeading = document.getElementById('sidebar-tour-heading');
  const btnTour1912 = document.getElementById('btn-tour-mode-1912');
  const btnTourActual = document.getElementById('btn-tour-mode-actual');
  const guideCard = document.getElementById('guide-card');
  const showGuideBtn = document.getElementById('btn-guide-show');
  let stopButtons = [];
  let tour = null;

  function rebuildStopsList(tourMeta, { syncLabels = true } = {}) {
    stopsListEl.innerHTML = '';
    stopButtons = [];
    tourMeta.stops.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stop-btn' + (idx === (tour ? tour.getCurrentIndex() : 0) ? ' active' : '');
      btn.innerHTML = `<span class="stop-num">${idx + 1}</span><span>${s.title}</span>`;
      btn.addEventListener('click', () => tour && tour.goToStop(idx, true));
      stopsListEl.appendChild(btn);
      stopButtons.push(btn);
    });
    if (sidebarTourHeading) {
      sidebarTourHeading.textContent = tourMeta.id === 'actual'
        ? uiStrings.sidebarTourActual
        : uiStrings.sidebarTour1912;
    }
    btnTour1912?.classList.toggle('active', tourMeta.id === '1912');
    btnTourActual?.classList.toggle('active', tourMeta.id === 'actual');
    if (guideCard) {
      guideCard.style.borderColor = tourMeta.id === 'actual'
        ? 'rgba(16, 185, 129, 0.55)'
        : 'rgba(245, 158, 11, 0.35)';
    }
    if (syncLabels) {
      applyHistoricalLabels(tourMeta.defaultHistoricalLabels);
      applyCurrentLabels(tourMeta.defaultCurrentLabels);
    }
  }

  let tourWalking = false;

  tour = createGuidedTour({
    scene,
    initialLang: currentLang,
    getVisitorPos: () => [playerRig.position.x, playerRig.position.y, playerRig.position.z],
    onSetGate: setGateState,
    onSetRoofs: setRoofsState,
    onSetNight: setNightState,
    onTourChanged: (tourMeta, opts) => {
      rebuildStopsList(tourMeta, opts);
    },
    onTeleportVisitor: (pos, yaw) => {
      tourWalking = false;
      playerRig.position.set(pos[0], pos[1], pos[2]);
      playerYaw = yaw;
      playerRig.rotation.y = playerYaw;
      avatar3P.root.rotation.y = 0;
      if (camMode === 'orbit') applyCameraMode('3p');
      updateDesktopCamera();
    },
    onWalkStep: (pos, yaw, isMoving) => {
      tourWalking = !!isMoving;
      if (!pos) return;
      if (camMode === 'orbit') applyCameraMode('3p');
      playerRig.position.set(pos[0], pos[1], pos[2]);
      if (typeof yaw === 'number' && !dragging && !renderer.xr.isPresenting) {
        playerYaw = yaw;
        playerRig.rotation.y = playerYaw;
        avatar3P.root.rotation.y = 0;
      }
    },
    onStopChanged: (idx, stop, guide, speechText, tourMeta, state = {}) => {
      const isActual = tourMeta && tourMeta.id === 'actual';
      const isWalk = !!state.walking;
      const speakerLabel = isActual ? guide.panelTitleActual : guide.panelTitle;
      const badgePrefix = isWalk ? '🚶' : (isActual ? '✊' : '🎙️');
      document.getElementById('guide-speaker-label').textContent = `${badgePrefix} ${speakerLabel}`;
      document.getElementById('tour-badge').textContent = stop.badge;
      document.getElementById('tour-title').textContent = isWalk
        ? `${uiStrings.walkingPrefix} ${stop.title}`
        : stop.title;
      document.getElementById('tour-speech').textContent = speechText;
      const statusPill = document.getElementById('tour-status-pill');
      statusPill.textContent = isWalk
        ? `${uiStrings.walkingPrefix} ${stop.title}`
        : `${badgePrefix} ${guide.name} · ${stop.badge}`;
      statusPill.style.borderColor = isActual ? 'rgba(16,185,129,0.55)' : 'rgba(245,158,11,0.45)';
      const factsEl = document.getElementById('tour-facts');
      factsEl.innerHTML = stop.keyFacts.map((f) => `<span class="guide-fact-chip">${f}</span>`).join('');
      stopButtons.forEach((b, i) => b.classList.toggle('active', i === idx));
    },
  });

  // Eventos UI · Selector de Idioma, Visita (1912 vs Hoy/11J) y Guía
  const chooserModal = document.getElementById('guide-chooser-modal');
  const pickTour1912 = document.getElementById('pick-tour-1912');
  const pickTourActual = document.getElementById('pick-tour-actual');
  const joanNameEl = document.getElementById('joan-name-label');
  const joanRoleEl = document.getElementById('joan-role-label');
  const joanDescEl = document.getElementById('joan-desc-label');
  const laiaNameEl = document.getElementById('laia-name-label');
  const laiaRoleEl = document.getElementById('laia-role-label');
  const laiaDescEl = document.getElementById('laia-desc-label');
  const voiceToggleBtn = document.getElementById('btn-voice-toggle');
  const autoToggleBtn = document.getElementById('btn-auto-tour');

  let pendingTourKey = urlParams.get('tour') === 'actual' ? 'actual' : '1912';

  function updateModalTourSelection(key) {
    pendingTourKey = TOURS[key] ? key : '1912';
    const isActual = pendingTourKey === 'actual';
    pickTour1912?.classList.toggle('active', !isActual);
    pickTourActual?.classList.toggle('active', isActual);
    if (joanNameEl) joanNameEl.textContent = uiStrings.joanName;
    if (laiaNameEl) laiaNameEl.textContent = uiStrings.laiaName;
    if (joanRoleEl && joanDescEl && laiaRoleEl && laiaDescEl) {
      joanRoleEl.textContent = isActual ? uiStrings.joanRoleActual : uiStrings.joanRole1912;
      joanDescEl.textContent = isActual ? uiStrings.joanDescActual : uiStrings.joanDesc1912;
      laiaRoleEl.textContent = isActual ? uiStrings.laiaRoleActual : uiStrings.laiaRole1912;
      laiaDescEl.textContent = isActual ? uiStrings.laiaDescActual : uiStrings.laiaDesc1912;
    }
  }

  function applyUiLanguage(lang, { speakTour = false } = {}) {
    currentLang = LANG_MAP[lang] ? lang : 'es';
    uiStrings = getUiStrings(currentLang);
    document.documentElement.lang = currentLang;
    document.title = uiStrings.pageTitle;
    try { localStorage.setItem('canbatllo_vr_lang', currentLang); } catch {}

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

    setText('topbar-title', uiStrings.topbarTitle);
    setText('topbar-sub', uiStrings.topbarSub);
    setText('topbar-back-link', uiStrings.backToWeb);
    setText('chooser-tag', uiStrings.chooserTag);
    setText('chooser-title', uiStrings.chooserTitle);
    setText('chooser-step-lang', uiStrings.chooserStepLang);
    setText('chooser-step-tour', uiStrings.chooserStepTour);
    setText('chooser-step-guide', uiStrings.chooserStepGuide);
    setText('tour-1912-pill', uiStrings.tour1912Pill);
    setText('tour-1912-label', uiStrings.tour1912Label);
    setText('tour-1912-desc', uiStrings.tour1912Desc);
    setText('tour-actual-pill', uiStrings.tourActualPill);
    setText('tour-actual-label', uiStrings.tourActualLabel);
    setText('tour-actual-desc', uiStrings.tourActualDesc);
    setText('choose-free-explore', uiStrings.freeExplore);
    setText('hud-mode-pill', uiStrings.hudMode);
    setText('hud-scale-pill', uiStrings.hudScale);
    setText('btn-guide-hide', uiStrings.btnHide);
    setText('btn-guide-show', uiStrings.btnShowGuide);
    setText('btn-tour-prev', uiStrings.btnPrev);
    setText('btn-tour-repeat', uiStrings.btnRepeat);
    setText('btn-tour-next', uiStrings.btnNext);
    setText('vr-heading', uiStrings.vrHeading);
    setHtml('vr-hint', uiStrings.vrHint);
    setText('btn-tour-mode-1912', uiStrings.tab1912);
    setText('btn-tour-mode-actual', uiStrings.tabActual);
    setText('btn-start-tour', uiStrings.btnChangeTour);
    if (voiceToggleBtn) voiceToggleBtn.textContent = voiceOn ? uiStrings.voiceOn : uiStrings.voiceOff;
    if (autoToggleBtn) autoToggleBtn.textContent = autoOn ? uiStrings.autoOn : uiStrings.autoOff;
    setText('cam-heading', uiStrings.camHeading);
    setText('btn-mode-3p', uiStrings.mode3p);
    setText('btn-mode-1p', uiStrings.mode1p);
    setText('btn-mode-orbit', uiStrings.modeOrbit);
    setText('btn-toggle-gate', uiStrings.btnGate);
    setText('btn-toggle-roofs', uiStrings.btnRoofs);
    setText('btn-toggle-night', uiStrings.btnNight);
    setText('btn-toggle-blocs', uiStrings.btnLabels1912);
    setText('btn-toggle-current', uiStrings.btnLabelsActual);
    setText('btn-reset-view', uiStrings.btnReset);
    setText('keys-heading', uiStrings.keysHeading);
    setHtml('keys-help-body', uiStrings.keysHtml);

    document.querySelectorAll('#topbar-lang-bar [data-lang], #modal-lang-bar [data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    updateModalTourSelection(pendingTourKey);
    tour.setLanguage(currentLang, { speak: speakTour });
  }

  document.querySelectorAll('#topbar-lang-bar [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modalOpen = chooserModal.style.display === 'flex';
      applyUiLanguage(btn.dataset.lang, { speakTour: !modalOpen });
    });
  });
  document.querySelectorAll('#modal-lang-bar [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyUiLanguage(btn.dataset.lang, { speakTour: false });
    });
  });

  applyUiLanguage(currentLang, { speakTour: false });
  if (pendingTourKey === 'actual') {
    tour.setTour('actual', { speak: false });
  }

  pickTour1912?.addEventListener('click', () => updateModalTourSelection('1912'));
  pickTourActual?.addEventListener('click', () => updateModalTourSelection('actual'));

  document.getElementById('choose-joan').addEventListener('click', () => {
    chooserModal.style.display = 'none';
    tour.setTour(pendingTourKey, { speak: true, nextGuideKey: 'joan' });
  });
  document.getElementById('choose-laia').addEventListener('click', () => {
    chooserModal.style.display = 'none';
    tour.setTour(pendingTourKey, { speak: true, nextGuideKey: 'laia' });
  });
  document.getElementById('choose-free-explore').addEventListener('click', () => {
    chooserModal.style.display = 'none';
    tour.setTour(pendingTourKey, { speak: false });
    tour.stopVoice();
  });
  document.getElementById('btn-start-tour').addEventListener('click', () => {
    updateModalTourSelection(tour.getTour().id);
    chooserModal.style.display = 'flex';
  });
  btnTour1912?.addEventListener('click', () => {
    updateModalTourSelection('1912');
    tour.setTour('1912', { speak: true });
  });
  btnTourActual?.addEventListener('click', () => {
    updateModalTourSelection('actual');
    tour.setTour('actual', { speak: true });
  });

  document.getElementById('btn-tour-prev').addEventListener('click', () => tour.prev());
  document.getElementById('btn-tour-next').addEventListener('click', () => tour.next());
  document.getElementById('btn-tour-repeat').addEventListener('click', () => tour.repeat());

  voiceToggleBtn.addEventListener('click', (e) => {
    voiceOn = !voiceOn;
    tour.setVoiceEnabled(voiceOn);
    e.currentTarget.classList.toggle('active', voiceOn);
    e.currentTarget.textContent = voiceOn ? uiStrings.voiceOn : uiStrings.voiceOff;
  });

  autoToggleBtn.addEventListener('click', (e) => {
    autoOn = !autoOn;
    tour.setAutoAdvance(autoOn);
    e.currentTarget.classList.toggle('active', autoOn);
    e.currentTarget.textContent = autoOn ? uiStrings.autoOn : uiStrings.autoOff;
  });

  document.getElementById('btn-mode-3p').addEventListener('click', () => applyCameraMode('3p'));
  document.getElementById('btn-mode-1p').addEventListener('click', () => applyCameraMode('1p'));
  document.getElementById('btn-mode-orbit').addEventListener('click', () => applyCameraMode('orbit'));
  document.getElementById('btn-toggle-gate').addEventListener('click', () => setGateState(!gateOpen));
  document.getElementById('btn-toggle-roofs').addEventListener('click', () => setRoofsState(!roofsOpen));
  document.getElementById('btn-toggle-night').addEventListener('click', () => setNightState(!nightMode));
  toggleHistBtn?.addEventListener('click', toggleHistoricalLabels);
  toggleCurrentBtn?.addEventListener('click', toggleCurrentLabels);
  document.getElementById('btn-reset-view').addEventListener('click', () => tour.goToStop(0, false, { instant: true }));

  function toggleGuidePanel(show) {
    guideCard.style.display = show ? 'block' : 'none';
    showGuideBtn.style.display = show ? 'none' : 'inline-block';
  }
  document.getElementById('btn-guide-hide').addEventListener('click', () => toggleGuidePanel(false));
  showGuideBtn.addEventListener('click', () => toggleGuidePanel(true));

  const doorPrompt = document.getElementById('door-prompt');
  doorPrompt.addEventListener('click', () => setGateState(!gateOpen));

  // Teclado y ratón
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (k === 'v') applyCameraMode(camMode === '1p' ? '3p' : '1p');
    if (k === 'o') applyCameraMode(camMode === 'orbit' ? '3p' : 'orbit');
    if (k === 'e') setGateState(!gateOpen);
    if (k === 't') setRoofsState(!roofsOpen);
    if (k === 'n') setNightState(!nightMode);
    if (k === 'b') toggleHistoricalLabels();
    if (k === 'c') toggleCurrentLabels();
    if (k === 'g') tour.next();
    if (k === 'h') toggleGuidePanel(guideCard.style.display === 'none');
  });
  window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (camMode === 'orbit') return;
    dragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointermove', (e) => {
    if (!dragging || camMode === 'orbit') return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    playerYaw -= dx * 0.0055;
    camPitch = Math.max(-0.85, Math.min(0.65, camPitch - dy * 0.0045));
    playerRig.rotation.y = playerYaw;
    updateDesktopCamera();
  });

  // WebXR Session events (Meta Quest)
  renderer.xr.addEventListener('sessionstart', () => {
    avatar3P.root.visible = false;
    fpHands.rig.visible = false;
    if (camera.parent !== playerRig) {
      scene.remove(camera);
      playerRig.add(camera);
    }
    camera.position.set(0, 0, 0);
    camera.rotation.set(0, 0, 0);
  });
  renderer.xr.addEventListener('sessionend', () => applyCameraMode(camMode));

  window.addEventListener('resize', () => {
    camera.aspect = wrap.clientWidth / wrap.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  });

  // Mostrar selector inicial
  loadingEl.style.display = 'none';
  chooserModal.style.display = 'flex';
  applyCameraMode('3p');

  // Bucle principal de animación y WebXR
  const clock = new THREE.Clock();
  let gateAngle = 0;
  let roofLift = 0;
  let xrTriggerCooldown = 0;

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // 1) Movimiento escritorio: A/D y ←/→ GIRAN al personaje y W/S (↑/↓) caminan siempre DE FRENTE
    //    con colisión real contra muros, tabiques, piques y portón cerrado!
    let moving = false;
    let blockedByClosedGate = false;
    const isGateClosed = gateAngle < 0.85;

    if (!renderer.xr.isPresenting && camMode !== 'orbit') {
      const turn = (keys['a'] || keys['arrowleft'] ? 1 : 0) - (keys['d'] || keys['arrowright'] ? 1 : 0);
      const fwd = (keys['w'] || keys['arrowup'] ? 1 : 0) - (keys['s'] || keys['arrowdown'] ? 1 : 0);
      if ((turn !== 0 || fwd !== 0) && tour.isWalking()) {
        tour.cancelWalk();
      }
      if (turn !== 0) {
        playerYaw += turn * 2.15 * dt;
        playerRig.rotation.y = playerYaw;
      }
      if (fwd !== 0) {
        const speed = (keys['shift'] ? 14.0 : 7.5) * dt;
        const vx = -Math.sin(playerYaw) * fwd * speed;
        const vz = -Math.cos(playerYaw) * fwd * speed;
        const prevX = playerRig.position.x, prevZ = playerRig.position.z;
        const res = wallCollider.moveWithCollisions(prevX, prevZ, vx, vz, isGateClosed);
        playerRig.position.x = res.x;
        playerRig.position.z = res.z;
        blockedByClosedGate = res.hitClosedGate;
        if (Math.hypot(res.x - prevX, res.z - prevZ) > 0.002) {
          moving = true;
        }
        // En 3ª persona el avatar mira SIEMPRE en el sentido en que camina (de frente, nunca de lado!)
        const targetLocalYaw = fwd > 0 ? 0.0 : Math.PI;
        let diff = targetLocalYaw - avatar3P.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        avatar3P.root.rotation.y += diff * Math.min(1, dt * 12.0);
      } else if (turn !== 0) {
        // Al girar quieto, reorienta suavemente al avatar hacia el frente de la cámara
        let diff = -avatar3P.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        avatar3P.root.rotation.y += diff * Math.min(1, dt * 10.0);
      }
    }

    // 2) Locomoción Meta Quest WebXR (mandos) con las mismas colisiones reales contra paredes y portón
    if (renderer.xr.isPresenting) {
      xrTriggerCooldown = Math.max(0, xrTriggerCooldown - dt);
      const session = renderer.xr.getSession();
      if (session) {
        for (const src of session.inputSources) {
          const gp = src.gamepad;
          if (!gp) continue;
          const ax = gp.axes[2] || gp.axes[0] || 0;
          const ay = gp.axes[3] || gp.axes[1] || 0;
          if (src.handedness === 'left' && (Math.abs(ax) > 0.15 || Math.abs(ay) > 0.15)) {
            if (tour.isWalking()) tour.cancelWalk();
            const dir = new THREE.Vector3();
            camera.getWorldDirection(dir);
            dir.y = 0;
            dir.normalize();
            const right = new THREE.Vector3(-dir.z, 0, dir.x);
            const dx = (dir.x * (-ay) * 6.5 + right.x * ax * 5.0) * dt;
            const dz = (dir.z * (-ay) * 6.5 + right.z * ax * 5.0) * dt;
            const res = wallCollider.moveWithCollisions(playerRig.position.x, playerRig.position.z, dx, dz, isGateClosed);
            playerRig.position.x = res.x;
            playerRig.position.z = res.z;
          }
          if (src.handedness === 'right' && Math.abs(ax) > 0.55) {
            playerRig.rotation.y -= ax * 1.6 * dt;
          }
          if (gp.buttons[0]?.pressed && xrTriggerCooldown <= 0) {
            xrTriggerCooldown = 0.9;
            tour.next();
          }
        }
      }
    }

    // Animación de pasos del avatar en 3ª persona (tanto caminata manual como guiada!)
    const walkSwing = (moving || tourWalking) ? Math.sin(elapsed * 9.5) * 0.55 : 0;
    avatar3P.leftLeg.rotation.x = walkSwing;
    avatar3P.rightLeg.rotation.x = -walkSwing;
    avatar3P.leftArm.rotation.x = -walkSwing * 0.7;
    avatar3P.rightArm.rotation.x = walkSwing * 0.7;

    // 3) Animación suave del Portón Principal [E] (acceso peatonal y de carros desde C/ Constitució)
    const targetGate = gateOpen ? Math.PI * 0.56 : 0.0;
    gateAngle += (targetGate - gateAngle) * Math.min(1, dt * 6.0);
    if (gatePivotL) gatePivotL.rotation.y = gateAngle;
    if (gatePivotR) gatePivotR.rotation.y = -gateAngle;

    // Aviso contextual cerca del Portón (o al chocar contra él cerrado!)
    const distGate = Math.hypot(playerRig.position.x - (-95.4), playerRig.position.z - 0.9);
    if ((distGate < 13 || blockedByClosedGate) && camMode !== 'orbit' && !renderer.xr.isPresenting) {
      doorPrompt.style.display = 'block';
      doorPrompt.textContent = gateOpen
        ? uiStrings.doorClose
        : (blockedByClosedGate ? uiStrings.doorLocked : uiStrings.doorOpen);
    } else {
      doorPrompt.style.display = 'none';
    }

    // 4) Animación suave de cubiertas desmontables [T]
    const targetLift = roofsOpen ? 1.0 : 0.0;
    roofLift += (targetLift - roofLift) * Math.min(1, dt * 5.0);
    roofNodes.forEach((rn) => {
      rn.position.y = (rn.userData.baseY || 0) + roofLift * 24.0;
      rn.visible = roofLift < 0.95;
    });

    // 5) Actualizar maquinaria, obreras, agua del Canal, cercanía de carteles y guía (caminata + voz)
    machinery.update(elapsed);
    workers.update(elapsed);
    const camWorld = new THREE.Vector3();
    camera.getWorldPosition(camWorld);
    surfaceFx?.update(elapsed, camWorld, camMode === 'orbit' && !renderer.xr.isPresenting);
    tour.update(elapsed, dt, camWorld);

    if (camMode === 'orbit' && !renderer.xr.isPresenting) {
      orbit.update();
    } else {
      updateDesktopCamera();
    }

    renderer.render(scene, camera);
  });
}

init().catch(console.error);
