/**
 * Three.js trade globe: land drawn as dots, a soft atmosphere, and animated
 * routes from the origin port to each destination. Framework-free so the
 * React wrapper can load it lazily (it pulls in three.js).
 */
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  CubicBezierCurve3,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import globeData from "@/generated/globe-points.json";

export type Place = { name: string; lat: number; lng: number };

export type GlobeOptions = {
  /** Halo strength: lower on light backgrounds. */
  glow?: number;
  canvas: HTMLCanvasElement;
  /** Absolutely positioned layer for HTML labels (same box as the canvas). */
  labels?: HTMLElement | null;
  origin: Place;
  destinations: readonly Place[];
  reducedMotion: boolean;
};

const COLORS = {
  dot: new Color("#f4f2ee"),
  ocean: new Color("#1c1916"),
  lime: new Color("#ffc58c"),
  route: new Color("#ffc58c"),
};

const DEG = Math.PI / 180;

/** Lat/lng in degrees to a point on a sphere of radius r (+z faces lng −90 before rotation). */
function toVector(lat: number, lng: number, r = 1) {
  const phi = (90 - lat) * DEG;
  const theta = (lng + 180) * DEG;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/* ----------------------------------------------------------------------------
 * Shaders
 * ------------------------------------------------------------------------- */

const dotVertex = /* glsl */ `
  uniform float uSize;
  uniform float uTime;
  attribute float aRand;
  varying float vFacing;
  varying float vTwinkle;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFacing = normalize(normalMatrix * position).z;
    vTwinkle = 0.75 + 0.25 * sin(uTime * (0.6 + aRand * 1.4) + aRand * 40.0);
    gl_PointSize = uSize * (0.55 + 0.45 * max(vFacing, 0.0));
    gl_Position = projectionMatrix * mv;
  }
`;

const dotFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vFacing;
  varying float vTwinkle;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.32, d);
    float light = smoothstep(-0.1, 0.75, vFacing);
    gl_FragColor = vec4(uColor, edge * mix(0.12, 0.95, light) * vTwinkle);
  }
`;

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vNormal;
  void main() {
    // Back faces: normal.z runs from 0 at the outer rim to about -0.6 where the
    // halo meets the globe, so the glow is brightest at the globe edge and fades out.
    float i = pow(clamp(-vNormal.z * 1.7, 0.0, 1.0), 3.2);
    gl_FragColor = vec4(uColor, i * uStrength);
  }
`;

const routeVertex = /* glsl */ `
  varying float vT;
  void main() {
    vT = uv.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const routeFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOffset;
  uniform float uStatic;
  varying float vT;
  void main() {
    // A bright head travels from origin (t=0) to destination (t=1) with a fading tail.
    float head = fract(uTime * 0.16 + uOffset) * 1.5 - 0.1;
    float d = head - vT;
    float comet = smoothstep(0.42, 0.0, d) * step(0.0, d);
    float base = 0.16;
    float a = mix(base + comet * 0.95, 0.55, uStatic);
    gl_FragColor = vec4(uColor, a);
  }
`;

/* ----------------------------------------------------------------------------
 * Scene
 * ------------------------------------------------------------------------- */

export function createGlobe({ canvas, labels, origin, destinations, reducedMotion, glow = 0.32 }: GlobeOptions) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 4.2);

  // tilt → spin → content, so dragging spins around the globe's own axis.
  const tilt = new Group();
  const spin = new Group();
  tilt.add(spin);
  scene.add(tilt);

  // Start with the origin facing the viewer.
  const baseSpin = (-origin.lng - 90) * DEG;
  const baseTilt = Math.min(Math.max(origin.lat * DEG, -0.5), 0.5) * 0.8;
  spin.rotation.y = baseSpin;
  tilt.rotation.x = baseTilt;

  // Ocean sphere hides the dots on the far side.
  const oceanGeo = new SphereGeometry(0.985, 64, 64);
  const oceanMat = new MeshBasicMaterial({ color: COLORS.ocean });
  spin.add(new Mesh(oceanGeo, oceanMat));

  // Atmosphere glow (drawn on the inside of a larger sphere).
  const atmoGeo = new SphereGeometry(1.2, 64, 64);
  const atmoMat = new ShaderMaterial({
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    uniforms: { uColor: { value: COLORS.lime }, uStrength: { value: glow } },
    side: BackSide,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  scene.add(new Mesh(atmoGeo, atmoMat));

  // Land dots.
  const raw = globeData.points;
  const count = raw.length / 2;
  const positions = new Float32Array(count * 3);
  const rands = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const v = toVector(raw[i * 2]! / 10, raw[i * 2 + 1]! / 10, 1.0);
    positions.set([v.x, v.y, v.z], i * 3);
    rands[i] = Math.random();
  }
  const dotGeo = new BufferGeometry();
  dotGeo.setAttribute("position", new BufferAttribute(positions, 3));
  dotGeo.setAttribute("aRand", new BufferAttribute(rands, 1));
  const dotUniforms = { uSize: { value: 4 }, uTime: { value: 0 }, uColor: { value: COLORS.dot } };
  const dotMat = new ShaderMaterial({
    vertexShader: dotVertex,
    fragmentShader: dotFragment,
    uniforms: dotUniforms,
    transparent: true,
    depthWrite: false,
  });
  spin.add(new Points(dotGeo, dotMat));

  // Routes.
  const from = toVector(origin.lat, origin.lng, 1.0);
  const routeTimes: Array<{ value: number }> = [];
  const disposables: Array<{ dispose(): void }> = [oceanGeo, oceanMat, atmoGeo, atmoMat, dotGeo, dotMat];

  destinations.forEach((dest, i) => {
    const end = toVector(dest.lat, dest.lng, 1.0);
    const lift = 0.12 + from.angleTo(end) * 0.28;
    const c1 = from.clone().lerp(end, 0.25).normalize().multiplyScalar(1 + lift);
    const c2 = from.clone().lerp(end, 0.75).normalize().multiplyScalar(1 + lift);
    const curve = new CubicBezierCurve3(from, c1, c2, end);
    const geo = new TubeGeometry(curve, 96, 0.0042, 6, false);
    const uTime = { value: 0 };
    routeTimes.push(uTime);
    const mat = new ShaderMaterial({
      vertexShader: routeVertex,
      fragmentShader: routeFragment,
      uniforms: {
        uColor: { value: COLORS.route },
        uTime,
        uOffset: { value: i / destinations.length },
        uStatic: { value: reducedMotion ? 1 : 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    spin.add(new Mesh(geo, mat));
    disposables.push(geo, mat);
  });

  // Markers: destination dots, an origin dot and two pulsing rings at the origin.
  const markerGeo = new SphereGeometry(0.014, 12, 12);
  const markerMat = new MeshBasicMaterial({ color: COLORS.lime });
  const originMarkerMat = new MeshBasicMaterial({ color: 0xffffff });
  disposables.push(markerGeo, markerMat, originMarkerMat);
  for (const dest of destinations) {
    const m = new Mesh(markerGeo, markerMat);
    m.position.copy(toVector(dest.lat, dest.lng, 1.003));
    spin.add(m);
  }
  const originMarker = new Mesh(markerGeo, originMarkerMat);
  originMarker.scale.setScalar(1.5);
  originMarker.position.copy(toVector(origin.lat, origin.lng, 1.004));
  spin.add(originMarker);

  const ringGeo = new RingGeometry(0.03, 0.036, 48);
  disposables.push(ringGeo);
  const rings = [0, 0.5].map((phase) => {
    const mat = new MeshBasicMaterial({ color: COLORS.lime, transparent: true, side: DoubleSide, depthWrite: false });
    const ring = new Mesh(ringGeo, mat);
    const pos = toVector(origin.lat, origin.lng, 1.006);
    ring.position.copy(pos);
    ring.lookAt(pos.clone().multiplyScalar(2));
    spin.add(ring);
    disposables.push(mat);
    return { ring, mat, phase };
  });

  /* ---------------- HTML labels ---------------- */

  const labelEls: Array<{ el: HTMLElement; pos: Vector3 }> = [];
  if (labels) {
    labels.replaceChildren();
    const make = (place: Place, primary: boolean) => {
      const el = document.createElement("span");
      el.className = `globe-label${primary ? " globe-label--origin" : ""}`;
      el.textContent = place.name;
      labels.appendChild(el);
      labelEls.push({ el, pos: toVector(place.lat, place.lng, 1.02) });
    };
    make(origin, true);
    destinations.forEach((d) => make(d, false));
  }

  const tmp = new Vector3();
  const normal = new Vector3();
  let width = 1;
  let height = 1;

  function updateLabels() {
    for (const { el, pos } of labelEls) {
      tmp.copy(pos).applyMatrix4(spin.matrixWorld);
      normal.copy(tmp).normalize();
      // Facing the camera when the surface normal points towards it.
      const facing = normal.dot(tmp.clone().sub(camera.position).normalize().negate());
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * width;
      const y = (-tmp.y * 0.5 + 0.5) * height;
      const visible = facing > 0.18;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = visible ? String(Math.min(1, (facing - 0.18) * 4)) : "0";
    }
  }

  /* ---------------- Interaction ---------------- */

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let velocity = 0;
  let tiltTarget = baseTilt;
  const autoSpeed = reducedMotion ? 0 : 0.055; // radians per second

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velocity = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    const delta = (dx / Math.max(width, 1)) * Math.PI * 1.2;
    spin.rotation.y += delta;
    velocity = delta * 60;
    tiltTarget = Math.min(Math.max(tiltTarget + (dy / Math.max(height, 1)) * 1.2, -0.6), 0.8);
    if (!running) renderOnce();
  };
  const onUp = (e: PointerEvent) => {
    dragging = false;
    canvas.style.cursor = "grab";
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.style.cursor = "grab";

  /* ---------------- Loop ---------------- */

  let running = false;
  let raf = 0;
  let last = performance.now();
  let time = 0;

  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (!dragging) {
      spin.rotation.y += (autoSpeed + velocity) * dt;
      velocity *= Math.pow(0.04, dt); // inertia
      tiltTarget += (baseTilt - tiltTarget) * Math.min(dt * 0.6, 1);
    }
    tilt.rotation.x += (tiltTarget - tilt.rotation.x) * Math.min(dt * 6, 1);
    dotUniforms.uTime.value = time;
    for (const t of routeTimes) t.value = time;
    for (const { ring, mat, phase } of rings) {
      const p = reducedMotion ? 0.35 : (time * 0.55 + phase) % 1;
      ring.scale.setScalar(1 + p * 2.6);
      mat.opacity = (1 - p) * 0.9;
    }
    renderer.render(scene, camera);
    updateLabels();
    if (running) raf = requestAnimationFrame(frame);
  }

  function renderOnce() {
    last = performance.now();
    frame(last);
  }

  function start() {
    if (running) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function resize(w: number, h: number) {
    width = Math.max(1, w);
    height = Math.max(1, h);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Keep the whole globe in frame on narrow (portrait) boxes.
    camera.position.z = camera.aspect < 1 ? 4.2 / Math.max(camera.aspect, 0.55) : 4.2;
    camera.updateProjectionMatrix();
    dotUniforms.uSize.value = Math.max(2.2, Math.min(width, height) * 0.0072) * renderer.getPixelRatio();
    renderOnce();
  }

  function dispose() {
    stop();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    for (const d of disposables) d.dispose();
    renderer.dispose();
    labels?.replaceChildren();
  }

  return { start, stop, resize, dispose, renderOnce };
}
