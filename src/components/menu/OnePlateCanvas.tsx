import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  getPlateTimelineState,
  type ChefHandState,
  type DishElementStates,
  type HandTool,
} from "@/lib/plate-animation";

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createStonewareTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.5,
    24,
    size * 0.5,
    size * 0.5,
    size * 0.52,
  );
  grad.addColorStop(0, "#EFEAE0");
  grad.addColorStop(0.68, "#E5DEC9");
  grad.addColorStop(0.92, "#D8CEB9");
  grad.addColorStop(1, "#C9BEA6");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle artisan kiln speckles (deterministic PRNG)
  let seed = 1981;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.5 + rand() * 1.4;
    const alpha = 0.05 + rand() * 0.14;
    ctx.fillStyle = rand() > 0.35 ? `rgba(88, 76, 58, ${alpha})` : `rgba(176, 152, 114, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Faint concentric wheel-thrown turning rings
  ctx.strokeStyle = "rgba(110, 96, 78, 0.045)";
  ctx.lineWidth = 1;
  for (let r = 40; r < size * 0.49; r += 18) {
    ctx.beginPath();
    ctx.arc(size * 0.5, size * 0.5, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createTableSurfaceTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.5,
    30,
    size * 0.5,
    size * 0.5,
    size * 0.55,
  );
  grad.addColorStop(0, "#242722");
  grad.addColorStop(0.6, "#1B1E19");
  grad.addColorStop(1, "#141613");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Fine dark slate & linen grain
  let seed = 4211;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 1200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1 + rand() * 3;
    const alpha = 0.025 + rand() * 0.045;
    ctx.fillStyle =
      rand() > 0.5 ? `rgba(244, 240, 232, ${alpha})` : `rgba(8, 10, 8, ${alpha * 1.4})`;
    ctx.fillRect(x, y, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 24, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(6, 7, 6, 0.72)");
  grad.addColorStop(0.55, "rgba(6, 7, 6, 0.34)");
  grad.addColorStop(1, "rgba(6, 7, 6, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Builds the hand-thrown artisan stoneware plate with recessed well & brass rim accent. */
function buildStonewarePlate(
  ceramicMat: THREE.MeshStandardMaterial,
  brassMat: THREE.MeshStandardMaterial,
): THREE.Group {
  const group = new THREE.Group();

  // Lathe profile anchored at bottom-center (y = 0 sits flush on table)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.045),
    new THREE.Vector2(0.74, 0.045),
    new THREE.Vector2(0.76, 0.0), // foot ring resting flush on table
    new THREE.Vector2(0.84, 0.0),
    new THREE.Vector2(0.88, 0.045),
    new THREE.Vector2(1.26, 0.14),
    new THREE.Vector2(1.36, 0.215), // outer lip
    new THREE.Vector2(1.35, 0.245), // top edge
    new THREE.Vector2(1.29, 0.248),
    new THREE.Vector2(0.92, 0.135), // wide rim slope
    new THREE.Vector2(0.82, 0.105), // well transition
    new THREE.Vector2(0.0, 0.095), // well center
  ];

  const latheGeo = new THREE.LatheGeometry(pts, 64);
  const plateMesh = new THREE.Mesh(latheGeo, ceramicMat);
  plateMesh.castShadow = true;
  plateMesh.receiveShadow = true;
  group.add(plateMesh);

  // Subtle brushed brass hairline ring inside the shoulder
  const rimRingGeo = new THREE.TorusGeometry(0.96, 0.008, 12, 72);
  rimRingGeo.rotateX(Math.PI / 2);
  const rimRing = new THREE.Mesh(rimRingGeo, brassMat);
  rimRing.position.y = 0.148;
  group.add(rimRing);

  return group;
}

interface DishRefs {
  pureeGroup: THREE.Group;
  medallionsGroup: THREE.Group;
  glazedGroup: THREE.Group;
  tuilesGroup: THREE.Group;
  herbDropsGroup: THREE.Group;
  amberGlazeGroup: THREE.Group;
  pomegranateGroup: THREE.Group;
  microgreensGroup: THREE.Group;
  saffronGroup: THREE.Group;
}

/** Builds all 9 progressive culinary dish elements seated flush inside the plate well (y ≈ 0.098). */
function buildCulinaryDish(castShadow: boolean): { group: THREE.Group; refs: DishRefs } {
  const root = new THREE.Group();
  const WELL_Y = 0.102;

  // 1. Saffron-velvet purée crescent swipe
  const pureeGroup = new THREE.Group();
  const pureeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.52, WELL_Y + 0.014, 0.22),
    new THREE.Vector3(-0.18, WELL_Y + 0.022, 0.06),
    new THREE.Vector3(0.22, WELL_Y + 0.02, -0.06),
    new THREE.Vector3(0.56, WELL_Y + 0.011, -0.24),
  ]);
  const pureeGeo = new THREE.TubeGeometry(pureeCurve, 32, 0.13, 14, false);
  pureeGeo.scale(1, 0.22, 1);
  const pureeMat = new THREE.MeshPhysicalMaterial({
    color: 0xd99b38,
    roughness: 0.26,
    metalness: 0.0,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });
  const pureeMesh = new THREE.Mesh(pureeGeo, pureeMat);
  pureeMesh.receiveShadow = true;
  pureeGroup.add(pureeMesh);
  root.add(pureeGroup);

  // 2. Two seared spiced medallions (primary foundation)
  const medallionsGroup = new THREE.Group();
  const medBaseMat = new THREE.MeshStandardMaterial({
    color: 0x7e4824,
    roughness: 0.68,
    metalness: 0.02,
  });
  const medCrustMat = new THREE.MeshStandardMaterial({
    color: 0x4c2914,
    roughness: 0.55,
    metalness: 0.02,
  });
  const medallionSpecs: [number, number, number, number][] = [
    [-0.19, WELL_Y + 0.022, 0.09, 0.21],
    [0.18, WELL_Y + 0.022, -0.07, 0.19],
  ];
  for (const [mx, my, mz, rad] of medallionSpecs) {
    const mGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.04, 0.11, 28), medBaseMat);
    body.position.y = 0.055;
    body.castShadow = castShadow;
    body.receiveShadow = true;
    const sear = new THREE.Mesh(
      new THREE.CylinderGeometry(rad * 0.88, rad * 0.94, 0.016, 24),
      medCrustMat,
    );
    sear.position.y = 0.112;
    mGroup.add(body, sear);
    mGroup.position.set(mx, my, mz);
    medallionsGroup.add(mGroup);
  }
  root.add(medallionsGroup);

  // 3. Glazed paneer cubes & roasted heirloom florets
  const glazedGroup = new THREE.Group();
  const paneerMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8c488,
    roughness: 0.34,
    metalness: 0.0,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
  });
  const floretMat = new THREE.MeshStandardMaterial({
    color: 0x9b5a28,
    roughness: 0.62,
    metalness: 0.02,
  });
  const cubeSpecs: [number, number, number, number][] = [
    [-0.16, WELL_Y + 0.145, 0.08, 0.28],
    [0.15, WELL_Y + 0.145, -0.05, -0.42],
    [0.01, WELL_Y + 0.075, 0.22, 0.65],
  ];
  for (const [cx, cy, cz, rot] of cubeSpecs) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.11, 0.15), paneerMat);
    cube.position.set(cx, cy, cz);
    cube.rotation.y = rot;
    cube.castShadow = castShadow;
    cube.receiveShadow = true;
    glazedGroup.add(cube);
  }
  const floretPositions: [number, number, number][] = [
    [-0.02, WELL_Y + 0.12, -0.17],
    [0.26, WELL_Y + 0.08, 0.14],
    [-0.32, WELL_Y + 0.07, -0.08],
  ];
  for (const [fx, fy, fz] of floretPositions) {
    const floret = new THREE.Mesh(new THREE.DodecahedronGeometry(0.075, 1), floretMat);
    floret.scale.set(1.1, 0.78, 1.0);
    floret.position.set(fx, fy, fz);
    floret.castShadow = castShadow;
    glazedGroup.add(floret);
  }
  root.add(glazedGroup);

  // 4. Crisp spiced lentil tuiles positioned diagonally
  const tuilesGroup = new THREE.Group();
  const tuileShape = new THREE.Shape();
  tuileShape.ellipse(0, 0, 0.14, 0.075, 0, Math.PI * 2, false, 0);
  const tuileGeo = new THREE.ExtrudeGeometry(tuileShape, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2,
  });
  const tuileMat = new THREE.MeshStandardMaterial({
    color: 0xc27b3c,
    roughness: 0.74,
    metalness: 0.0,
  });
  const tuile1 = new THREE.Mesh(tuileGeo, tuileMat);
  tuile1.position.set(-0.08, WELL_Y + 0.22, 0.03);
  tuile1.rotation.set(-0.62, 0.45, 0.35);
  tuile1.castShadow = castShadow;
  const tuile2 = new THREE.Mesh(tuileGeo, tuileMat);
  tuile2.position.set(0.18, WELL_Y + 0.21, -0.08);
  tuile2.rotation.set(-0.55, -0.58, -0.28);
  tuile2.castShadow = castShadow;
  tuilesGroup.add(tuile1, tuile2);
  root.add(tuilesGroup);

  // 5. Glossy emerald herb-oil droplets around rim well
  const herbDropsGroup = new THREE.Group();
  const oilMat = new THREE.MeshPhysicalMaterial({
    color: 0x2f6b36,
    roughness: 0.08,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const dropSpecs: [number, number, number][] = [
    [-0.56, -0.14, 0.048],
    [-0.45, -0.34, 0.036],
    [-0.24, -0.46, 0.044],
    [0.05, -0.5, 0.032],
    [0.44, 0.28, 0.046],
    [0.26, 0.44, 0.035],
    [-0.36, 0.42, 0.038],
  ];
  const dropGeo = new THREE.SphereGeometry(1, 16, 12);
  for (const [dx, dz, r] of dropSpecs) {
    const drop = new THREE.Mesh(dropGeo, oilMat);
    drop.scale.set(r, r * 0.28, r);
    drop.position.set(dx, WELL_Y + 0.008, dz);
    herbDropsGroup.add(drop);
  }
  root.add(herbDropsGroup);

  // 6. Warm amber reduction glaze ribbon
  const amberGlazeGroup = new THREE.Group();
  const glazeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.44, WELL_Y + 0.015, -0.22),
    new THREE.Vector3(-0.14, WELL_Y + 0.018, -0.34),
    new THREE.Vector3(0.24, WELL_Y + 0.018, -0.3),
    new THREE.Vector3(0.46, WELL_Y + 0.014, 0.06),
  ]);
  const glazeGeo = new THREE.TubeGeometry(glazeCurve, 28, 0.022, 10, false);
  glazeGeo.scale(1, 0.35, 1);
  const glazeMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c2b14,
    roughness: 0.12,
    metalness: 0.0,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  amberGlazeGroup.add(new THREE.Mesh(glazeGeo, glazeMat));
  root.add(amberGlazeGroup);

  // 7. Ruby pomegranate jewels tucked along crown
  const pomegranateGroup = new THREE.Group();
  const rubyMat = new THREE.MeshPhysicalMaterial({
    color: 0x8f1828,
    roughness: 0.12,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const arilGeo = new THREE.SphereGeometry(0.026, 12, 10);
  const arilCoords: [number, number, number][] = [
    [-0.22, WELL_Y + 0.16, 0.16],
    [-0.12, WELL_Y + 0.21, 0.12],
    [-0.04, WELL_Y + 0.14, 0.24],
    [0.08, WELL_Y + 0.13, 0.18],
    [0.21, WELL_Y + 0.18, 0.02],
    [0.14, WELL_Y + 0.21, -0.11],
    [0.02, WELL_Y + 0.18, -0.15],
    [-0.28, WELL_Y + 0.09, -0.02],
    [0.32, WELL_Y + 0.08, -0.14],
    [-0.36, WELL_Y + 0.03, 0.21],
  ];
  for (const [px, py, pz] of arilCoords) {
    const aril = new THREE.Mesh(arilGeo, rubyMat);
    aril.position.set(px, py, pz);
    pomegranateGroup.add(aril);
  }
  root.add(pomegranateGroup);

  // 8. Tender microgreen sprigs set atop composition
  const microgreensGroup = new THREE.Group();
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x4b8a42,
    roughness: 0.45,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x6ba658, roughness: 0.55 });
  const sprigSpecs: [number, number, number, number, number][] = [
    [-0.14, WELL_Y + 0.2, 0.09, 0.2, 0.4],
    [0.02, WELL_Y + 0.18, 0.01, -0.15, 1.3],
    [0.14, WELL_Y + 0.2, -0.06, 0.22, 2.5],
    [-0.04, WELL_Y + 0.15, -0.14, -0.25, 3.8],
    [0.22, WELL_Y + 0.12, 0.12, 0.18, 5.1],
  ];
  const leafGeo = new THREE.CircleGeometry(0.038, 10);
  leafGeo.scale(1.4, 0.72, 1);
  const stemGeo = new THREE.CylinderGeometry(0.004, 0.005, 0.12, 6);
  for (const [sx, sy, sz, tilt, yaw] of sprigSpecs) {
    const sprig = new THREE.Group();
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.y = 0.06;
    const leafA = new THREE.Mesh(leafGeo, leafMat);
    leafA.position.set(0.026, 0.115, 0);
    leafA.rotation.set(-Math.PI / 2.5, 0.2, -0.3);
    const leafB = new THREE.Mesh(leafGeo, leafMat);
    leafB.position.set(-0.024, 0.1, 0.012);
    leafB.rotation.set(-Math.PI / 2.8, -0.3, 0.35);
    sprig.add(stem, leafA, leafB);
    sprig.position.set(sx, sy, sz);
    sprig.rotation.set(tilt, yaw, 0);
    microgreensGroup.add(sprig);
  }
  root.add(microgreensGroup);

  // 9. Saffron threads & crushed pistachio finishing touch
  const saffronGroup = new THREE.Group();
  const saffronMat = new THREE.MeshStandardMaterial({ color: 0xb82414, roughness: 0.42 });
  const pistachioMat = new THREE.MeshStandardMaterial({ color: 0x8ea856, roughness: 0.65 });
  const threadGeo = new THREE.CylinderGeometry(0.0035, 0.0035, 0.09, 5);
  const threadSpecs: [number, number, number, number][] = [
    [-0.14, WELL_Y + 0.22, 0.06, 0.5],
    [-0.11, WELL_Y + 0.225, 0.09, 1.4],
    [0.14, WELL_Y + 0.22, -0.04, 2.2],
    [0.17, WELL_Y + 0.215, -0.07, 0.9],
    [0.02, WELL_Y + 0.14, 0.21, 1.9],
  ];
  for (const [tx, ty, tz, rot] of threadSpecs) {
    const thread = new THREE.Mesh(threadGeo, saffronMat);
    thread.position.set(tx, ty, tz);
    thread.rotation.set(Math.PI / 2.1, rot, 0.25);
    saffronGroup.add(thread);
  }
  const crumbGeo = new THREE.DodecahedronGeometry(0.014, 0);
  const crumbCoords: [number, number, number][] = [
    [-0.19, WELL_Y + 0.205, 0.04],
    [-0.08, WELL_Y + 0.205, 0.13],
    [0.12, WELL_Y + 0.205, -0.09],
    [0.21, WELL_Y + 0.205, -0.02],
    [-0.01, WELL_Y + 0.135, -0.19],
    [0.07, WELL_Y + 0.135, 0.19],
  ];
  for (const [px, py, pz] of crumbCoords) {
    const crumb = new THREE.Mesh(crumbGeo, pistachioMat);
    crumb.position.set(px, py, pz);
    saffronGroup.add(crumb);
  }
  root.add(saffronGroup);

  return {
    group: root,
    refs: {
      pureeGroup,
      medallionsGroup,
      glazedGroup,
      tuilesGroup,
      herbDropsGroup,
      amberGlazeGroup,
      pomegranateGroup,
      microgreensGroup,
      saffronGroup,
    },
  };
}

/** Builds a sculpted stylized chef forearm, cuff, hand & culinary utensil pointing toward plate center. */
function buildChefHandRig(
  side: "left" | "right" | "upper-left",
  tool: HandTool,
  skinMat: THREE.MeshStandardMaterial,
  jacketMat: THREE.MeshStandardMaterial,
  steelMat: THREE.MeshStandardMaterial,
  brassMat: THREE.MeshStandardMaterial,
  castShadow: boolean,
): THREE.Group {
  const rig = new THREE.Group();
  const dir = side === "right" ? -1 : 1; // +1 reaches right (+X), -1 reaches left (-X)

  // Chef jacket sleeve & cuff trailing away from wrist
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.35, 18), jacketMat);
  sleeve.rotation.z = Math.PI / 2;
  sleeve.position.set(-dir * 0.85, 0.08, 0);
  sleeve.castShadow = castShadow;

  const cuffTrim = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.01, 10, 24), brassMat);
  cuffTrim.rotation.y = Math.PI / 2;
  cuffTrim.position.set(-dir * 0.22, 0.07, 0);

  // Sculpted wrist & palm
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.22, 16), skinMat);
  wrist.rotation.z = Math.PI / 2;
  wrist.position.set(-dir * 0.12, 0.04, 0);
  wrist.castShadow = castShadow;

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.095, 0.21), skinMat);
  palm.position.set(dir * 0.08, 0.02, 0);
  palm.castShadow = castShadow;

  // Articulated fingers curled around utensil
  const fingers = new THREE.Group();
  const fingerGeo = new THREE.CapsuleGeometry(0.024, 0.11, 6, 10);
  const fingerZ = [-0.07, -0.025, 0.025, 0.07];
  for (let i = 0; i < fingerZ.length; i++) {
    const f = new THREE.Mesh(fingerGeo, skinMat);
    f.rotation.z = dir * 1.12;
    f.position.set(dir * 0.23, -0.02 - i * 0.004, fingerZ[i]!);
    f.castShadow = castShadow;
    fingers.add(f);
  }
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.027, 0.09, 6, 10), skinMat);
  thumb.rotation.set(0.35, 0, dir * 1.3);
  thumb.position.set(dir * 0.16, -0.035, 0.11);
  fingers.add(thumb);

  // Precision culinary utensil extending cleanly into plating zone
  const toolGroup = new THREE.Group();
  const metalMat = tool === "saucier-spoon" ? brassMat : steelMat;
  if (tool === "plating-spoon" || tool === "saucier-spoon") {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.72, 12), metalMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(dir * 0.42, -0.07, 0.02);
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), metalMat);
    bowl.scale.set(1.45, 0.36, 0.85);
    bowl.position.set(dir * 0.82, -0.09, 0.02);
    bowl.castShadow = castShadow;
    toolGroup.add(handle, bowl);
  } else {
    // Precision culinary tweezers / offset tongs
    const armGeo = new THREE.BoxGeometry(0.76, 0.012, 0.018);
    const armTop = new THREE.Mesh(armGeo, metalMat);
    armTop.position.set(dir * 0.46, -0.055, 0.012);
    armTop.rotation.z = -dir * 0.05;
    const armBot = new THREE.Mesh(armGeo, metalMat);
    armBot.position.set(dir * 0.46, -0.088, 0.012);
    armBot.rotation.z = dir * 0.03;
    armTop.castShadow = castShadow;
    armBot.castShadow = castShadow;
    toolGroup.add(armTop, armBot);
  }

  rig.add(sleeve, cuffTrim, wrist, palm, fingers, toolGroup);
  return rig;
}

function applyDishElementVisibility(group: THREE.Group, value: number, dropHeight = 0.24) {
  const visible = value > 0.005;
  group.visible = visible;
  if (!visible) return;
  const s = 0.68 + value * 0.32;
  group.scale.set(s, Math.min(1, 0.4 + value * 0.6), s);
  group.position.y = (1 - value) * dropHeight;
}

export default function OnePlateCanvas({ progress }: { progress: number }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(progress);
  const requestRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetProgressRef.current = progress;
    requestRenderRef.current?.();
  }, [progress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const isCompactGpu = window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
    const enableShadows = !isSoftwareGl && !isCompactGpu;
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: isCompactGpu ? "default" : "high-performance",
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isCompactGpu ? 1.25 : 2),
    );
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = enableShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161915);
    scene.fog = new THREE.FogExp2(0x161915, 0.085);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 3.65, 3.15);
    camera.lookAt(0, 0.16, 0);

    // 3-point warm/cool culinary studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdce4ee, 0x3b3126, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.15);
    keyLight.position.set(2.4, 4.8, 2.2);
    keyLight.castShadow = enableShadows;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 12;
      keyLight.shadow.camera.left = -2.6;
      keyLight.shadow.camera.right = 2.6;
      keyLight.shadow.camera.top = 2.6;
      keyLight.shadow.camera.bottom = -2.6;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5c17b, 0.95);
    rimLight.position.set(-2.6, 2.8, -2.4);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Tabletop pass surface
    const tableTex = createTableSurfaceTexture(maxAniso);
    const tableMat = new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 0.88,
      metalness: 0.04,
    });
    const tableMesh = new THREE.Mesh(new THREE.CircleGeometry(7.5, 48), tableMat);
    tableMesh.rotation.x = -Math.PI / 2;
    tableMesh.position.y = -0.002;
    tableMesh.receiveShadow = true;
    scene.add(tableMesh);

    // Contact shadow plane directly under stoneware plate
    const contactShadowTex = createContactShadowTexture();
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.56,
    });
    const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 3.25), contactShadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.002;
    scene.add(contactShadow);

    // Stoneware plate & culinary dish assembly
    const ceramicTex = createStonewareTexture(maxAniso);
    const ceramicMat = new THREE.MeshStandardMaterial({
      map: ceramicTex,
      roughness: 0.56,
      metalness: 0.03,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc8a156,
      roughness: 0.24,
      metalness: 0.88,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xd9dde0,
      roughness: 0.2,
      metalness: 0.92,
    });

    const plateGroup = buildStonewarePlate(ceramicMat, brassMat);
    scene.add(plateGroup);

    const { group: dishGroup, refs: dishRefs } = buildCulinaryDish(!isSoftwareGl);
    scene.add(dishGroup);

    // Chef hands with subtle warm skin-tone variety across the 5 hands
    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x222520,
      roughness: 0.82,
      metalness: 0.02,
    });
    const skinTones = [0xb6815b, 0xa26d48, 0xc3916b, 0x976342, 0xb88560];
    const initialTimeline = getPlateTimelineState(0);
    const handRigs = new Map<string, THREE.Group>();
    initialTimeline.hands.forEach((h, idx) => {
      const skinMat = new THREE.MeshStandardMaterial({
        color: skinTones[idx % skinTones.length]!,
        roughness: 0.66,
        metalness: 0.0,
      });
      const rig = buildChefHandRig(
        h.side,
        h.tool,
        skinMat,
        jacketMat,
        steelMat,
        brassMat,
        !isSoftwareGl,
      );
      rig.visible = false;
      scene.add(rig);
      handRigs.set(h.id, rig);
    });

    const applyTimeline = (p: number) => {
      const state = getPlateTimelineState(p);
      const els: DishElementStates = state.dishElements;

      applyDishElementVisibility(dishRefs.pureeGroup, els.pureeSwipe, 0.04);
      applyDishElementVisibility(dishRefs.medallionsGroup, els.foundationMedallions, 0.22);
      applyDishElementVisibility(dishRefs.glazedGroup, els.glazedLayer, 0.24);
      applyDishElementVisibility(dishRefs.tuilesGroup, els.crispyTuiles, 0.26);
      applyDishElementVisibility(dishRefs.herbDropsGroup, els.herbOilDrops, 0.08);
      applyDishElementVisibility(dishRefs.amberGlazeGroup, els.amberGlaze, 0.06);
      applyDishElementVisibility(dishRefs.pomegranateGroup, els.pomegranatePearls, 0.16);
      applyDishElementVisibility(dishRefs.microgreensGroup, els.microgreens, 0.18);
      applyDishElementVisibility(dishRefs.saffronGroup, els.saffronFinish, 0.14);

      state.hands.forEach((hand: ChefHandState) => {
        const rig = handRigs.get(hand.id);
        if (!rig) return;
        rig.visible = hand.visible;
        if (!hand.visible) return;
        rig.position.set(hand.wristPosition[0], hand.wristPosition[1], hand.wristPosition[2]);
        rig.rotation.set(hand.wristRotation[0], hand.wristRotation[1], hand.wristRotation[2]);
      });

      // Gentle completion spotlight glow & subtle presentation orbit at Stage 06
      rimLight.intensity = 0.95 + state.completionGlow * 0.85;
      const plateYaw = state.completionGlow * 0.12;
      plateGroup.rotation.y = plateYaw;
      dishGroup.rotation.y = plateYaw;
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let currentProgress = targetProgressRef.current;
    let lastTime = performance.now();
    let frameId = 0;
    let timeoutId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        timeoutId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 80);
        }
      };
      timeoutId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        const target = targetProgressRef.current;
        if (isSoftwareGl) {
          currentProgress = target;
        } else {
          currentProgress = THREE.MathUtils.damp(currentProgress, target, 10, dt);
          if (Math.abs(currentProgress - target) < 0.0005) {
            currentProgress = target;
          } else {
            renderDirty = true;
          }
        }

        applyTimeline(currentProgress);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (!disposed && renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    requestRenderRef.current = requestRender;
    applyTimeline(currentProgress);
    requestRender();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(Math.round(entry.contentRect.width), 280);
      const h = Math.max(Math.round(entry.contentRect.height), 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      requestRenderRef.current = null;
      resizeObserver.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
      if (timeoutId) clearTimeout(timeoutId);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      ceramicTex.dispose();
      tableTex.dispose();
      contactShadowTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="one-plate-canvas"
      className="h-full w-full"
      aria-label="Interactive three-dimensional culinary plating sequence showing five hands assembling one vegetarian dish"
    />
  );
}
