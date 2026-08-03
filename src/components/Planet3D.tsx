import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const pillars = [
  { name: "Ensino", desc: "Trilhas atualizadas por quem vive o mercado." },
  { name: "Comunidade", desc: "+20 mil devs conectados 24/7." },
  { name: "Mercado", desc: "Conexão direta com +60 empresas parceiras." },
  { name: "IA", desc: "LangChain, RAG, agentes — na prática." },
  { name: "Carreira", desc: "Mentorias até a contratação." },
  { name: "Projetos", desc: "Portfólio real desde o primeiro módulo." },
  { name: "Mentoria", desc: "Sessões 1:1 com especialistas do mercado." },
];

function Marker({
  position,
  active,
  colorIndex,
  onClick,
}: {
  position: THREE.Vector3;
  active: boolean;
  colorIndex: number;
  onClick: () => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null!);
  const phase = useRef(colorIndex * 0.9);

  useFrame((_, dt) => {
    phase.current += dt * 1.8;
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + Math.sin(phase.current) * 0.35);
      ringRef.current.rotation.z += dt * 0.8;
    }
  });

  const color = active ? "#00ff9d" : colorIndex % 2 ? "#c084fc" : "#00ff9d";

  return (
    <group position={position} onClick={onClick}>
      <mesh>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[0.15, 0.025, 8, 32]} />
        <meshBasicMaterial color={color} transparent opacity={active ? 0.9 : 0.55} />
      </mesh>
    </group>
  );
}

function Planet({ onPick, active, pulse }: { onPick: (i: number) => void; active: number; pulse: boolean }) {
  const ref = useRef<THREE.Group>(null!);
  const scaleRef = useRef(1);

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.15;
      if (pulse) {
        scaleRef.current = 1 + Math.sin(Date.now() * 0.008) * 0.04;
        ref.current.scale.setScalar(scaleRef.current);
      }
    }
  });

  const positions = useMemo(() => {
    return pillars.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / pillars.length);
      const theta = Math.sqrt(pillars.length * Math.PI) * phi;
      const r = 2.05;
      return new THREE.Vector3(
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      );
    });
  }, []);

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[2, 3]} />
        <meshBasicMaterial color="#00ff9d" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.98, 32, 32]} />
        <meshBasicMaterial color="#020814" />
      </mesh>
      {positions.map((p, i) => (
        <Marker
          key={pillars[i].name}
          position={p}
          active={active === i}
          colorIndex={i}
          onClick={() => onPick(i)}
        />
      ))}
    </group>
  );
}

export function Planet3D() {
  const [pick, setPick] = useState(0);
  const [launched, setLaunched] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  useEffect(() => {
    if (!isInView) return;
    // Globe pulses for 600ms then pillars launch
    const timer = window.setTimeout(() => setLaunched(true), 650);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  return (
    <section ref={sectionRef} className="relative px-6 py-32">
      <SectionHeader title="Um mundo para explorar e sete pilares para te ajudar" description="Gire o planeta. Clique num ponto." />

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <motion.div
          className="relative aspect-square w-full"
          animate={isInView && !launched ? { scale: [1, 1.06, 0.96, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
            <Planet onPick={setPick} active={pick} pulse={isInView && !launched} />
          </Canvas>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 55%, var(--color-background) 85%)" }} />
        </motion.div>

        <div className="space-y-3">
          {pillars.map((c, i) => (
            <motion.button
              type="button"
              key={c.name}
              onClick={() => setPick(i)}
              initial={{ x: -260, opacity: 0, scale: 0.4 }}
              animate={launched ? { x: 0, opacity: 1, scale: 1 } : { x: -260, opacity: 0, scale: 0.4 }}
              transition={{
                delay: i * 0.07,
                type: "spring",
                stiffness: 110,
                damping: 13,
              }}
              className={`w-full rounded-xl border p-5 text-left transition-colors ${pick === i ? "border-neon bg-card" : "border-border bg-card/40 hover:border-neon/40"}`}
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
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

