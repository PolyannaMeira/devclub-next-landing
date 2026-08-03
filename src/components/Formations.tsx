import { motion } from "framer-motion";
import { formationCards } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Formations() {
  return (
    <section id="formations" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Conheça nossas formações em programação" description="Do zero ao avançado" />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {formationCards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              whileHover={{ y: -6, scale: 1.02 }}
              data-cursor="hover"
              className={`group relative overflow-hidden rounded-2xl border border-border bg-linear-to-br ${card.color} p-6 backdrop-blur transition-all`}
            >
              <div className="absolute inset-0 bg-card/60" />
              <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-40" style={{ background: "var(--gradient-neon)" }} />
              <div className="relative">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// setor_{String(index + 1).padStart(2, "0")}</div>
                <h3 className="text-2xl font-bold text-foreground">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/60">{card.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {card.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-neon">
                  Explorar
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
