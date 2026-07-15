import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./Formations";

const continents = [
  { name: "Ensino", desc: "Trilhas atualizadas por quem vive o mercado." },
  { name: "Comunidade", desc: "+200 mil devs conectados 24/7." },
  { name: "Mercado", desc: "Conexão direta com +600 empresas." },
  { name: "IA", desc: "LangChain, RAG, agentes — na prática." },
  { name: "Carreira", desc: "Mentoria 1:1 até a contratação." },
];

function Planet({ onPick }: { onPick: (i: number) => void }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.15;
  });

  const positions = useMemo(() => {
    return continents.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / continents.length);
      const theta = Math.sqrt(continents.length * Math.PI) * phi;
      const r = 2.05;
      return new THREE.Vector3(
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      );
    });
  }, []);

  return (
    <group ref={ref as any}>
      <mesh>
        <icosahedronGeometry args={[2, 3]} />
        <meshBasicMaterial color="#00ff9d" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.98, 32, 32]} />
        <meshBasicMaterial color="#020814" />
      </mesh>
      {positions.map((p, i) => (
        <mesh key={i} position={p} onClick={() => onPick(i)}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color={i % 2 ? "#c084fc" : "#00ff9d"} />
        </mesh>
      ))}
    </group>
  );
}

export function Planet3D() {
  const [pick, setPick] = useState(0);
  return (
    <section className="relative py-32 px-6">
      <SectionHeader kicker="Quem somos" title="Um mundo, cinco continentes" description="Gire o planeta. Clique num ponto." />

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <div className="relative aspect-square w-full">
          <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
            <Planet onPick={setPick} />
          </Canvas>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 55%, var(--color-background) 85%)" }} />
        </div>

        <div className="space-y-3">
          {continents.map((c, i) => (
            <button
              key={c.name}
              onClick={() => setPick(i)}
              className={`w-full rounded-xl border p-5 text-left transition-all ${pick === i ? "border-neon bg-card" : "border-border bg-card/40 hover:border-neon/40"}`}
              style={pick === i ? { boxShadow: "var(--shadow-glow)" } : undefined}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-neon">0{i + 1}</span>
                <span className="text-lg font-semibold">{c.name}</span>
              </div>
              <AnimatePresence>
                {pick === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 text-sm text-muted-foreground"
                  >
                    {c.desc}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
