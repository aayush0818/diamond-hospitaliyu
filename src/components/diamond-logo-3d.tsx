import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import polygonClipping, { type Polygon, type Ring } from "polygon-clipping";
import markSvg from "@/assets/diamond-mark.svg?raw";
import { centralDDepth, centralDPaths } from "@/lib/house-story";

/** The official trace has one top D and three joined Ds; split only that joined
 * path along its seams. The centre ornament and every outer path stay intact. */
function buildPieces() {
  const paths = new SVGLoader().parse(markSvg).paths;
  const stationary: THREE.ExtrudeGeometry[] = [];
  const ds: THREE.ExtrudeGeometry[][] = [[], [], [], []];
  const options = { depth: 60, bevelEnabled: true, bevelThickness: 8, bevelSize: 2, bevelSegments: 3, curveSegments: 10 };
  const add = (shape: THREE.Shape, target: THREE.ExtrudeGeometry[]) => target.push(new THREE.ExtrudeGeometry(shape, options));
  const ringPath = (ring: Ring) => new THREE.Path(ring.map(([x, y]) => new THREE.Vector2(x, y)));
  // Clockwise: top / right / bottom / left. Boundaries cut only the shared joins.
  const wedges: { index: number; polygon: Polygon }[] = [
    { index: 1, polygon: [[[1000, 0], [447.5, 535], [1000, 1000], [1000, 0]]] },
    { index: 2, polygon: [[[0, 1000], [447.5, 535], [1000, 1000], [0, 1000]]] },
    { index: 3, polygon: [[[0, 0], [447.5, 535], [0, 1000], [0, 0]]] },
  ];
  paths.forEach((path, index) => SVGLoader.createShapes(path).forEach(shape => {
    if (index === centralDPaths.top) { const target = ds[0]; if (target) add(shape, target); return; }
    if (index !== centralDPaths.joinedSidesAndBottom) { add(shape, stationary); return; }
    const points = shape.extractPoints(28);
    const toRing = (pts: THREE.Vector2[]): Ring => pts.map(p => [p.x, p.y]);
    const polygon: Polygon = [toRing(points.shape), ...points.holes.map(toRing)];
    wedges.forEach(({ index: d, polygon: wedge }) => {
      const target = ds[d]; if (!target) return;
      polygonClipping.intersection(polygon, wedge).forEach(rings => {
        const outer = rings[0]; if (!outer) return;
        const clipped = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
        clipped.holes = rings.slice(1).map(ringPath);
        add(clipped, target);
      });
    });
  }));
  const bounds = new THREE.Box3();
  [...stationary, ...ds.flat()].forEach(geo => { geo.computeBoundingBox(); if (geo.boundingBox) bounds.union(geo.boundingBox); });
  const centre = bounds.getCenter(new THREE.Vector3());
  const scale = 3.6 / Math.max(bounds.getSize(new THREE.Vector3()).x, bounds.getSize(new THREE.Vector3()).y);
  [...stationary, ...ds.flat()].forEach(geo => { geo.translate(-centre.x, -centre.y, -centre.z); geo.scale(scale, -scale, scale); geo.computeVertexNormals(); });
  return { stationary, ds };
}

function Mark({ active }: { active: MutableRefObject<number> }) {
  const { camera, size } = useThree();
  useEffect(() => {
    camera.position.z = Math.max(6.2, 2.1 / (Math.tan(THREE.MathUtils.degToRad(20)) * (size.width / size.height)));
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  const pieces = useMemo(buildPieces, []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const material = useMemo(() => {
    const token = getComputedStyle(document.documentElement).getPropertyValue("--gold");
    const probe = document.createElement("canvas"); probe.width = 1; probe.height = 1;
    const ctx = probe.getContext("2d");
    const color = new THREE.Color();
    if (ctx) {
      ctx.fillStyle = token; ctx.fillRect(0, 0, 1, 1);
      const rgb = ctx.getImageData(0, 0, 1, 1).data;
      color.setRGB((rgb[0] ?? 0) / 255, (rgb[1] ?? 0) / 255, (rgb[2] ?? 0) / 255, THREE.SRGBColorSpace);
    }
    return new THREE.MeshStandardMaterial({ color, metalness: .85, roughness: .38 });
  }, []);
  const activeMaterials = useMemo(() => pieces.ds.map(() => material.clone()), [pieces, material]);
  useEffect(() => () => { [...pieces.stationary, ...pieces.ds.flat()].forEach(g => g.dispose()); material.dispose(); activeMaterials.forEach(m => m.dispose()); }, [pieces, material, activeMaterials]);
  useFrame((_, delta) => {
    const easing = 1 - Math.exp(-6 * Math.min(delta, .05));
    refs.current.forEach((g, index) => {
      if (!g) return;
      const depth = centralDDepth(index, active.current);
      g.position.z = THREE.MathUtils.lerp(g.position.z, depth, easing);
      const m = activeMaterials[index]; if (m) m.roughness = THREE.MathUtils.lerp(m.roughness, depth ? .24 : .38, easing);
      // Verification attributes expose actual mesh positions, not just desired state.
      const canvas = document.querySelector("[data-four-ds] canvas");
      canvas?.setAttribute(`data-d-${index}-depth`, g.position.z.toFixed(4));
    });
  });
  return <group rotation={[-.12, -.2, 0]}>
    <group>{pieces.stationary.map((geo, i) => <mesh key={i} geometry={geo} material={material} />)}</group>
    {pieces.ds.map((list, i) => <group key={i} ref={el => { refs.current[i] = el; }}>
      {list.map((geo, j) => <mesh key={j} geometry={geo} material={activeMaterials[i] ?? material} castShadow />)}
    </group>)}
  </group>;
}

export default function DiamondLogo3D({ active }: { progress: MutableRefObject<number>; active: MutableRefObject<number> }) {
  return <Canvas camera={{ position: [0, 0, 6.2], fov: 40 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} onCreated={({ gl }) => gl.domElement.setAttribute("data-scene-ready", "true")}>
    <ambientLight intensity={.4} />
    <directionalLight position={[3, 4, 5]} intensity={1.6} castShadow />
    <directionalLight position={[-4, -1, 2]} intensity={.35} />
    <Environment resolution={64}>
      <Lightformer intensity={2.2} position={[0, 4, 3]} scale={[8, 3, 1]} />
      <Lightformer intensity={.8} position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
      <Lightformer intensity={.6} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
    </Environment>
    <Mark active={active} />
    <ContactShadows position={[0, -2.1, 0]} opacity={.45} blur={2.6} scale={7} far={3} />
  </Canvas>;
}
