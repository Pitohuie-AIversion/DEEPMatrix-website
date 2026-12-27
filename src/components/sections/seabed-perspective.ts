import { LinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Texture, WebGLRenderer } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function mountPerspective(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x08172a);
  const scene = new Scene();
  // The caller has already decoded the poster. Upload it without a second bitmap.
  const texture = new Texture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  const geometry = new PlaneGeometry(2 * image.naturalWidth / image.naturalHeight, 2);
  const material = new MeshBasicMaterial({ map: texture });
  scene.add(new Mesh(geometry, material));

  const camera = new PerspectiveCamera(36, 1, 0.1, 20);
  camera.position.z = 3.35;
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.rotateSpeed = 0.45;
  controls.minAzimuthAngle = -0.32;
  controls.maxAzimuthAngle = 0.32;
  controls.minPolarAngle = Math.PI / 2 - 0.18;
  controls.maxPolarAngle = Math.PI / 2 + 0.18;
  controls.saveState();

  const draw = () => renderer.render(scene, camera);
  let lastWidth = 0;
  let lastHeight = 0;
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height || (width === lastWidth && height === lastHeight)) return;
    lastWidth = width;
    lastHeight = height;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  };
  const onKey = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowLeft": controls.rotateLeft(0.08); break;
      case "ArrowRight": controls.rotateLeft(-0.08); break;
      case "ArrowUp": controls.rotateUp(0.06); break;
      case "ArrowDown": controls.rotateUp(-0.06); break;
      case "Home": controls.reset(); break;
      default: return;
    }
    event.preventDefault();
    controls.update();
  };
  const observer = new ResizeObserver(resize);
  controls.addEventListener("change", draw);
  canvas.addEventListener("keydown", onKey);
  observer.observe(canvas);
  resize();
  return () => {
    observer.disconnect();
    canvas.removeEventListener("keydown", onKey);
    controls.removeEventListener("change", draw);
    controls.dispose();
    geometry.dispose();
    material.dispose();
    texture.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
