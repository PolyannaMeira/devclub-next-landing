import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timelineMilestones } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative px-6 py-32">
      <SectionHeader title="A história do DevClub" description="Linha do tempo" />

      <div className="relative mx-auto mt-20 max-w-3xl">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border" />
        <motion.div style={{ height: lineHeight }} className="absolute left-1/2 top-0 w-px -translate-x-1/2">
          <div className="h-full w-full" style={{ background: "linear-gradient(to bottom, transparent, var(--neon), var(--neon-alt))", boxShadow: "0 0 20px var(--neon)" }} />
        </motion.div>

        <div className="space-y-24">
          {timelineMilestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <div className="absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-neon bg-background" style={{ boxShadow: "0 0 20px var(--neon)" }} />
              <div className={`w-[45%] rounded-xl border border-border bg-card/60 p-6 backdrop-blur ${index % 2 === 0 ? "text-right" : ""}`}>
                <div className="font-mono text-xs text-neon">{milestone.year}</div>
                <div className="mt-2 text-xl font-bold">{milestone.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{milestone.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
