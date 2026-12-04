import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

const IDLE_SPIN = 0.32;

function Gem({ pointer, drag }: { pointer: { x: number; y: number }; drag: { value: number } }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!group.current) return;
    spin.current += IDLE_SPIN * delta + drag.value * delta * 6;
    drag.value *= Math.exp(-6 * delta);
    group.current.rotation.y = spin.current;
    // tilt toward the pointer
    const targetX = pointer.y * 0.35;
    const targetZ = -pointer.x * 0.22;
    group.current.rotation.x += (targetX - group.current.rotation.x) * (1 - Math.exp(-6 * delta));
    group.current.rotation.z += (targetZ - group.current.rotation.z) * (1 - Math.exp(-6 * delta));
    group.current.position.y = Math.sin(performance.now() / 1600) * 0.08;
  });

  const material = (
    <meshPhysicalMaterial
      color="#ffffff"
      metalness={0}
      roughness={0.01}
      envMapIntensity={2.2}
      transmission={1}
      thickness={0.9}
      ior={2.4}
      reflectivity={1}
      iridescence={0.35}
      iridescenceIOR={1.6}
      clearcoat={1}
      clearcoatRoughness={0.05}
      attenuationColor={new THREE.Color("#f6e3c2")}
      attenuationDistance={5.5}
      flatShading
    />
  );

  return (
    <group ref={group} scale={1.15}>
      {/* crown */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.58, 1, 0.5, 16, 1]} />
        {material}
      </mesh>
      {/* girdle */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[1, 1, 0.09, 16, 1]} />
        {material}
      </mesh>
      {/* pavilion */}
      <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[1, 1.5, 16, 1]} />
        {material}
      </mesh>
    </group>
  );
}

function Rig({ pointer }: { pointer: { x: number; y: number } }) {
  const { camera } = useThree();
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const k = 1 - Math.exp(-3 * delta);
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * k;
    camera.position.y += (1.1 + pointer.y * 0.5 - camera.position.y) * k;
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

export default function DiamondScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const drag = useRef({ value: 0 });
  const dragging = useRef<number | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => setActive(entries[0]?.isIntersecting ?? false), { threshold: 0.05 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const move = (event: React.PointerEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    if (dragging.current !== null) {
      drag.current.value += (event.clientX - dragging.current) * 0.0025;
      dragging.current = event.clientX;
    }
  };

  return (
    <div
      ref={wrapper}
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      onPointerMove={move}
      onPointerDown={(event) => { dragging.current = event.clientX; }}
      onPointerUp={() => { dragging.current = null; }}
      onPointerLeave={() => { dragging.current = null; pointer.current.x = 0; pointer.current.y = 0; }}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 1.1, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 6, 4]} intensity={2.4} color="#ffd9a0" />
          <directionalLight position={[-5, 2, -3]} intensity={1.2} color="#8aa0c0" />
          <Environment resolution={128}>
            <Lightformer intensity={3} color="#ffe2b0" position={[0, 5, 2]} scale={[8, 8, 1]} />
            <Lightformer intensity={1.6} color="#c98a3d" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[16, 3, 1]} />
            <Lightformer intensity={1.2} color="#ffffff" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[16, 3, 1]} />
          </Environment>
          <Gem pointer={pointer.current} drag={drag.current} />
          <Rig pointer={pointer.current} />
        </Suspense>
      </Canvas>
    </div>
  );
}
