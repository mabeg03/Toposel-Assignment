import * as THREE from "three";

const PURPLE = 0x6e5fb8;
const PURPLE_DARK = 0x56489a;
const LABEL_BG = "#6a5bb0";

function createLabelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = LABEL_BG;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft highlight
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, "rgba(255,255,255,0.08)");
  grad.addColorStop(0.45, "rgba(255,255,255,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.12)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = "italic 800 120px Outfit, Arial, sans-serif";
  ctx.fillText("bolly", canvas.width / 2, 280);

  ctx.font = "700 64px Outfit, Arial, sans-serif";
  ctx.fillText("Clarify Shampoo", canvas.width / 2, 400);

  ctx.font = "500 36px Outfit, Arial, sans-serif";
  const lines = [
    "Scalp Reset + Deep Cleanse.",
    "For build-up prone and oily scalps.",
  ];
  lines.forEach((line, i) => {
    ctx.fillText(line, canvas.width / 2, 500 + i * 48);
  });

  // Vertical side text baked as top strip for wrap
  ctx.save();
  ctx.translate(90, 720);
  ctx.rotate(-Math.PI / 2);
  ctx.font = "600 28px Outfit, Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("PERFORMANCE DRIVEN HAIRCARE", 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createBottle() {
  const group = new THREE.Group();
  const purpleMat = new THREE.MeshPhysicalMaterial({
    color: PURPLE,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.2,
    sheen: 0.4,
    sheenColor: new THREE.Color(0xb8aef5),
  });
  const darkMat = purpleMat.clone();
  darkMat.color = new THREE.Color(PURPLE_DARK);

  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xf5f5f7,
    roughness: 0.35,
    metalness: 0.05,
    clearcoat: 0.5,
  });

  const labelMat = new THREE.MeshPhysicalMaterial({
    map: createLabelTexture(),
    roughness: 0.45,
    metalness: 0.02,
    clearcoat: 0.3,
  });

  // Body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 2.35, 64), purpleMat);
  body.position.y = 0.15;
  group.add(body);

  // Label wrap band
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.735, 0.78, 1.35, 64, 1, true), labelMat);
  label.position.y = 0.05;
  group.add(label);

  // Shoulder
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.78, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), purpleMat);
  shoulder.position.y = 1.32;
  shoulder.scale.set(1, 0.55, 1);
  group.add(shoulder);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.42, 32), darkMat);
  neck.position.y = 1.72;
  group.add(neck);

  // Collar ring
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 16, 48), whiteMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.95;
  group.add(collar);

  // Pump housing
  const pumpBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.22, 32), whiteMat);
  pumpBase.position.y = 2.08;
  group.add(pumpBase);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 16), whiteMat);
  stem.position.y = 2.35;
  group.add(stem);

  // Nozzle / head
  const head = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.11, 0.28, 8, 16),
    whiteMat
  );
  head.rotation.z = Math.PI / 2;
  head.position.set(0.12, 2.55, 0);
  group.add(head);

  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), whiteMat);
  tip.position.set(0.32, 2.55, 0);
  group.add(tip);

  // Soft bottom cap
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.72, 0.18, 48), darkMat);
  bottom.position.y = -1.1;
  group.add(bottom);

  group.rotation.z = -0.35;
  group.rotation.x = 0.08;
  group.position.y = -0.15;

  return group;
}

function init() {
  const mount = document.getElementById("bottle-canvas");
  if (!mount) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.55, 6.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  mount.appendChild(renderer.domElement);

  const bottle = createBottle();
  scene.add(bottle);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3.5, 5, 4);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xd8d0ff, 1.1);
  fill.position.set(-4, 2, 2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffffff, 0.75);
  rim.position.set(0, 2, -4);
  scene.add(rim);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));

  // Interaction state
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let targetRotY = 0.35;
  let targetRotX = 0.08;
  let currentRotY = 0.35;
  let currentRotX = 0.08;
  let autoSpin = 0.0022;

  const getPoint = (e) => {
    if (e.touches && e.touches[0]) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  };

  const onDown = (e) => {
    isDragging = true;
    autoSpin = 0;
    const p = getPoint(e);
    prevX = p.x;
    prevY = p.y;
    mount.style.cursor = "grabbing";
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const p = getPoint(e);
    const dx = p.x - prevX;
    const dy = p.y - prevY;
    targetRotY += dx * 0.008;
    targetRotX += dy * 0.004;
    targetRotX = Math.max(-0.45, Math.min(0.55, targetRotX));
    prevX = p.x;
    prevY = p.y;
  };

  const onUp = () => {
    isDragging = false;
    mount.style.cursor = "grab";
    autoSpin = 0.0012;
  };

  mount.addEventListener("mousedown", onDown);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);

  mount.addEventListener("touchstart", onDown, { passive: true });
  mount.addEventListener("touchmove", (e) => {
    onMove(e);
  }, { passive: true });
  mount.addEventListener("touchend", onUp);
  mount.addEventListener("touchcancel", onUp);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = mount;
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener("resize", resize);

  const tick = () => {
    requestAnimationFrame(tick);
    if (!isDragging) targetRotY += autoSpin;
    currentRotY += (targetRotY - currentRotY) * 0.12;
    currentRotX += (targetRotX - currentRotX) * 0.12;

    bottle.rotation.y = currentRotY;
    bottle.rotation.x = currentRotX;
    bottle.rotation.z = -0.28 + Math.sin(currentRotY * 0.4) * 0.04;

    renderer.render(scene, camera);
  };
  tick();
}

init();
