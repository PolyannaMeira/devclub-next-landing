import { motion } from "framer-motion";
import { SectionHeader } from "./Formations";

const stats = [
  { n: "+200.000", label: "alunos" },
  { n: "98%", label: "satisfação" },
  { n: "+600", label: "empresas" },
  { n: "4.9★", label: "avaliação" },
];

export function Stats() {
  return (
    <section className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card/40 p-6 text-center backdrop-blur"
            >
              <div className="text-3xl font-bold text-gradient md:text-5xl">{s.n}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const companies = ["Google", "Meta", "Nubank", "iFood", "Stone", "Itaú", "Vercel", "Uber", "Airbnb", "Loft", "PicPay", "C6"];

export function Companies() {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <SectionHeader kicker="Túnel" title="Onde nossos devs estão" />
      <div className="relative mt-16 flex gap-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <motion.div
          className="flex shrink-0 gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...companies, ...companies].map((c, i) => (
            <div
              key={i}
              data-cursor="hover"
              className="group relative flex h-24 min-w-[200px] items-center justify-center rounded-xl border border-border bg-card/40 px-8 font-display text-xl font-bold text-foreground/70 backdrop-blur transition-colors hover:text-neon"
            >
              {c}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-neon px-2 py-0.5 text-[10px] font-mono text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
                +134 alunos contratados
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
