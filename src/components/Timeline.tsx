import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./Formations";

const milestones = [
  { year: "2019", title: "Início", desc: "Primeiros alunos, primeiras contratações." },
  { year: "2021", title: "10.000 devs", desc: "A comunidade cresce em escala." },
  { year: "2023", title: "Formação IA", desc: "LangChain, RAG, Agentes." },
  { year: "2024", title: "MBA Dev", desc: "Arquitetura e liderança técnica." },
  { year: "2026", title: "Next", desc: "Uma nova geração de referências." },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative py-32 px-6">
      <SectionHeader kicker="Fibra óptica" title="Linha do tempo" description="A luz percorre o cabo enquanto você desce." />

      <div className="relative mx-auto mt-20 max-w-3xl">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-1/2 top-0 w-px -translate-x-1/2"
        >
          <div className="h-full w-full" style={{ background: "linear-gradient(to bottom, transparent, var(--neon), var(--neon-alt))", boxShadow: "0 0 20px var(--neon)" }} />
        </motion.div>

        <div className="space-y-24">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <div className="absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-neon bg-background" style={{ boxShadow: "0 0 20px var(--neon)" }} />
              <div className={`w-[45%] rounded-xl border border-border bg-card/60 p-6 backdrop-blur ${i % 2 === 0 ? "text-right" : ""}`}>
                <div className="font-mono text-xs text-neon">{m.year}</div>
                <div className="mt-2 text-xl font-bold">{m.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{m.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
