import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const TABLES = 96;
const SETTINGS_PER_TABLE = 8;
const SERVICE_MARKS = 180;
const STAGE_TABLES = [1, 4, 12, 28, 48, 72, 96];

function tablePosition(index: number) {
  const column = index % 12;
  const row = Math.floor(index / 12);
  return new THREE.Vector3((column - 5.5) * 1.18 + (column > 5 ? 1.35 : 0), 0, (row - 3.5) * 1.15 + (row > 3 ? 1.1 : 0));
}

function ease(value: number) {
  const clamped = THREE.MathUtils.clamp(value, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

function HospitalityPlan({ progress }: { progress: React.RefObject<number> }) {
  const tables = useRef<THREE.InstancedMesh>(null);
  const settings = useRef<THREE.InstancedMesh>(null);
  const guests = useRef<THREE.InstancedMesh>(null);
  const service = useRef<THREE.InstancedMesh>(null);
  const kitchens = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const positions = useMemo(() => Array.from({ length: TABLES }, (_, index) => tablePosition(index)), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);
    const scaled = p * (STAGE_TABLES.length - 1);
    const stage = Math.min(STAGE_TABLES.length - 2, Math.floor(scaled));
    const visibleTables = THREE.MathUtils.lerp(STAGE_TABLES[stage] ?? 1, STAGE_TABLES[stage + 1] ?? TABLES, ease(scaled - stage));

    positions.forEach((position, index) => {
      const reveal = ease(visibleTables - index);
      dummy.position.copy(position).multiplyScalar(0.72 + p * 0.28);
      dummy.position.y = 0.02 + reveal * 0.04;
      dummy.rotation.set(Math.PI / 2, 0, 0);
      dummy.scale.setScalar((index === 0 ? 1 : reveal) * reveal);
      dummy.updateMatrix();
      tables.current?.setMatrixAt(index, dummy.matrix);

      for (let seat = 0; seat < SETTINGS_PER_TABLE; seat += 1) {
        const settingIndex = index * SETTINGS_PER_TABLE + seat;
        const angle = (seat / SETTINGS_PER_TABLE) * Math.PI * 2;
        dummy.position.set(position.x * (0.72 + p * 0.28) + Math.cos(angle) * 0.42 * reveal, 0.08, position.z * (0.72 + p * 0.28) + Math.sin(angle) * 0.42 * reveal);
        dummy.rotation.set(-Math.PI / 2, 0, -angle);
        dummy.scale.set(0.07 * reveal, 0.12 * reveal, 0.07 * reveal);
        dummy.updateMatrix();
        settings.current?.setMatrixAt(settingIndex, dummy.matrix);
        dummy.position.y = 0.1;
        dummy.scale.setScalar(0.045 * reveal * ease((p - 0.08) * 4));
        dummy.updateMatrix();
        guests.current?.setMatrixAt(settingIndex, dummy.matrix);
      }
    });

    for (let index = 0; index < SERVICE_MARKS; index += 1) {
      const route = index % 3;
      const travel = (index / SERVICE_MARKS + state.clock.elapsedTime * 0.006) % 1;
      const reveal = ease((p - 0.38) * 3.5);
      dummy.position.set(route === 0 ? -0.1 : route === 1 ? -7.2 + travel * 15.6 : 7.2 - travel * 15.6, 0.12, route === 0 ? -5 + travel * 10.9 : route === 1 ? 0.2 : -0.1);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar((0.025 + 0.035 * reveal) * reveal);
      dummy.updateMatrix();
      service.current?.setMatrixAt(index, dummy.matrix);
    }

    for (let index = 0; index < 12; index += 1) {
      const reveal = ease((p - 0.57) * 3.2);
      dummy.position.set((index < 6 ? -1 : 1) * 8.2, 0.08, (index % 6 - 2.5) * 1.55);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.58 * reveal, 0.08 * reveal, 0.42 * reveal);
      dummy.updateMatrix();
      kitchens.current?.setMatrixAt(index, dummy.matrix);
    }

    for (const mesh of [tables.current, settings.current, guests.current, service.current, kitchens.current]) if (mesh) mesh.instanceMatrix.needsUpdate = true;
    if (group.current) group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.035 + p * 0.07, 1 - Math.exp(-2.2 * delta));
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, 3.7 - p * 2.4, 1 - Math.exp(-2.4 * delta));
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 11.8 + p * 7.2, 1 - Math.exp(-2.4 * delta));
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 7.4 + p * 2.2, 1 - Math.exp(-2.4 * delta));
    state.camera.lookAt(0, 0, 0);
  });

  return <group ref={group} position={[1.2, 0, 0]}>
    <instancedMesh ref={tables} args={[undefined, undefined, TABLES]}><torusGeometry args={[0.31, 0.018, 5, 32]} /><meshStandardMaterial color="#d5b56d" emissive="#a9823e" emissiveIntensity={1.2} metalness={0.65} roughness={0.3} transparent opacity={0.9} /></instancedMesh>
    <instancedMesh ref={settings} args={[undefined, undefined, TABLES * SETTINGS_PER_TABLE]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#efe3c7" emissive="#b89859" emissiveIntensity={0.55} roughness={0.45} /></instancedMesh>
    <instancedMesh ref={guests} args={[undefined, undefined, TABLES * SETTINGS_PER_TABLE]}><sphereGeometry args={[1, 7, 6]} /><meshStandardMaterial color="#77312f" emissive="#4b1718" emissiveIntensity={0.7} roughness={0.7} /></instancedMesh>
    <instancedMesh ref={service} args={[undefined, undefined, SERVICE_MARKS]}><sphereGeometry args={[1, 6, 6]} /><meshBasicMaterial color="#e7c982" transparent opacity={0.8} /></instancedMesh>
    <instancedMesh ref={kitchens} args={[undefined, undefined, 12]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#6f2b2d" emissive="#47191b" emissiveIntensity={0.85} metalness={0.25} roughness={0.5} /></instancedMesh>
    <mesh rotation-x={-Math.PI / 2} position-y={-0.04}><planeGeometry args={[30, 22]} /><meshStandardMaterial color="#0d0b0a" roughness={0.92} /></mesh>
  </group>;
}

export default function ScaleScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  useEffect(() => {
    const section = wrapper.current?.closest<HTMLElement>("[data-scale-build]");
    if (!section) return;
    const update = () => {
      const rect = section.getBoundingClientRect();
      progress.current = THREE.MathUtils.clamp(-rect.top / Math.max(1, section.offsetHeight - window.innerHeight), 0, 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div ref={wrapper} className="absolute inset-0"><Canvas dpr={[1, 1.35]} camera={{ position: [3.7, 11.8, 7.4], fov: 40 }} gl={{ antialias: true, alpha: false }}><color attach="background" args={["#0d0b0a"]} /><fog attach="fog" args={["#0d0b0a", 15, 31]} /><ambientLight intensity={0.3} /><directionalLight position={[3, 9, 5]} intensity={1.65} color="#efd9a5" /><pointLight position={[-5, 4, 2]} intensity={10} distance={18} color="#713235" /><HospitalityPlan progress={progress} /></Canvas></div>;
}