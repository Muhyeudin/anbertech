"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 72;
const RADIUS = 2.4;
const LINK_DISTANCE = 1.15;

/** Deterministic PRNG so the network layout is identical on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildNetwork() {
  const random = mulberry32(42);
  const points: THREE.Vector3[] = [];

  for (let i = 0; i < NODE_COUNT; i++) {
    const u = random() * 2 - 1;
    const theta = random() * Math.PI * 2;
    const r = RADIUS * Math.cbrt(0.35 + 0.65 * random());
    const s = Math.sqrt(1 - u * u);
    points.push(new THREE.Vector3(r * s * Math.cos(theta), r * u, r * s * Math.sin(theta)));
  }

  const segments: number[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      if (points[i].distanceTo(points[j]) < LINK_DISTANCE) {
        segments.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
      }
    }
  }

  const phases = points.map(() => random() * Math.PI * 2);
  return { points, segments, phases };
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const network = useMemo(buildNetwork, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(network.segments, 3));
    return geometry;
  }, [network]);

  useFrame(({ clock, pointer }, delta) => {
    const time = clock.elapsedTime;
    const root = group.current;
    const mesh = nodes.current;
    if (!root || !mesh) return;

    // Drift slowly, and lean toward the cursor.
    const targetY = time * 0.08 + pointer.x * 0.5;
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetY, Math.min(1, delta * 3));
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -pointer.y * 0.3, Math.min(1, delta * 3));

    // Pointer position in the group's local space, used to light nearby nodes.
    const px = pointer.x * 2.6;
    const py = pointer.y * 2.6;

    network.points.forEach((point, i) => {
      const pulse = 0.75 + 0.25 * Math.sin(time * 1.6 + network.phases[i]);
      const distance = Math.hypot(point.x - px, point.y - py);
      const near = Math.max(0, 1 - distance / 1.3);
      dummy.position.copy(point);
      dummy.scale.setScalar(0.05 * pulse * (1 + near * 1.2));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={nodes} args={[undefined, undefined, NODE_COUNT]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </instancedMesh>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#7c3aed" transparent opacity={0.45} toneMapped={false} />
      </lineSegments>
    </group>
  );
}

/** The WebGL hero scene. Loaded lazily by the hero, so three.js is not in the initial bundle. */
export default function NeuralScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
      role="presentation"
    >
      <Network />
    </Canvas>
  );
}
