import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { mentors } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Mentors() {
  const [open, setOpen] = useState<number | null>(null);
  const selectedMentor = open !== null ? mentors[open] : null;

  return (
    <section id="mentors" className="relative px-6 py-32">
      <SectionHeader title="Nossos Mentores" />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-3">
        {mentors.map((mentor, index) => (
          <motion.button
            key={mentor.name}
            onClick={() => setOpen(index)}
            data-cursor="hover"
            whileHover={{ y: -4 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-xl border border-border bg-card/40 p-6 backdrop-blur"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, oklch(0.85 0.22 145 / 0.15))" }} />
              <div className="absolute inset-x-0 top-0 h-px animate-[scan_2.5s_linear_infinite] bg-neon opacity-70" />
            </div>
            <div className="relative">
              <div className="relative mx-auto h-20 w-20">
                <img
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="h-20 w-20 rounded-full border-2 border-neon/60 object-cover"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                />
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-background bg-neon text-[8px] font-bold text-background">
                  {mentor.area.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="mt-4 text-center">
                <div className="font-semibold">{mentor.name}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neon">{mentor.area}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedMentor && (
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
              onClick={(event) => event.stopPropagation()}
              className="relative w-[min(92vw,480px)] overflow-hidden rounded-2xl border border-neon/60 bg-card p-8"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <div className="absolute inset-x-0 top-0 h-px animate-[scan_2s_linear_infinite] bg-neon" />
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 overflow-hidden rounded-full border border-neon">
                  <img src={selectedMentor.avatar} alt={selectedMentor.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="text-xl font-bold">{selectedMentor.name}</div>
                  <div className="font-mono text-xs text-neon">{selectedMentor.area}</div>
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Especialidade — </span>
                  {selectedMentor.spec}
                </div>
                <div>
                  <span className="text-muted-foreground">Agenda — </span>
                  {selectedMentor.schedule}
                </div>
              </div>
              <button type="button" onClick={() => setOpen(null)} className="mt-6 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground">
                Enviar mensagem
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
