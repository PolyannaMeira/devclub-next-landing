import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./Formations";

const mentors = [
  { name: "Rafa Ballerini", area: "FullStack", spec: "React, Node, Arquitetura", schedule: "Ter/Qui — 20h" },
  { name: "Ana Souza", area: "IA", spec: "LangChain, RAG, Agentes", schedule: "Seg/Qua — 19h" },
  { name: "Diego Lima", area: "Carreira", spec: "Entrevistas, LinkedIn", schedule: "Sex — 18h" },
  { name: "Marina Alves", area: "Backend", spec: "Node, DDD, Microserviços", schedule: "Ter — 21h" },
  { name: "João Pedro", area: "DevOps", spec: "AWS, Docker, K8s", schedule: "Qua — 20h" },
  { name: "Clara Nunes", area: "Frontend", spec: "React, Performance, DX", schedule: "Qui — 19h" },
];

export function Mentors() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative py-32 px-6">
      <SectionHeader kicker="Holograma" title="Mentorias 1:1" description="Toque num holograma. A janela abre." />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-3">
        {mentors.map((m, i) => (
          <motion.button
            key={m.name}
            onClick={() => setOpen(i)}
            data-cursor="hover"
            whileHover={{ y: -4 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/40 p-6 backdrop-blur"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, oklch(0.85 0.22 145 / 0.15))" }} />
              <div className="absolute inset-x-0 top-0 h-px animate-[scan_2.5s_linear_infinite] bg-neon opacity-70" />
            </div>
            <div className="relative">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-neon/60 bg-neon/10 text-2xl font-bold text-neon" style={{ boxShadow: "var(--shadow-glow)" }}>
                {m.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div className="mt-4 text-center">
                <div className="font-semibold">{m.name}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neon">{m.area}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, rotateX: -20 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-[min(92vw,480px)] overflow-hidden rounded-2xl border border-neon/60 bg-card p-8"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-neon animate-[scan_2s_linear_infinite]" />
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-neon bg-neon/10 text-xl font-bold text-neon">
                  {mentors[open].name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-xl font-bold">{mentors[open].name}</div>
                  <div className="font-mono text-xs text-neon">{mentors[open].area}</div>
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                <div><span className="text-muted-foreground">Especialidade — </span>{mentors[open].spec}</div>
                <div><span className="text-muted-foreground">Agenda — </span>{mentors[open].schedule}</div>
              </div>
              <button onClick={() => setOpen(null)} className="mt-6 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">
                Agendar sessão
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
