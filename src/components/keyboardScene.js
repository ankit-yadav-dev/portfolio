import {
  AmbientLight, Color, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Scene, Shape,
  CanvasTexture, SRGBColorSpace, WebGLRenderer,
} from "three";

function roundedBlock(width, length, height, inset) {
  const x = width / 2;
  const y = length / 2;
  const radius = inset * 1.45;
  const outline = new Shape();
  outline.moveTo(-x + radius, -y);
  outline.lineTo(x - radius, -y);
  outline.quadraticCurveTo(x, -y, x, -y + radius);
  outline.lineTo(x, y - radius);
  outline.quadraticCurveTo(x, y, x - radius, y);
  outline.lineTo(-x + radius, y);
  outline.quadraticCurveTo(-x, y, -x, y - radius);
  outline.lineTo(-x, -y + radius);
  outline.quadraticCurveTo(-x, -y, -x + radius, -y);

  const geometry = new ExtrudeGeometry(outline, {
    depth: height, bevelSize: inset, bevelThickness: inset,
    bevelSegments: 3, curveSegments: 5, steps: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function capLabel(label) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fbfdff";
  context.font = `700 ${label.length > 2 ? 39 : 53}px monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, 64, 66);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function mountKeyboard(host, caps, state) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return undefined;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 7.9, 10.3);
  camera.lookAt(0, 0, 0);
  const deck = new Group();
  scene.add(deck);

  const base = new Mesh(roundedBlock(6.6, 4.45, 0.25, 0.18), new MeshStandardMaterial({ color: "#20232a", roughness: 0.77 }));
  base.position.y = -0.25;
  deck.add(base);
  const plate = new Mesh(roundedBlock(6.34, 4.2, 0.055, 0.075), new MeshStandardMaterial({ color: "#32363d", roughness: 0.69 }));
  plate.position.y = 0.125;
  deck.add(plate);

  const capGeometry = roundedBlock(0.76, 0.76, 0.23, 0.09);
  const labelGeometry = new PlaneGeometry(0.74, 0.74);
  const keys = caps.map(([label, color], index) => {
    const group = new Group();
    group.position.set((index % 6 - 2.5) * 1.02, 0.27, -1.31 + Math.floor(index / 6) * 1.01);
    const housing = new Mesh(capGeometry, new MeshStandardMaterial({ color: new Color(color), roughness: 0.64 }));
    const top = new Mesh(labelGeometry, new MeshBasicMaterial({ map: capLabel(label), transparent: true, depthWrite: false }));
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.325;
    group.add(housing, top);
    deck.add(group);
    return group;
  });

  scene.add(new AmbientLight(0xffffff, 1.3));
  const mainLight = new DirectionalLight(0xfff1da, 2.0);
  mainLight.position.set(-3, 7, 4);
  scene.add(mainLight);
  const rim = new DirectionalLight(0x8399ff, 1.1);
  rim.position.set(3, 2, -5);
  scene.add(rim);

  let frame = 0;
  let running = true;
  let drawable = false;

  function updateVisibility() {
    if (running && drawable && state.visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(render);
    } else if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    drawable = width > 0 && height > 0;
    if (drawable) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.setLength(13 * Math.max(1, 1 / camera.aspect));
      camera.updateProjectionMatrix();
    }
    updateVisibility();
  }

  function render(now) {
    frame = 0;
    const time = now * 0.001;
    deck.rotation.y += (state.angle + state.x * 0.19 - deck.rotation.y) * 0.055;
    deck.rotation.x += (state.y * 0.13 - 0.10 - deck.rotation.x) * 0.055;
    deck.rotation.z = Math.sin(time * 0.75) * 0.024 + 0.14;
    deck.position.y = Math.sin(time * 1.1) * 0.145;
    for (const [index, key] of keys.entries()) {
      key.position.y = 0.28 - Math.max(0, Math.sin(time * 1.8 - index * 0.62)) ** 18 * 0.075;
    }
    renderer.render(scene, camera);
    if (!host.hasAttribute("data-rendered")) host.dataset.rendered = "true";
    updateVisibility();
  }

  function onContextLost(event) {
    event.preventDefault();
    running = false;
    updateVisibility();
    delete host.dataset.rendered;
  }

  function onContextRestored() {
    running = true;
    updateVisibility();
  }

  host.append(canvas);
  resize();
  deck.rotation.y = state.angle;
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  document.addEventListener("visibilitychange", updateVisibility);

  return {
    updateVisibility,
    dispose() {
      running = false;
      updateVisibility();
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      document.removeEventListener("visibilitychange", updateVisibility);
      const geometries = new Set();
      scene.traverse((object) => {
        if (!object.isMesh) return;
        geometries.add(object.geometry);
        object.material.map?.dispose();
        object.material.dispose();
      });
      geometries.forEach((geometry) => geometry.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      delete host.dataset.rendered;
    },
  };
}
