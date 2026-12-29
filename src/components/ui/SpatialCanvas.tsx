import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LanguageContext";
import * as THREE from "three";
import { spatialGroups, spatialLinks, spatialNodes } from "../../data/spatial";

type XRSessionLike = {
  addEventListener: (type: string, listener: (event?: unknown) => void) => void;
  end: () => Promise<void>;
  requestReferenceSpace: (type: string) => Promise<unknown>;
  requestHitTestSource?: (options: { space: unknown }) => Promise<{ cancel: () => void }>;
};

type XRSystemLike = {
  isSessionSupported: (mode: string) => Promise<boolean>;
  requestSession: (mode: string, options?: Record<string, unknown>) => Promise<XRSessionLike>;
};

type XRFrameLike = {
  getHitTestResults: (source: unknown) => { getPose: (space: unknown) => { transform: { matrix: Float32Array } } | null }[];
};

type ArMode = "off" | "scanning" | "placed" | "camera";

type ViewKey = "orbit" | "core" | "top" | "low" | "wide";

/** Camera presets. The visitor cycles them with the view button. */
const VIEWS: { key: ViewKey; theta: number; phi: number; zoom: number; en: string; ar: string }[] = [
  { key: "orbit", theta: 0.75, phi: 1.16, zoom: 1, en: "Full sphere", ar: "الكرة الكاملة" },
  { key: "core", theta: 0.75, phi: 1.36, zoom: 0.6, en: "Core close-up", ar: "قريب من القلب" },
  { key: "top", theta: 0, phi: 0.56, zoom: 0.9, en: "Top view", ar: "منظور علوي" },
  { key: "low", theta: 2.2, phi: 1.95, zoom: 0.72, en: "Low angle", ar: "منظر منخفض" },
  { key: "wide", theta: 0.75, phi: 1.16, zoom: 1.22, en: "Wide view", ar: "منظر واسع" },
];

type FormKey = "sphere" | "star" | "galaxy" | "helix" | "grid";

/** Shape presets for the whole graph. The visitor reshapes it with the form buttons. */
const FORMS: { key: FormKey; en: string; ar: string }[] = [
  { key: "sphere", en: "Sphere", ar: "كرة" },
  { key: "star", en: "Star", ar: "نجمة" },
  { key: "galaxy", en: "Galaxy", ar: "مجرة" },
  { key: "helix", en: "Helix", ar: "حلزون" },
  { key: "grid", en: "Grid", ar: "شبكة" },
];

/** Node targets for each overall shape. */
function formPositions(key: FormKey, count: number): THREE.Vector3[] {
  const R = NODE_RADIUS;
  if (key === "sphere") return fibonacciSphere(count, R);
  const points: THREE.Vector3[] = [];
  if (key === "star") {
    for (let i = 0; i < count; i += 1) {
      if (i === count - 1) {
        points.push(new THREE.Vector3(0, 0, 0.9));
        continue;
      }
      const angle = Math.PI / 2 + i * (Math.PI / 5);
      const radius = i % 2 === 0 ? R * 1.08 : R * 0.45;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, i % 2 === 0 ? 0.35 : -0.35));
    }
    return points;
  }
  if (key === "galaxy") {
    for (let i = 0; i < count; i += 1) {
      const arm = i % 3;
      const step = Math.floor(i / 3);
      const t = (step + 0.55) / 3.9;
      const radius = 0.55 + t * 2.35;
      const angle = arm * ((Math.PI * 2) / 3) + t * 3.4;
      points.push(
        new THREE.Vector3(Math.cos(angle) * radius, (step % 2 === 0 ? 0.3 : -0.3) * (1 - t * 0.4), Math.sin(angle) * radius),
      );
    }
    return points;
  }
  if (key === "helix") {
    for (let i = 0; i < count; i += 1) {
      const t = count > 1 ? i / (count - 1) : 0.5;
      const angle = t * Math.PI * 3.2;
      points.push(new THREE.Vector3(Math.cos(angle) * 1.55, (t - 0.5) * 4.4, Math.sin(angle) * 1.55));
    }
    return points;
  }
  // grid: a tilted chip-like lattice
  for (let i = 0; i < count; i += 1) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    points.push(new THREE.Vector3((col - 1.5) * 1.5, (1 - row) * 1.5, (row - 1) * 0.55));
  }
  return points;
}

const MINT = 0x70b5f9;
const ACCENT = 0x0a66c2;
const NODE_RADIUS = 2.62;

const groupColors: Record<string, number> = {
  ai: MINT,
  backend: 0x4e9be8,
  automation: 0xa6d4ff,
};

/** Evenly spread points on a sphere so the graph never bunches up. */
function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }
  return points;
}

/** Soft round glow texture, used for the core halo and the node halos. */
function makeGlowTexture(inner: string, mid: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.35, mid);
    gradient.addColorStop(1, "rgba(10, 102, 194, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A crisp text label drawn to a canvas texture, used as a 3D sprite. */
function makeLabel(text: string) {
  const dpr = 2;
  const fontSize = 30;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const font = `600 ${fontSize}px Inter, "Space Grotesk", system-ui, sans-serif`;
  ctx.font = font;
  const textWidth = Math.ceil(ctx.measureText(text).width);
  const padX = 20;
  const width = textWidth + padX * 2;
  const height = fontSize + 24;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);
  ctx.font = font;

  const radius = height / 2;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(0.75, 0.75, width - 1.5, height - 1.5, radius);
  } else {
    ctx.rect(0.75, 0.75, width - 1.5, height - 1.5);
  }
  ctx.fillStyle = "rgba(9, 19, 31, 0.82)";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(112, 181, 249, 0.38)";
  ctx.stroke();

  ctx.fillStyle = "#EAF3FF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  // depthTest off keeps labels readable instead of sliced by the wireframe core.
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false });
  const sprite = new THREE.Sprite(material);
  sprite.renderOrder = 10;
  const unit = 0.0068;
  sprite.scale.set(width * unit, height * unit, 1);
  return { sprite, texture, material };
}

export default function SpatialCanvas({ lowPower = false }: { lowPower?: boolean }) {
  const { lang } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const enterVRRef = useRef<() => void>(() => {});
  const arToggleRef = useRef<() => void>(() => {});
  const resetViewRef = useRef<() => void>(() => {});
  const toggleAutoRotateRef = useRef<() => void>(() => {});
  const cycleViewRef = useRef<() => void>(() => {});
  const setFormRef = useRef<(key: FormKey) => void>(() => {});
  const [view, setView] = useState<ViewKey>("orbit");
  const [form, setForm] = useState<FormKey>("sphere");
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [vrSupported, setVrSupported] = useState(false);
  const [vrActive, setVrActive] = useState(false);
  const [arAvailable, setArAvailable] = useState(false);
  const [arMode, setArMode] = useState<ArMode>("off");
  const [arHint, setArHint] = useState<"denied" | "failed" | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [autoRotateState, setAutoRotateState] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    setArAvailable(Boolean(navigator.mediaDevices?.getUserMedia));
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const xr = (navigator as unknown as { xr?: XRSystemLike }).xr;
    if (!xr?.isSessionSupported) return;
    let alive = true;
    const probes: [string, (supported: boolean) => void][] = [
      ["immersive-vr", setVrSupported],
      // A WebXR AR device can also use the camera path, so one flag covers both.
      ["immersive-ar", (supported) => supported && setArAvailable(true)],
    ];
    probes.forEach(([mode, apply]) => {
      xr.isSessionSupported(mode)
        .then((supported) => {
          if (alive) apply(Boolean(supported));
        })
        .catch(() => {
          /* probing failed — keep the 3D experience and the camera fallback */
        });
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !lowPower,
        alpha: true,
        powerPreference: lowPower ? "default" : "high-performance",
      });
    } catch {
      setStatus("failed");
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab;";
    renderer.domElement.setAttribute("aria-hidden", "true");
    stage.appendChild(renderer.domElement);
    const canvas = renderer.domElement;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
    const world = new THREE.Group();
    const spin = new THREE.Group();
    world.add(spin);
    scene.add(world);

    // Lighting for depth (MeshStandard materials read these).
    scene.add(new THREE.AmbientLight(0x9ecbff, 0.45));
    const keyLight = new THREE.PointLight(0x0a66c2, 1.6, 60);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x70b5f9, 1.1, 40);
    rimLight.position.set(-6, -4, -6);
    scene.add(rimLight);

    const disposables: { dispose: () => void }[] = [];

    // Glow behind the core.
    const glowTexture = makeGlowTexture("rgba(112, 181, 249, 0.85)", "rgba(10, 102, 194, 0.35)");
    const glowMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glow = new THREE.Sprite(glowMaterial);
    glow.scale.set(4.6, 4.6, 1);
    spin.add(glow);
    disposables.push(glowTexture, glowMaterial);

    // Core + inner shell.
    const coreGeometry = new THREE.IcosahedronGeometry(1.02, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: MINT,
      emissive: MINT,
      emissiveIntensity: 0.45,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      metalness: 0.2,
      roughness: 0.4,
    });
    spin.add(new THREE.Mesh(coreGeometry, coreMaterial));
    disposables.push(coreGeometry, coreMaterial);

    const innerSegments = lowPower ? 14 : 24;
    const innerGeometry = new THREE.SphereGeometry(0.5, innerSegments, innerSegments);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: ACCENT,
      emissive: ACCENT,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.75,
      metalness: 0.3,
      roughness: 0.3,
    });
    spin.add(new THREE.Mesh(innerGeometry, innerMaterial));
    disposables.push(innerGeometry, innerMaterial);

    // Outer wireframe shell.
    const shellGeometry = new THREE.IcosahedronGeometry(NODE_RADIUS + 0.28, 1);
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: MINT,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
    });
    spin.add(new THREE.Mesh(shellGeometry, shellMaterial));
    disposables.push(shellGeometry, shellMaterial);

    // Thin gyroscope rings.
    const ringMaterial = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.22 });
    disposables.push(ringMaterial);
    const rings: THREE.Mesh[] = [];
    [
      { radius: 2.05, rotation: [Math.PI / 2, 0, 0] },
      { radius: 2.35, rotation: [Math.PI / 2.4, 0.5, 0.4] },
      { radius: 1.75, rotation: [0.4, 0, Math.PI / 2.6] },
    ].forEach(({ radius, rotation }) => {
      const geometry = new THREE.TorusGeometry(radius, 0.005, 3, lowPower ? 56 : 140);
      const ring = new THREE.Mesh(geometry, ringMaterial);
      ring.rotation.set(rotation[0], rotation[1], rotation[2]);
      spin.add(ring);
      rings.push(ring);
      disposables.push(geometry);
    });

    // Node positions + labels.
    const positions = formPositions("sphere", spatialNodes.length);
    const targets = positions.map((point) => point.clone());
    const nodeIndex = new Map(spatialNodes.map((node, index) => [node.id, index]));

    // Each family gets its own shape: diamond = AI, cube = backend, tetrahedron = automation.
    const nodeShapes: Record<string, { node: THREE.BufferGeometry; halo: THREE.BufferGeometry }> = {
      ai: { node: new THREE.OctahedronGeometry(0.11, 0), halo: new THREE.OctahedronGeometry(0.22, 0) },
      backend: { node: new THREE.BoxGeometry(0.17, 0.17, 0.17), halo: new THREE.BoxGeometry(0.3, 0.3, 0.3) },
      automation: { node: new THREE.TetrahedronGeometry(0.14, 0), halo: new THREE.TetrahedronGeometry(0.26, 0) },
    };
    Object.values(nodeShapes).forEach(({ node, halo }) => disposables.push(node, halo));
    const shapeFor = (group: string) => nodeShapes[group] ?? nodeShapes.ai;

    const labels: { id: string; index: number; sprite: THREE.Sprite; baseWidth: number; baseHeight: number; allowed: boolean }[] = [];
    // Narrow stages only carry the labels that explain the graph best.
    const coreLabels = new Set(["agents", "rag", "python", "n8n", "postgres", "telegram"]);

    const nodeMaterials = new Map<string, THREE.MeshStandardMaterial>();
    Object.entries(groupColors).forEach(([group, color]) => {
      const material = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.55,
        metalness: 0.25,
        roughness: 0.35,
      });
      nodeMaterials.set(group, material);
      disposables.push(material);
    });

    const nodeMeshes: { id: string; mesh: THREE.Mesh; halo: THREE.Mesh; glow: THREE.Sprite }[] = [];

    spatialNodes.forEach((node, index) => {
      const color = groupColors[node.group] ?? MINT;
      const shape = shapeFor(node.group);
      const mesh = new THREE.Mesh(shape.node, nodeMaterials.get(node.group) ?? nodeMaterials.get("ai")!);
      mesh.position.copy(positions[index]);
      spin.add(mesh);

      const haloMaterial = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.22 });
      const halo = new THREE.Mesh(shape.halo, haloMaterial);
      halo.position.copy(positions[index]);
      spin.add(halo);
      disposables.push(haloMaterial);

      // Per-node glow: gives the graph depth and a target for hover.
      const nodeGlowTexture = makeGlowTexture(
        "rgba(234, 243, 255, 0.95)",
        `rgba(${(color >> 16) & 255}, ${(color >> 8) & 255}, ${color & 255}, 0.45)`,
      );
      const nodeGlowMaterial = new THREE.SpriteMaterial({
        map: nodeGlowTexture,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const nodeGlow = new THREE.Sprite(nodeGlowMaterial);
      nodeGlow.position.copy(positions[index]);
      nodeGlow.scale.set(0.62, 0.62, 1);
      spin.add(nodeGlow);
      disposables.push(nodeGlowTexture, nodeGlowMaterial);

      nodeMeshes.push({ id: node.id, mesh, halo, glow: nodeGlow });

      const label = makeLabel(node.label);
      if (label) {
        label.sprite.position.copy(positions[index]).multiplyScalar(1.18);
        label.sprite.position.y += 0.2;
        spin.add(label.sprite);
        labels.push({
          id: node.id,
          index,
          sprite: label.sprite,
          baseWidth: label.sprite.scale.x,
          baseHeight: label.sprite.scale.y,
          allowed: true,
        });
        disposables.push(label.texture, label.material);
      }
    });

    // Edges: straight spokes from the core, curved links inside the graph.
    // Vertex colors fade every edge from its source color to its target color.
    const colorOf = (id: string) => {
      const node = spatialNodes.find((item) => item.id === id);
      return groupColors[node?.group ?? "ai"] ?? MINT;
    };
    const linkPairs = spatialLinks
      .map(([from, to]) => [nodeIndex.get(from), nodeIndex.get(to)] as const)
      .filter((pair): pair is readonly [number, number] => pair[0] !== undefined && pair[1] !== undefined);
    const segments = lowPower ? 8 : 14;
    const edgeColors: number[] = [];
    const pushColor = (hex: number) => {
      edgeColors.push(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
    };
    spatialNodes.forEach((node) => {
      pushColor(ACCENT);
      pushColor(colorOf(node.id));
    });
    spatialLinks.forEach(([from, to]) => {
      const a = nodeIndex.get(from);
      const b = nodeIndex.get(to);
      if (a === undefined || b === undefined) return;
      for (let i = 0; i < segments; i += 1) {
        pushColor(colorOf(from));
        pushColor(colorOf(to));
      }
    });
    const edgePositions = new Float32Array((spatialNodes.length * 2 + linkPairs.length * segments * 2) * 3);
    const edgePositionAttr = new THREE.BufferAttribute(edgePositions, 3);
    edgePositionAttr.setUsage(THREE.DynamicDrawUsage);
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute("position", edgePositionAttr);
    edgeGeometry.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 3));
    const edgeMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.44,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    edgeLines.frustumCulled = false;
    spin.add(edgeLines);
    disposables.push(edgeGeometry, edgeMaterial);

    const edgeCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());
    const edgeMid = new THREE.Vector3();
    const edgeBow = new THREE.Vector3();
    const edgePoint = new THREE.Vector3();
    // Rebuild the edge vertices from the current node positions (when the form changes).
    const updateEdges = () => {
      let offset = 0;
      const write = (x: number, y: number, z: number) => {
        edgePositions[offset] = x;
        edgePositions[offset + 1] = y;
        edgePositions[offset + 2] = z;
        offset += 3;
      };
      positions.forEach((position) => {
        write(0, 0, 0);
        write(position.x, position.y, position.z);
      });
      linkPairs.forEach(([a, b]) => {
        const start = positions[a];
        const end = positions[b];
        edgeMid.copy(start).add(end).multiplyScalar(0.5);
        edgeBow.copy(edgeMid);
        if (edgeBow.lengthSq() < 1e-6) edgeBow.set(0, 1, 0);
        edgeBow.normalize().multiplyScalar(start.distanceTo(end) * 0.18 + 0.35);
        edgeMid.add(edgeBow);
        edgeCurve.v0.copy(start);
        edgeCurve.v1.copy(edgeMid);
        edgeCurve.v2.copy(end);
        let prevX = start.x;
        let prevY = start.y;
        let prevZ = start.z;
        for (let i = 1; i <= segments; i += 1) {
          edgeCurve.getPoint(i / segments, edgePoint);
          write(prevX, prevY, prevZ);
          write(edgePoint.x, edgePoint.y, edgePoint.z);
          prevX = edgePoint.x;
          prevY = edgePoint.y;
          prevZ = edgePoint.z;
        }
      });
      edgePositionAttr.needsUpdate = true;
    };
    updateEdges();

    // Ambient dust.
    const dustCount = lowPower ? 220 : window.innerWidth < 520 ? 380 : 620;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const radius = 3.4 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.cos(phi);
      dustPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0x9ecbff,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    spin.add(dust);
    disposables.push(dustGeometry, dustMaterial);

    // Floating wireframe shapes around the graph, for variety.
    const decorGroup = new THREE.Group();
    world.add(decorGroup);
    const decorColors = [MINT, 0x4e9be8, 0xa6d4ff, ACCENT, MINT];
    const decorSpecs: { geometry: THREE.BufferGeometry; radius: number; theta: number; phi: number; speed: number; phase: number; opacity: number }[] = [
      { geometry: new THREE.DodecahedronGeometry(0.34, 0), radius: 4.15, theta: 0.4, phi: 1.0, speed: 0.14, phase: 0, opacity: 0.2 },
      { geometry: new THREE.IcosahedronGeometry(0.3, 0), radius: 4.5, theta: 2.1, phi: 1.7, speed: -0.12, phase: 1.3, opacity: 0.18 },
      { geometry: new THREE.TorusKnotGeometry(0.2, 0.055, lowPower ? 32 : 48, lowPower ? 4 : 6, 2, 3), radius: 4.3, theta: 3.6, phi: 1.15, speed: 0.16, phase: 2.6, opacity: 0.22 },
      { geometry: new THREE.ConeGeometry(0.2, 0.42, 6, 1), radius: 4.75, theta: 4.9, phi: 1.5, speed: 0.18, phase: 3.9, opacity: 0.18 },
      { geometry: new THREE.TorusGeometry(0.26, 0.07, 6, lowPower ? 16 : 22), radius: 4.45, theta: 5.8, phi: 0.85, speed: -0.15, phase: 5.0, opacity: 0.2 },
    ];
    const decorItems: { mesh: THREE.Mesh; baseY: number; phase: number; speed: number }[] = [];
    decorSpecs.slice(0, lowPower ? 3 : decorSpecs.length).forEach((spec, index) => {
      const material = new THREE.MeshBasicMaterial({
        color: decorColors[index % decorColors.length],
        wireframe: true,
        transparent: true,
        opacity: spec.opacity,
      });
      const mesh = new THREE.Mesh(spec.geometry, material);
      const sinPhi = Math.sin(spec.phi);
      mesh.position.set(
        spec.radius * sinPhi * Math.sin(spec.theta),
        spec.radius * Math.cos(spec.phi),
        spec.radius * sinPhi * Math.cos(spec.theta),
      );
      mesh.rotation.set(spec.theta, spec.phi, 0);
      decorGroup.add(mesh);
      decorItems.push({ mesh, baseY: mesh.position.y, phase: spec.phase, speed: spec.speed });
      disposables.push(spec.geometry, material);
    });

    // Orbit state.
    let currentView = 0;
    let baseRadius = 8.2;
    const orbit = { theta: VIEWS[0].theta, phi: VIEWS[0].phi };
    const target = { theta: VIEWS[0].theta, phi: VIEWS[0].phi };
    let orbitRadius = 8.2;
    let targetRadius = 8.2;
    let dragging = false;
    let autoRotate = !reduceMotion;

    const radiusFor = (viewIndex: number) =>
      Math.min(16, Math.max(4.2, baseRadius * VIEWS[viewIndex].zoom));

    const applyView = (viewIndex: number, instant = false) => {
      currentView = (viewIndex + VIEWS.length) % VIEWS.length;
      const preset = VIEWS[currentView];
      target.theta = preset.theta;
      target.phi = preset.phi;
      targetRadius = radiusFor(currentView);
      if (instant) {
        orbit.theta = preset.theta;
        orbit.phi = preset.phi;
        orbitRadius = targetRadius;
      }
      setView(preset.key);
    };
    cycleViewRef.current = () => applyView(currentView + 1);
    setFormRef.current = (key: FormKey) => {
      const next = formPositions(key, spatialNodes.length);
      targets.forEach((target, index) => target.copy(next[index]));
      setForm(key);
    };

    toggleAutoRotateRef.current = () => {
      autoRotate = !autoRotate;
      if (!autoRotate) {
        // Stop the camera right where it is instead of coasting.
        target.theta = orbit.theta;
        target.phi = orbit.phi;
      }
      setAutoRotateState(autoRotate);
    };
    resetViewRef.current = () => {
      const preset = VIEWS[currentView];
      target.theta = preset.theta;
      target.phi = preset.phi;
      orbit.theta = preset.theta;
      orbit.phi = preset.phi;
      orbitRadius = targetRadius = radiusFor(currentView);
      spin.rotation.set(0, 0, 0);
    };
    let lastX = 0;
    let lastY = 0;
    let visible = true;

    // Hover state for the nodes (raycasting).
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let pointerInside = false;
    let hoveredId: string | null = null;

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.style.cursor = "grabbing";
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        /* capture is best-effort */
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInside = true;
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      target.theta -= dx * 0.0062;
      target.phi = Math.min(2.12, Math.max(0.5, target.phi - dy * 0.0052));
    };

    const onPointerLeave = () => {
      pointerInside = false;
    };

    const endDrag = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = "grab";
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        /* already released */
      }
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      targetRadius = Math.min(16, Math.max(4.2, targetRadius + event.deltaY * 0.008));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const resize = () => {
      const width = stage.clientWidth || 1;
      const height = stage.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Widen the field of view on narrow screens so the whole graph fits.
      camera.fov = width < 520 ? 62 : 48;
      camera.updateProjectionMatrix();

      // Pull the camera back just enough that the graph and its labels never
      // touch the edges, whatever the stage shape is.
      const contentRadius = NODE_RADIUS + (width < 520 ? 1.9 : 1.05);
      const halfFov = THREE.MathUtils.degToRad(camera.fov) / 2;
      const verticalDistance = contentRadius / Math.tan(halfFov);
      const horizontalDistance = contentRadius / (Math.tan(halfFov) * camera.aspect);
      baseRadius = Math.min(14, Math.max(6.4, Math.max(verticalDistance, horizontalDistance) * 1.03));
      targetRadius = radiusFor(currentView);

      // Labels stay legible without crowding a small stage.
      const compact = width < 520;
      const labelScale = compact ? 0.9 : 1;
      labels.forEach((label) => {
        label.allowed = !compact || coreLabels.has(label.id);
        label.sprite.visible = label.allowed;
        label.sprite.scale.set(label.baseWidth * labelScale, label.baseHeight * labelScale, 1);
      });
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
        });
      },
      { rootMargin: "160px 0px", threshold: 0 },
    );
    intersectionObserver.observe(stage);

    const clock = new THREE.Clock();
    const labelPos = new THREE.Vector3();
    let firstFrame = true;
    let intro = reduceMotion ? 1 : 0;

    // ── AR: one toggle, two paths (WebXR, then the phone camera) ────────────
    let cameraOn = false;
    let cameraStream: MediaStream | null = null;
    let videoEl: HTMLVideoElement | null = null;
    let tiltX = 0;
    let tiltZ = 0;
    let tiltTargetX = 0;
    let tiltTargetZ = 0;
    let arBusy = false;

    const onOrient = (event: DeviceOrientationEvent) => {
      if (!cameraOn) return;
      const beta = (event.beta ?? 0) - 55;
      const gamma = event.gamma ?? 0;
      tiltTargetX = THREE.MathUtils.clamp(beta * 0.0045, -0.45, 0.45);
      tiltTargetZ = THREE.MathUtils.clamp(-gamma * 0.004, -0.35, 0.35);
    };

    const closeCameraAR = () => {
      window.removeEventListener("deviceorientation", onOrient);
      cameraStream?.getTracks().forEach((track) => track.stop());
      cameraStream = null;
      if (videoEl) {
        videoEl.pause();
        videoEl.srcObject = null;
        videoEl.remove();
        videoEl = null;
      }
      cameraOn = false;
      tiltX = 0;
      tiltZ = 0;
      tiltTargetX = 0;
      tiltTargetZ = 0;
      world.rotation.set(0, 0, 0);
      setArMode("off");
    };

    const openCameraAR = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setArHint("failed");
        return false;
      }
      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      } catch {
        setArHint("denied");
        return false;
      }

      videoEl = document.createElement("video");
      videoEl.autoplay = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.setAttribute("aria-hidden", "true");
      videoEl.srcObject = cameraStream;
      // Calm the live feed down so the graph and its labels stay readable.
      videoEl.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#060E18;filter:brightness(0.72) saturate(0.85);";
      stage.insertBefore(videoEl, stage.firstChild);
      await videoEl.play().catch(() => {
        /* autoplay may need one more frame; the dark backdrop stays */
      });

      // iOS asks for motion access inside a user gesture.
      const orientationCtor = window.DeviceOrientationEvent as unknown as
        | { requestPermission?: () => Promise<string> }
        | undefined;
      await orientationCtor?.requestPermission?.().catch(() => {});
      window.addEventListener("deviceorientation", onOrient);

      cameraOn = true;
      setArHint(null);
      setArMode("camera");
      return true;
    };

    let arSession: XRSessionLike | null = null;
    let hitTestSource: { cancel: () => void } | null = null;
    let referenceSpace: unknown = null;
    let reticle: THREE.Mesh | null = null;

    const closeWebXRAR = () => {
      arSession = null;
      hitTestSource = null;
      referenceSpace = null;
      if (reticle) {
        reticle.removeFromParent();
        reticle.geometry.dispose();
        (reticle.material as THREE.Material).dispose();
        reticle = null;
      }
      world.visible = true;
      world.position.set(0, 0, 0);
      world.scale.setScalar(1);
      world.quaternion.identity();
      spin.rotation.set(0, 0, 0);
      setArMode("off");
    };

    const openWebXRAR = async (xr: XRSystemLike) => {
      if (renderer.xr.isPresenting) return false;
      let session: XRSessionLike;
      try {
        session = await xr.requestSession("immersive-ar", { requiredFeatures: ["hit-test"] });
        await renderer.xr.setSession(session as unknown as Parameters<typeof renderer.xr.setSession>[0]);
      } catch {
        setArHint("failed");
        return false;
      }

      arSession = session;
      world.visible = false;
      spin.rotation.set(0, 0, 0);

      const reticleMaterial = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.85 });
      reticle = new THREE.Mesh(new THREE.RingGeometry(0.085, 0.125, 44).rotateX(-Math.PI / 2), reticleMaterial);
      reticle.matrixAutoUpdate = false;
      reticle.visible = false;
      scene.add(reticle);

      try {
        referenceSpace = await session.requestReferenceSpace("local");
        const viewerSpace = await session.requestReferenceSpace("viewer");
        hitTestSource = (await session.requestHitTestSource?.({ space: viewerSpace })) ?? null;
      } catch {
        hitTestSource = null;
      }

      setArHint(null);
      setArMode("scanning");

      session.addEventListener("select", () => {
        if (!reticle?.visible) return;
        world.visible = true;
        world.position.setFromMatrixPosition(reticle.matrix);
        world.quaternion.setFromRotationMatrix(reticle.matrix);
        // The graph is ~6 units wide; 0.09 puts it in the room at hand size.
        world.scale.setScalar(0.09);
        setArMode("placed");
      });
      session.addEventListener("end", closeWebXRAR);

      return true;
    };

    const openAR = async () => {
      if (arBusy) return;
      arBusy = true;
      setArHint(null);
      try {
        const xr = (navigator as unknown as { xr?: XRSystemLike }).xr;
        const xrReady = xr?.isSessionSupported
          ? await xr.isSessionSupported("immersive-ar").catch(() => false)
          : false;
        if (xrReady && xr && (await openWebXRAR(xr))) return;
        await openCameraAR();
      } finally {
        arBusy = false;
      }
    };

    const closeAR = () => {
      if (arSession) {
        void arSession.end().catch(() => {});
        return;
      }
      closeCameraAR();
    };

    arToggleRef.current = () => {
      if (arSession || cameraOn) closeAR();
      else void openAR();
    };

    renderer.setAnimationLoop((_time, frame) => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const presenting = renderer.xr.isPresenting;
      if (!visible && !presenting) return;

      // Entry animation: the graph grows into place.
      if (intro < 1) {
        intro = Math.min(1, intro + delta * 1.35);
        spin.scale.setScalar(0.62 + 0.38 * (1 - Math.pow(1 - intro, 3)));
      }

      if (!presenting) {
        if (!dragging && autoRotate) target.theta += delta * 0.16;
        orbit.theta += (target.theta - orbit.theta) * Math.min(1, delta * 6);
        orbit.phi += (target.phi - orbit.phi) * Math.min(1, delta * 6);
        orbitRadius += (targetRadius - orbitRadius) * Math.min(1, delta * 4);
        const sinPhi = Math.sin(orbit.phi);
        camera.position.set(
          orbitRadius * sinPhi * Math.sin(orbit.theta),
          orbitRadius * Math.cos(orbit.phi),
          orbitRadius * sinPhi * Math.cos(orbit.theta),
        );
        camera.lookAt(0, 0.06, 0);
      }

      // Camera AR: tilt the scene with the phone for parallax.
      if (cameraOn) {
        tiltX += (tiltTargetX - tiltX) * Math.min(1, delta * 4);
        tiltZ += (tiltTargetZ - tiltZ) * Math.min(1, delta * 4);
        world.rotation.x = tiltX;
        world.rotation.z = tiltZ;
      }

      // Hover highlight (raycast against the node meshes).
      if (pointerInside && !presenting && !dragging) {
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(nodeMeshes.map((node) => node.mesh), false)[0];
        const id = hit ? nodeMeshes.find((node) => node.mesh === hit.object)?.id ?? null : null;
        if (id !== hoveredId) {
          hoveredId = id;
          setHovered(id ? spatialNodes.find((node) => node.id === id)?.label ?? null : null);
        }
      } else if (hoveredId !== null) {
        hoveredId = null;
        setHovered(null);
      }

      // Reshape: nodes glide to the selected form and the links follow them.
      let moved = false;
      positions.forEach((position, index) => {
        const goal = targets[index];
        if (position.distanceToSquared(goal) > 1e-7) {
          position.lerp(goal, Math.min(1, delta * 3.4));
          moved = true;
        }
        const node = nodeMeshes[index];
        node.mesh.position.copy(position);
        node.halo.position.copy(position);
        node.glow.position.copy(position);
      });
      if (moved) {
        labels.forEach((label) => {
          label.sprite.position.copy(positions[label.index]).multiplyScalar(1.18);
          label.sprite.position.y += 0.2;
        });
        updateEdges();
      }

      const scale = new THREE.Vector3();
      const now = performance.now() * 0.001;
      nodeMeshes.forEach((node, index) => {
        const active = node.id === hoveredId;
        // A quiet breathing pulse keeps the graph alive when nothing is hovered.
        const pulse = reduceMotion ? 0 : Math.sin(now * 1.5 + index * 0.9) * 0.09;
        const goal = active ? 1.85 : 1 + pulse;
        scale.set(goal, goal, goal);
        node.mesh.scale.lerp(scale, Math.min(1, delta * 9));
        node.halo.scale.lerp(scale, Math.min(1, delta * 7));
        const haloMaterial = node.halo.material as THREE.MeshBasicMaterial;
        haloMaterial.opacity += ((active ? 0.6 : 0.22) - haloMaterial.opacity) * Math.min(1, delta * 8);
        const haloGlow = node.glow.material as THREE.SpriteMaterial;
        haloGlow.opacity += ((active ? 0.85 : 0.42 + pulse * 0.6) - haloGlow.opacity) * Math.min(1, delta * 8);
        node.glow.scale.setScalar(active ? 1.05 : 0.62 + pulse * 0.5);
        if (!reduceMotion) {
          // Slow self-spin shows off each family's shape.
          node.mesh.rotation.y += delta * 0.35;
          node.mesh.rotation.x += delta * 0.18;
          node.halo.rotation.y -= delta * 0.5;
          node.halo.rotation.x += delta * 0.25;
        }
      });

      if (!reduceMotion && decorItems.length > 0) {
        const time = performance.now() * 0.001;
        decorItems.forEach((item) => {
          item.mesh.rotation.x += delta * item.speed;
          item.mesh.rotation.y += delta * item.speed * 0.7;
          item.mesh.position.y = item.baseY + Math.sin(time * 0.5 + item.phase) * 0.18;
        });
      }

      if (autoRotate) {
        spin.rotation.y += delta * 0.075;
        spin.rotation.x = Math.sin(performance.now() * 0.00008) * 0.1;
        glow.material.opacity = 0.75 + Math.sin(performance.now() * 0.0011) * 0.2;
        dust.rotation.y -= delta * 0.02;
        rings.forEach((ring, index) => {
          ring.rotation.z += delta * (0.06 + index * 0.02);
        });
      }

      // WebXR AR: move the placement ring to the surface under the phone.
      if (presenting && hitTestSource && reticle && frame) {
        const hits = (frame as unknown as XRFrameLike).getHitTestResults(hitTestSource);
        const pose = hits[0]?.getPose(referenceSpace) ?? null;
        reticle.visible = Boolean(pose);
        if (pose) reticle.matrix.fromArray(pose.transform.matrix);
      }

      // Hide any label that would be cut by the stage edge (zoomed-in views).
      labels.forEach((label) => {
        label.sprite.getWorldPosition(labelPos).project(camera);
        const inBounds = Math.abs(labelPos.x) < 0.93 && Math.abs(labelPos.y) < 0.88 && labelPos.z < 1;
        label.sprite.visible = label.allowed && inBounds;
      });

      renderer.render(scene, camera);

      if (firstFrame) {
        firstFrame = false;
        setStatus("ready");
      }
    });

    // WebXR VR: step inside the graph.
    let vrSession: XRSessionLike | null = null;

    const enterVR = async () => {
      const xr = (navigator as unknown as { xr?: XRSystemLike }).xr;
      if (!xr || renderer.xr.isPresenting) return;
      try {
        vrSession = await xr.requestSession("immersive-vr", {
          optionalFeatures: ["local-floor", "bounded-floor", "hand-tracking"],
        });
        await renderer.xr.setSession(vrSession as unknown as Parameters<typeof renderer.xr.setSession>[0]);
        world.position.set(0, 1.55, -1.9);
        world.scale.setScalar(0.44);
        spin.rotation.set(0, 0, 0);

        // Floor + sky for immersion.
        const floor = new THREE.GridHelper(8, 16, 0x70b5f9, 0x1a3a5c);
        floor.position.y = -1.6;
        world.add(floor);
        const floorMaterials = (Array.isArray(floor.material) ? floor.material : [floor.material]).map((material) => {
          material.transparent = true;
          material.opacity = 0.5;
          return material;
        });
        scene.background = new THREE.Color(0x060e18);

        // Controller ray for pointing.
        const controller = renderer.xr.getController(0);
        const rayGeometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0, -4),
        ]);
        const rayMaterial = new THREE.LineBasicMaterial({ color: MINT, transparent: true, opacity: 0.7 });
        controller.add(new THREE.Line(rayGeometry, rayMaterial));
        scene.add(controller);

        setVrActive(true);
        vrSession.addEventListener("end", () => {
          vrSession = null;
          world.position.set(0, 0, 0);
          world.scale.setScalar(1);
          world.remove(floor);
          scene.remove(controller);
          rayGeometry.dispose();
          rayMaterial.dispose();
          floor.geometry.dispose();
          floorMaterials.forEach((material) => material.dispose());
          scene.background = null;
          setVrActive(false);
        });
      } catch {
        vrSession = null;
        setVrActive(false);
      }
    };

    enterVRRef.current = () => {
      void enterVR();
    };

    return () => {
      enterVRRef.current = () => {};
      arToggleRef.current = () => {};
      resetViewRef.current = () => {};
      toggleAutoRotateRef.current = () => {};
      cycleViewRef.current = () => {};
      setFormRef.current = () => {};
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointercancel", endDrag);
      canvas.removeEventListener("wheel", onWheel);
      // Camera, stream, orientation listener, AR and VR sessions all close here.
      closeCameraAR();
      if (arSession) void arSession.end().catch(() => {});
      if (vrSession) void vrSession.end().catch(() => {});
      hitTestSource?.cancel();
      if (reticle) {
        reticle.removeFromParent();
        reticle.geometry.dispose();
        (reticle.material as THREE.Material).dispose();
        reticle = null;
      }
      world.remove(decorGroup);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (canvas.parentNode === stage) stage.removeChild(canvas);
    };
  }, []);

  const toggleFullscreen = () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else if (stage.requestFullscreen) {
      void stage.requestFullscreen().catch(() => {});
    }
  };

  const badge = arMode === "camera"
    ? lang === "ar" ? "واقع معزز · كاميرا" : "AR · live camera"
    : arMode === "scanning" || arMode === "placed"
      ? lang === "ar" ? "واقع معزز · WebXR" : "AR · WebXR"
      : "Live 3D · WebGL";

  return (
    <div ref={stageRef} className="spatial-stage absolute inset-0 overflow-hidden rounded-[inherit]">
      <div className="pointer-events-none absolute inset-0 z-10 p-3 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span className="pointer-events-auto inline-flex max-w-[56%] items-center gap-1.5 truncate rounded-md border border-mint/25 bg-[#0B1624]/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-mint backdrop-blur sm:max-w-none sm:text-[10px]">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${arMode === "off" ? "bg-mint" : "bg-emerald-400"}`} aria-hidden />
            {badge}
          </span>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {arAvailable && arMode === "off" ? (
              <button
                type="button"
                onClick={() => arToggleRef.current()}
                className="inline-flex items-center gap-1.5 rounded-md border border-mint/50 bg-mint/15 px-2.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur transition-colors duration-200 hover:border-mint/70 hover:bg-mint/25"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" strokeLinecap="round" />
                  <path d="M12 8.6l3 1.8v3.2l-3 1.8-3-1.8v-3.2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                AR
              </button>
            ) : null}

            {vrSupported ? (
              <button
                type="button"
                onClick={() => enterVRRef.current()}
                className="inline-flex items-center gap-1.5 rounded-md border border-accent/50 bg-accent/20 px-2.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur transition-colors duration-200 hover:border-mint/60 hover:bg-accent/30"
              >
                <span aria-hidden>🥽</span>
                {vrActive ? (lang === "ar" ? "داخل VR" : "In VR") : (lang === "ar" ? "دخول VR" : "Enter VR")}
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => cycleViewRef.current()}
              aria-label={lang === "ar" ? "تغيير المنظور" : "Change perspective"}
              title={lang === "ar" ? "تغيير المنظور" : "Change perspective"}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/10 bg-[#0B1624]/80 px-2 text-muted backdrop-blur transition-colors duration-200 hover:border-accent/50 hover:text-mint"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
                <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinejoin="round" />
              </svg>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] sm:inline">
                {VIEWS.find((item) => item.key === view)?.[lang === "ar" ? "ar" : "en"]}
              </span>
            </button>

            {canFullscreen ? (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit full screen" : "View the 3D scene full screen"}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#0B1624]/80 text-muted backdrop-blur transition-colors duration-200 hover:border-accent/50 hover:text-mint"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  {isFullscreen ? (
                    <path d="M9 3v6H3M15 21v-6h6M21 9h-6V3M3 15h6v6" strokeLinecap="round" />
                  ) : (
                    <path d="M3 9V3h6M21 15v6h-6M15 3h6v6M9 21H3v-6" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => toggleAutoRotateRef.current()}
              aria-label={autoRotateState ? "Pause auto-rotation" : "Resume auto-rotation"}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#0B1624]/80 text-muted backdrop-blur transition-colors duration-200 hover:border-accent/50 hover:text-mint"
            >
              <span aria-hidden className="text-[12px] leading-none">{autoRotateState ? "⏸" : "▶"}</span>
            </button>

            <button
              type="button"
              onClick={() => resetViewRef.current()}
              aria-label="Reset view"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#0B1624]/80 text-muted backdrop-blur transition-colors duration-200 hover:border-accent/50 hover:text-mint"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 12a9 9 0 1 0 3-6.7" strokeLinecap="round" />
                <path d="M3 4v5h5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
          {arMode === "off" ? (
            <div className="pointer-events-auto mb-2 flex flex-wrap items-center gap-1">
              <span className="me-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60 sm:text-[10px]">
                {lang === "ar" ? "شكل الرسم" : "Shape"}
              </span>
              {FORMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFormRef.current(item.key)}
                  aria-pressed={form === item.key}
                  className={`rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] backdrop-blur transition-colors duration-200 sm:text-[10px] ${
                    form === item.key
                      ? "border-mint/60 bg-mint/20 text-ink"
                      : "border-white/10 bg-[#0B1624]/80 text-muted hover:border-accent/50 hover:text-mint"
                  }`}
                >
                  {item[lang === "ar" ? "ar" : "en"]}
                </button>
              ))}
            </div>
          ) : null}
          {arMode === "camera" ? (
            <div className="pointer-events-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="rounded-md bg-[#0B1624]/90 px-2.5 py-1.5 text-[12px] leading-snug text-ink/90 backdrop-blur sm:max-w-[70%] sm:text-[12.5px]">
                {lang === "ar" ? "حرّك الهاتف — المشهد يتبع الميل. اسحب للدوران." : "Move the phone — the scene tilts with you. Drag to spin."}
              </p>
              <button
                type="button"
                onClick={() => arToggleRef.current()}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-[#0B1624]/90 px-3 py-2 text-[12.5px] font-medium text-ink backdrop-blur transition-colors duration-200 hover:border-mint/60 hover:text-mint"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
                {lang === "ar" ? "إغلاق AR" : "Exit AR"}
              </button>
            </div>
          ) : (
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                {arMode === "scanning" || arMode === "placed" ? (
                  <p className="rounded-md bg-[#0B1624]/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mint backdrop-blur sm:text-[11px]">
                    {arMode === "scanning"
                      ? lang === "ar" ? "وجّه الكاميرا لسطح، ثم اضغط" : "Aim at a flat surface, then tap"
                      : lang === "ar" ? "المشهد في غرفتك" : "The graph is in your room"}
                  </p>
                ) : hovered ? (
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-mint sm:text-[11px]">
                    {lang === "ar" ? "عقدة" : "Node"} · {hovered}
                  </p>
                ) : (
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60 sm:text-[10px]">
                    {lang === "ar" ? "اسحب للدوران · مرّر للتقريب" : "Drag to orbit · scroll to zoom"}
                  </p>
                )}
              </div>
              {status === "loading" ? (
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-mint/70 sm:text-[10px]">{lang === "ar" ? "جارٍ تحميل المشهد…" : "Loading scene…"}</p>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {arHint ? (
        <div className="absolute inset-x-3 bottom-16 z-20 rounded-lg border border-amber-400/30 bg-[#0B1624]/95 p-2.5 text-[11px] leading-relaxed text-amber-100/90 backdrop-blur sm:inset-x-auto sm:right-4 sm:bottom-14 sm:max-w-[230px]">
          {arHint === "denied"
            ? lang === "ar" ? "المتصفح منع الكاميرا. اسمح بالوصول للكاميرا ثم جرّب AR مرة أخرى." : "The browser blocked the camera. Allow camera access, then try AR again."
            : lang === "ar" ? "AR لا يعمل في هذا الجهاز أو المتصفح. جرّب Chrome على Android." : "AR is not available in this browser or device. Try Chrome on Android."}
          <button type="button" onClick={() => setArHint(null)} className="ms-2 underline decoration-dotted">
            {lang === "ar" ? "إخفاء" : "Dismiss"}
          </button>
        </div>
      ) : null}

      {status === "failed" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_45%,rgba(10,102,194,0.28),transparent_65%)] px-6 text-center">
          <div className="relative h-24 w-24 rounded-full border border-mint/30">
            <div className="absolute inset-4 rounded-full border border-accent/40" />
            <div className="absolute inset-8 rounded-full bg-accent/40 blur-md" />
          </div>
          <p className="max-w-xs text-sm text-muted">3D needs WebGL. The stack map is listed below in text form.</p>
        </div>
      ) : null}

      <span className="sr-only">
        A three-dimensional map of the stack: {spatialNodes.map((node) => node.label).join(", ")} — grouped as{" "}
        {Object.values(spatialGroups)
          .map((group) => group.label)
          .join(", ")}
        . You can place it in your room with the AR button.
      </span>
    </div>
  );
}
