import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const COUNT = 260;
const ORBIT_SPEED = 0.04;

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function windowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d");
  if (!g) return null;
  g.fillStyle = "#16130f";
  g.fillRect(0, 0, 64, 128);
  const r = rng(7);
  for (let y = 4; y < 128; y += 8)
    for (let x = 4; x < 64; x += 10) {
      const v = r();
      g.fillStyle = v > 0.55 ? `rgba(240,190,100,${0.5 + v * 0.5})` : "#221d16";
      g.fillRect(x, y, 5, 4);
    }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function City() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const tex = useMemo(() => windowTexture(), []);
  const data = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: COUNT }, () => {
      const x = (r() - 0.5) * 60;
      const z = (r() - 0.5) * 60;
      const d = Math.hypot(x, z);
      const h = Math.max(1.5, (r() * 10 + 2) * Math.max(0.25, 1 - d / 35)) * (r() > 0.93 ? 2.2 : 1);
      return { x, z, h, w: 0.8 + r() * 1.4, delay: r() * 2 };
    });
  }, []);
  const t0 = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    t0.current += dt;
    if (group.current) group.current.rotation.y += dt * ORBIT_SPEED;
    const mesh = ref.current;
    if (!mesh) return;
    data.forEach((b, i) => {
      const grow = Math.min(1, Math.max(0.001, (t0.current - b.delay) / 1.6));
      const e = 1 - Math.pow(1 - grow, 3);
      dummy.position.set(b.x, (b.h * e) / 2, b.z);
      dummy.scale.set(b.w, b.h * e, b.w);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={ref} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#3a3128"
          metalness={0.6}
          roughness={0.35}
          {...(tex ? { emissiveMap: tex, map: tex } : {})}
          emissive="#ffffff"
          emissiveIntensity={0.9}
        />
      </instancedMesh>
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[45, 64]} />
        <meshStandardMaterial color="#1a1612" roughness={0.9} />
      </mesh>
    </group>
  );
}

export default function Skyline() {
  return (
    <div className="absolute inset-0" data-scene-ready>
      <Canvas camera={{ position: [0, 14, 34], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true }}
        onCreated={({ camera }) => camera.lookAt(0, 4, 0)}>
        <color attach="background" args={["#0f0d0a"]} />
        <fog attach="fog" args={["#0f0d0a", 25, 70]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[-20, 15, -10]} intensity={2.2} color="#f2c27a" />
        <directionalLight position={[15, 10, 20]} intensity={0.5} color="#8aa0c0" />
        <City />
      </Canvas>
    </div>
  );
}
