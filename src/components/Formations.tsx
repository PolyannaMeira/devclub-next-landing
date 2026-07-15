import { motion } from "framer-motion";

const sectors = [
  { id: "ia", title: "Inteligência Artificial", tech: ["Python", "LangChain", "OpenAI", "RAG", "Agentes", "MCP"], color: "from-emerald-400/30 to-cyan-500/10" },
  { id: "fullstack", title: "FullStack", tech: ["React", "Node.js", "MongoDB", "Docker", "AWS"], color: "from-fuchsia-400/30 to-purple-500/10" },
  { id: "mba", title: "MBA Dev", tech: ["Arquitetura", "Liderança", "Sistema", "Escala"], color: "from-amber-400/30 to-orange-500/10" },
  { id: "mentorias", title: "Mentorias", tech: ["1:1", "Carreira", "Portfólio", "Salário"], color: "from-cyan-400/30 to-blue-500/10" },
  { id: "empregabilidade", title: "Empregabilidade", tech: ["+134 contratados", "LinkedIn", "Entrevistas", "Networking"], color: "from-lime-400/30 to-green-500/10" },
];

export function Formations() {
  return (
    <section id="formations" className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader kicker="Estações" title="As formações" description="Cada trilha é uma estação. Aproxime, abra, mergulhe." />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6, scale: 1.02 }}
              data-cursor="hover"
              className={`group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${s.color} p-6 backdrop-blur transition-all`}
            >
              <div className="absolute inset-0 bg-card/60" />
              <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-40" style={{ background: "var(--gradient-neon)" }} />
              <div className="relative">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// setor_{String(i + 1).padStart(2, "0")}</div>
                <h3 className="text-2xl font-bold text-foreground">{s.title}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tech.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-widest text-neon">
                  Explorar
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="font-mono text-xs uppercase tracking-[0.4em] text-neon">// {kicker}</div>
      <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </div>
  );
}
