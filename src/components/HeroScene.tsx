import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Particles() {
  const ref = useRef<THREE.Points>(null!);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, colors } = useMemo(() => {
    const count = 3500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 12;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(p) * Math.cos(t);
      positions[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      positions[i * 3 + 2] = r * Math.cos(p);
      const g = Math.random();
      colors[i * 3] = 0.3 + g * 0.3;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 0.5 + g * 0.4;
    }
    return { positions, colors };
  }, []);

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.05;
    ref.current.rotation.x += dt * 0.02;
    const m = state.mouse;
    mouse.current.x += (m.x - mouse.current.x) * 0.05;
    mouse.current.y += (m.y - mouse.current.y) * 0.05;
    ref.current.rotation.y += mouse.current.x * 0.002;
    ref.current.rotation.x += mouse.current.y * 0.002;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CityGrid() {
  const ref = useRef<THREE.Group>(null!);
  const buildings = useMemo(() => {
    const arr: { x: number; z: number; h: number }[] = [];
    for (let x = -20; x <= 20; x += 2) {
      for (let z = -20; z <= 20; z += 2) {
        const d = Math.hypot(x, z);
        if (d < 4 || d > 22) continue;
        arr.push({ x, z, h: 0.5 + Math.random() * 4 });
      }
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03;
  });

  return (
    <group ref={ref} position={[0, -6, 0]}>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[0.6, b.h, 0.6]} />
          <meshBasicMaterial color="#00ff9d" wireframe transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 14], fov: 65 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <fog attach="fog" args={["#050510", 10, 30]} />
      <Particles />
      <CityGrid />
    </Canvas>
  );
}
