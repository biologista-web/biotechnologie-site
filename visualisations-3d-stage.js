import { buildScene } from "./visualisations-3d-builders.js";

const THREE_SOURCES = [
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
  "https://unpkg.com/three@0.170.0/build/three.module.js"
];

export async function loadThree() {
  let lastError;
  for (const source of THREE_SOURCES) {
    try {
      return await import(source);
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error("Three.js n'a pas pu être chargé depuis les CDN configurés.", { cause: lastError });
}

export class SimulationStage {
  constructor(container, THREE, topic, parameterValue) {
    this.container = container;
    this.THREE = THREE;
    this.topic = topic;
    this.running = false;
    this.speed = 1;
    this.time = 0;
    this.frame = 0;
    this.previousTime = 0;
    this.pointer = null;
    this.theta = 0.72;
    this.phi = 1.08;
    this.radius = 9;
    this.state = {};
    if (topic.parameter) this.state[topic.parameter.key] = parameterValue;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07101f);
    this.scene.fog = new THREE.Fog(0x07101f, 13, 30);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.setAttribute("aria-label", `Scène 3D interactive : ${topic.title}`);
    this.renderer.domElement.setAttribute("role", "img");
    container.replaceChildren(this.renderer.domElement);

    this.scene.add(new THREE.HemisphereLight(0xc8eaff, 0x152139, 2.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 7, 6);
    keyLight.castShadow = true;
    this.scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x38bdf8, 24, 18);
    rimLight.position.set(-5, 2, -3);
    this.scene.add(rimLight);

    const grid = new THREE.GridHelper(16, 32, 0x1d4b68, 0x183048);
    grid.position.y = -2.31;
    this.scene.add(grid);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    this.simulation = buildScene(THREE, topic, this.state);
    this.scene.add(this.simulation.object);
    this.bindControls();
    this.resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(() => this.resize())
      : null;
    if (this.resizeObserver) this.resizeObserver.observe(container);
    window.addEventListener("resize", this.handleWindowResize);
    this.resize();
    this.render();
  }

  handleWindowResize = () => this.resize();

  bindControls() {
    const canvas = this.renderer.domElement;
    this.handlePointerDown = (event) => {
      this.pointer = { x: event.clientX, y: event.clientY, id: event.pointerId };
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-dragging");
    };
    this.handlePointerMove = (event) => {
      if (!this.pointer || this.pointer.id !== event.pointerId) return;
      const dx = event.clientX - this.pointer.x;
      const dy = event.clientY - this.pointer.y;
      this.pointer.x = event.clientX;
      this.pointer.y = event.clientY;
      this.theta -= dx * 0.008;
      this.phi = Math.max(0.18, Math.min(Math.PI - 0.18, this.phi + dy * 0.008));
      this.updateCamera();
      this.render();
    };
    this.handlePointerUp = (event) => {
      if (this.pointer && this.pointer.id === event.pointerId) this.pointer = null;
      canvas.classList.remove("is-dragging");
    };
    this.handleWheel = (event) => {
      event.preventDefault();
      this.radius = Math.max(4.5, Math.min(16, this.radius + event.deltaY * 0.008));
      this.updateCamera();
      this.render();
    };
    canvas.addEventListener("pointerdown", this.handlePointerDown);
    canvas.addEventListener("pointermove", this.handlePointerMove);
    canvas.addEventListener("pointerup", this.handlePointerUp);
    canvas.addEventListener("pointercancel", this.handlePointerUp);
    canvas.addEventListener("wheel", this.handleWheel, { passive: false });
  }

  updateCamera() {
    const sinPhi = Math.sin(this.phi);
    this.camera.position.set(
      this.radius * sinPhi * Math.sin(this.theta),
      this.radius * Math.cos(this.phi),
      this.radius * sinPhi * Math.cos(this.theta)
    );
    this.camera.lookAt(0, 0, 0);
  }

  resize() {
    if (!this.renderer || !this.container) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(300, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.updateCamera();
    this.render();
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  animate = (stamp) => {
    if (!this.running) return;
    if (this.previousTime) {
      this.time += Math.min((stamp - this.previousTime) / 1000, 0.05) * this.speed;
    }
    this.previousTime = stamp;
    this.simulation.update(this.time);
    this.render();
    this.frame = window.requestAnimationFrame(this.animate);
  };

  play() {
    if (this.running) return;
    this.running = true;
    this.previousTime = 0;
    this.frame = window.requestAnimationFrame(this.animate);
  }

  pause() {
    this.running = false;
    this.previousTime = 0;
    window.cancelAnimationFrame(this.frame);
  }

  reset() {
    this.pause();
    this.time = 0;
    this.simulation.update(0);
    this.render();
  }

  setSpeed(value) {
    this.speed = Number(value);
  }

  setParameter(value) {
    if (!this.topic.parameter) return;
    this.state[this.topic.parameter.key] = Number(value);
    if (this.topic.parameter.rebuild) {
      this.simulation.dispose();
      this.scene.remove(this.simulation.object);
      this.simulation = buildScene(this.THREE, this.topic, this.state);
      this.scene.add(this.simulation.object);
    }
    this.simulation.update(this.time);
    this.render();
  }

  dispose() {
    this.pause();
    this.resizeObserver?.disconnect();
    window.removeEventListener("resize", this.handleWindowResize);
    const canvas = this.renderer.domElement;
    canvas.removeEventListener("pointerdown", this.handlePointerDown);
    canvas.removeEventListener("pointermove", this.handlePointerMove);
    canvas.removeEventListener("pointerup", this.handlePointerUp);
    canvas.removeEventListener("pointercancel", this.handlePointerUp);
    canvas.removeEventListener("wheel", this.handleWheel);
    this.scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (!object.material) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (material.map) material.map.dispose();
        material.dispose();
      });
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.container.replaceChildren();
    this.simulation = null;
    this.renderer = null;
  }
}
