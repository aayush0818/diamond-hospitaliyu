import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

/** Scroll-scrubbed plate: each stage, one "hand" places a component on the plate. Browser-only. */
const ease = (v: number) => { const c = THREE.MathUtils.clamp(v, 0, 1); return c * c * (3 - 2 * c); };
// [start, end] progress window, entry direction, final position
const ITEMS = [
  { w: [0.12, 0.3], from: [-3, 2.5, 1], to: [-0.45, 0.12, 0.15] },
  { w: [0.28, 0.46], from: [3, 2.5, 0.5], to: [0.5, 0.16, -0.2] },
  { w: [0.44, 0.62], from: [0, 3, -3], to: [0, 0.1, -0.6] },
  { w: [0.6, 0.8], from: [2.5, 3, 2.5], to: [0.15, 0.2, 0.55] },
] as const;

function Plate({ progress }: { progress: MutableRefObject<number> }) {
  const plateGeo = useMemo(() => new THREE.LatheGeometry([
    new THREE.Vector2(0, 0), new THREE.Vector2(1.1, 0), new THREE.Vector2(1.2, 0.04), new THREE.Vector2(1.55, 0.16),
    new THREE.Vector2(1.6, 0.18), new THREE.Vector2(1.58, 0.2), new THREE.Vector2(1.2, 0.07), new THREE.Vector2(0, 0.05),
  ], 96), []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const root = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    const p = progress.current;
    const dt = Math.min(d, 0.05);
    ITEMS.forEach((it, i) => {
      const g = refs.current[i]; if (!g) return;
      const t = ease((p - it.w[0]) / (it.w[1] - it.w[0]));
      const arc = Math.sin(t * Math.PI) * 0.4;
      g.position.set(THREE.MathUtils.lerp(it.from[0], it.to[0], t), THREE.MathUtils.lerp(it.from[1], it.to[1], t) + arc, THREE.MathUtils.lerp(it.from[2], it.to[2], t));
      g.scale.setScalar(0.001 + t);
      g.rotation.y = (1 - t) * 1.2;
    });
    if (root.current) {
      const p0 = ease(p / 0.12);
      root.current.scale.setScalar(0.85 + p0 * 0.15);
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, -0.4 + p * 0.8, 1 - Math.exp(-4 * dt));
    }
  });
  const set = (i: number) => (el: THREE.Group | null) => { refs.current[i] = el; };
  return <group ref={root}>
    <mesh geometry={plateGeo} castShadow receiveShadow><meshPhysicalMaterial color="#f4efe6" roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} side={THREE.DoubleSide} /></mesh>
    <mesh position-y={0.185} rotation-x={-Math.PI / 2}><ringGeometry args={[1.5, 1.53, 96]} /><meshStandardMaterial color="#c89145" metalness={0.9} roughness={0.3} /></mesh>
    {/* rice mound */}
    <group ref={set(0)}><mesh castShadow scale={[0.5, 0.22, 0.42]}><sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#efe4c4" roughness={0.95} /></mesh></group>
    {/* katori with dal */}
    <group ref={set(1)}>
      <mesh castShadow><cylinderGeometry args={[0.36, 0.26, 0.24, 48, 1, true]} /><meshStandardMaterial color="#b8a27a" metalness={0.95} roughness={0.25} side={THREE.DoubleSide} /></mesh>
      <mesh position-y={0.07} rotation-x={-Math.PI / 2}><circleGeometry args={[0.33, 48]} /><meshStandardMaterial color="#c9861f" roughness={0.6} /></mesh>
    </group>
    {/* rotis */}
    <group ref={set(2)}>{[0, 1].map((k) => <mesh key={k} castShadow position={[k * 0.12, k * 0.03, 0]} rotation={[-Math.PI / 2 + 0.12, 0, k]}><circleGeometry args={[0.42, 40]} /><meshStandardMaterial color={k ? "#d9a96a" : "#cf9c5c"} roughness={0.9} side={THREE.DoubleSide} /></mesh>)}</group>
    {/* sabzi + garnish */}
    <group ref={set(3)}>{Array.from({ length: 14 }, (_, k) => <mesh key={k} castShadow position={[Math.cos(k * 2.4) * 0.2 * (k % 3) * 0.6, 0.02 * (k % 2), Math.sin(k * 2.4) * 0.18]}><boxGeometry args={[0.11, 0.09, 0.11]} /><meshStandardMaterial color={k % 4 === 0 ? "#4f7a2e" : k % 3 ? "#b6532a" : "#e0b04a"} roughness={0.7} /></mesh>)}</group>
  </group>;
}

export default function OnePlateScene({ progress }: { progress: MutableRefObject<number> }) {
  return <Canvas shadows camera={{ position: [0, 3.4, 3.6], fov: 34 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.35} />
    <directionalLight position={[2.5, 5, 3]} intensity={1.8} color="#fff3dc" castShadow shadow-mapSize={[1024, 1024]} />
    <Environment resolution={128}>
      <Lightformer intensity={2} position={[0, 5, 2]} scale={[8, 4, 1]} />
      <Lightformer intensity={0.7} color="#e8dcc8" position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
    </Environment>
    <Plate progress={progress} />
    <ContactShadows position={[0, -0.01, 0]} opacity={0.4} blur={2.4} scale={6} far={2} />
  </Canvas>;
}
