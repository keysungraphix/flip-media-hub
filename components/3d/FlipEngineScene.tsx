"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { createPanelTexture, createPostTexture, createResultTexture, panelDefinitions } from "./textures";

/* ───────────────────────── helpers ───────────────────────── */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bump = (v: number, a: number, b: number) => Math.sin(Math.PI * range(v, a, b));

const LIME = new THREE.Color("#DBF95D");

/** Deterministic PRNG so particle layout is stable (and render stays pure). */
function seededRandom(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

type PointerRef = RefObject<{ x: number; y: number }>;

interface Shared {
  progress: MotionValue<number>;
  pointer: PointerRef;
  /** Smoothed scroll progress, written by <Rig>, read by children. */
  state: { p: number; glow: number; separation: number };
}

function roundedRectPoints(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape.getPoints(6).map((p) => new THREE.Vector3(p.x, p.y, 0));
}

/* ───────────────────────── engine layers ───────────────────────── */

const PANEL_W = 2.3;
const PANEL_H = 3.0;

function Layers({ shared }: { shared: Shared }) {
  const refs = useRef<Array<THREE.Group | null>>([]);
  const textures = useMemo(() => panelDefinitions.map((d) => createPanelTexture(d.kind, d.title)), []);
  const outline = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(roundedRectPoints(PANEL_W, PANEL_H, 0.12)),
    [],
  );
  const lineMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.32, toneMapped: false }),
    [],
  );

  useEffect(
    () => () => {
      textures.forEach((t) => t.dispose());
      outline.dispose();
      lineMaterial.dispose();
    },
    [textures, outline, lineMaterial],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const { separation, glow } = shared.state;
    const spacing = 0.42 + separation;
    refs.current.forEach((group, i) => {
      if (!group) return;
      const k = i - 2;
      group.position.set(k * 0.14, -k * 0.1 + Math.sin(t * 0.55 + i * 0.9) * 0.035, k * spacing);
      group.rotation.z = k * 0.015;
    });
    lineMaterial.opacity = 0.28 + glow * 0.5;
  });

  return (
    <>
      {panelDefinitions.map((def, i) => (
        <group key={def.title} ref={(el) => void (refs.current[i] = el)}>
          <RoundedBox args={[PANEL_W, PANEL_H, 0.05]} radius={0.12} smoothness={3}>
            <meshPhysicalMaterial
              color="#0b3a3f"
              metalness={0.82}
              roughness={0.3}
              clearcoat={0.6}
              clearcoatRoughness={0.25}
              transparent
              opacity={0.92}
            />
          </RoundedBox>
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[PANEL_W * 0.98, PANEL_H * 0.98]} />
            <meshBasicMaterial map={textures[i]} transparent opacity={0.8} toneMapped={false} depthWrite={false} />
          </mesh>
          <lineLoop geometry={outline} material={lineMaterial} position={[0, 0, 0.03]} />
        </group>
      ))}
    </>
  );
}

/* ───────────────────────── luminous pathways ───────────────────────── */

const pathwayVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const pathwayFragment = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform float uGlow;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float head = fract(uTime * 0.16 + uOffset);
    float d = vUv.x - head;
    float trail = d < 0.0 && d > -0.22 ? pow(1.0 + d / 0.22, 3.0) : 0.0;
    float spark = smoothstep(0.012, 0.0, abs(d));
    float edge = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
    float alpha = (0.07 + 0.22 * uGlow + trail * 0.75 + spark) * edge;
    gl_FragColor = vec4(uColor * (0.8 + trail * 0.6 + spark * 1.2), alpha);
  }
`;

const curveDefs: Array<{ points: Array<[number, number, number]>; offset: number }> = [
  { points: [[-4.6, 2.2, 1.6], [-2.1, 1.0, 0.9], [0, 0.2, 0.1], [1.7, -0.6, -0.6], [4.2, -1.9, -1.2]], offset: 0 },
  { points: [[-4.4, -1.0, 2.0], [-1.9, -0.35, 1.0], [0.1, -0.1, 0.25], [2.1, 0.6, -0.4], [4.4, 1.5, -1.0]], offset: 0.37 },
  { points: [[-3.8, 0.7, -1.6], [-1.3, 0.4, -0.6], [0.4, 0.0, 0.15], [2.3, -0.2, 0.9], [4.6, 0.3, 1.8]], offset: 0.71 },
];

function Pathways({ shared, lightCurve }: { shared: Shared; lightCurve: THREE.CatmullRomCurve3 }) {
  const items = useMemo(
    () =>
      curveDefs.map(({ points, offset }) => {
        const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
        const geometry = new THREE.TubeGeometry(curve, 140, 0.012, 6, false);
        const material = new THREE.ShaderMaterial({
          vertexShader: pathwayVertex,
          fragmentShader: pathwayFragment,
          uniforms: {
            uTime: { value: 0 },
            uOffset: { value: offset },
            uGlow: { value: 0 },
            uColor: { value: LIME.clone() },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          toneMapped: false,
        });
        return { geometry, material };
      }),
    [],
  );
  const light = useRef<THREE.PointLight>(null);

  useEffect(
    () => () =>
      items.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      }),
    [items],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (const { material } of items) {
      material.uniforms.uTime.value = t;
      material.uniforms.uGlow.value = shared.state.glow;
    }
    if (light.current) {
      const head = (t * 0.16) % 1;
      light.current.position.copy(lightCurve.getPointAt(head));
      light.current.intensity = 5 + shared.state.glow * 18;
    }
  });

  return (
    <>
      {items.map(({ geometry, material }, i) => (
        <mesh key={i} geometry={geometry} material={material} />
      ))}
      <pointLight ref={light} color={LIME} distance={4.5} decay={1.6} />
    </>
  );
}

/* ───────────────────────── the scroll → sale card ───────────────────────── */

const CARD_W = 1.6;
const CARD_H = 2.1;

function FlipCard({ shared }: { shared: Shared }) {
  const group = useRef<THREE.Group>(null);
  const [front, back] = useMemo(() => [createPostTexture(), createResultTexture()], []);
  useEffect(
    () => () => {
      front.dispose();
      back.dispose();
    },
    [front, back],
  );

  const start = useMemo(() => new THREE.Vector3(-0.95, 1.6, 1.4), []);
  const slot = useMemo(() => new THREE.Vector3(0.05, 0.05, 1.9), []);
  const out = useMemo(() => new THREE.Vector3(0.35, 0.05, 2.55), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const p = shared.state.p;
    const enter = easeInOut(range(p, 0.04, 0.34));
    const flip = easeInOut(range(p, 0.34, 0.62));
    const settle = easeInOut(range(p, 0.62, 0.92));

    tmp.copy(start).lerp(slot, enter);
    tmp.lerp(out, flip);
    const idle = 1 - enter;
    tmp.y += Math.sin(t * 0.9) * 0.06 * idle;
    g.position.copy(tmp);

    g.rotation.y = 0.5 + Math.PI * flip + settle * 0.12;
    g.rotation.z = 0.12 * (1 - enter) + Math.sin(t * 0.7) * 0.02 * idle;
    g.rotation.x = -0.06 * (1 - flip);
    const s = 0.62 + enter * 0.18 + flip * 0.22 + settle * 0.08;
    g.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      <RoundedBox args={[CARD_W, CARD_H, 0.04]} radius={0.09} smoothness={3}>
        <meshPhysicalMaterial color="#0e3f44" metalness={0.75} roughness={0.28} clearcoat={1} />
      </RoundedBox>
      <mesh position={[0, 0, 0.022]}>
        <planeGeometry args={[CARD_W, CARD_H]} />
        <meshBasicMaterial map={front} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.022]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[CARD_W, CARD_H]} />
        <meshBasicMaterial map={back} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── cursor-reactive particles ───────────────────────── */

const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.25 + aSeed * 6.2831) * 0.18;
    p.x += cos(uTime * 0.2 + aSeed * 3.14) * 0.12;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 delta = world.xy - uPointer;
    float dist = length(delta);
    float push = smoothstep(1.8, 0.0, dist);
    world.xy += normalize(delta + 0.0001) * push * 0.55;
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 3.0) * uPixelRatio * (6.0 / -mv.z);
    vAlpha = 0.25 + 0.55 * aSeed + push * 0.5;
  }
`;

const particleFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * vAlpha);
  }
`;

function Particles({ count, pointerWorld }: { count: number; pointerWorld: RefObject<THREE.Vector2> }) {
  const gl = useThree((s) => s.gl);
  const { geometry, material } = useMemo(() => {
    const random = seededRandom(20240607);
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 12;
      positions[i * 3 + 1] = (random() - 0.5) * 7;
      positions[i * 3 + 2] = (random() - 0.5) * 5;
      seeds[i] = random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(99, 99) },
        uPixelRatio: { value: 1 },
        uColor: { value: LIME.clone() },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uPixelRatio.value = gl.getPixelRatio();
    (material.uniforms.uPointer.value as THREE.Vector2).copy(pointerWorld.current);
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

/* ───────────────────────── rig: layout, pointer, scroll, camera ───────────────────────── */

function Rig({ shared, particleCount }: { shared: Shared; particleCount: number }) {
  const engine = useRef<THREE.Group>(null);
  const { camera, viewport, size } = useThree();
  const pointerWorld = useRef(new THREE.Vector2(99, 99));
  const lightCurve = useMemo(
    () => new THREE.CatmullRomCurve3(curveDefs[0].points.map((p) => new THREE.Vector3(...p))),
    [],
  );

  // Responsive placement: keep the engine in the right-hand side, clear of the headline.
  const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
  const wide = size.width / size.height;
  const engineX = vp.width * (wide > 1.9 ? 0.2 : 0.21);
  const engineScale = THREE.MathUtils.clamp(vp.width / 12.5, 0.72, 1.12);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = shared.progress.get();
    const s = shared.state;
    s.p = THREE.MathUtils.damp(s.p, target, 6, dt);
    const p = s.p;

    const pointer = shared.pointer.current ?? { x: 0, y: 0 };
    const near = 1 - clamp01(Math.hypot(pointer.x - 0.45, pointer.y) / 1.1);
    const targetSeparation = near * 0.16 + bump(p, 0.04, 0.6) * 0.2 + range(p, 0.62, 1) * 0.12;
    s.separation = THREE.MathUtils.damp(s.separation, targetSeparation, 4, dt);
    s.glow = THREE.MathUtils.damp(s.glow, near * 0.35 + bump(p, 0.3, 0.7), 5, dt);

    pointerWorld.current.set((pointer.x * vp.width) / 2, (pointer.y * vp.height) / 2);

    const g = engine.current;
    if (g) {
      const dolly = easeInOut(range(p, 0.58, 1));
      g.position.x = THREE.MathUtils.damp(g.position.x, engineX - dolly * engineX * 0.25, 5, dt);
      g.position.y = 0.05 - dolly * 0.15;
      g.scale.setScalar(engineScale);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.5 + pointer.x * 0.22 + dolly * 0.18, 3.5, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.1 - pointer.y * 0.12, 3.5, dt);
    }

    // Gentle forward camera move into the site as the hero completes.
    const dolly = easeInOut(range(p, 0.6, 1));
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 11 - dolly * 2.6, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, dolly * -0.25, 6, dt);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <group ref={engine}>
        <Layers shared={shared} />
        <Pathways shared={shared} lightCurve={lightCurve} />
        <FlipCard shared={shared} />
      </group>
      <Particles count={particleCount} pointerWorld={pointerWorld} />
    </>
  );
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

/* ───────────────────────── canvas ───────────────────────── */

export interface FlipEngineSceneProps {
  progress: MotionValue<number>;
  active: boolean;
  onReady: () => void;
  onContextLost: () => void;
}

export default function FlipEngineScene({ progress, active, onReady, onContextLost }: FlipEngineSceneProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [particleCount, setParticleCount] = useState(240);
  const shared = useMemo<Shared>(
    () => ({ progress, pointer, state: { p: progress.get(), glow: 0, separation: 0 } }),
    [progress],
  );

  useLayoutEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, maxDpr]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 30, position: [0, 0, 11], near: 0.1, far: 40 }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          onContextLost();
        });
      }}
    >
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => {
          setMaxDpr(1);
          setParticleCount(120);
        }}
        // Still struggling after repeated adjustments: hand over to the CSS poster.
        onFallback={onContextLost}
      />
      <fog attach="fog" args={["#00272B", 9, 20]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.1} />
      <directionalLight position={[-5, 2, -4]} intensity={0.7} color="#DBF95D" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 4, 5]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#DBF95D" position={[-6, 0, -1]} rotation-y={Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#3a8f96" position={[6, -2, 2]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
      </Environment>
      <Rig shared={shared} particleCount={particleCount} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
