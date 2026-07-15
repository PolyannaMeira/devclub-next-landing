import { motion } from "framer-motion";
import { HeroScene } from "./HeroScene";

const line1 = "O futuro não espera.";
const line2 = "Ele programa.";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <HeroScene />
      </div>
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon animate-blink" />
          Devclub // Next
        </motion.div>

        <h1 className="font-display text-5xl font-bold tracking-tight md:text-8xl">
          <AnimatedLine text={line1} delay={0.4} />
          <br />
          <AnimatedLine text={line2} delay={1.2} className="text-gradient" />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-8 max-w-xl text-base text-muted-foreground md:text-lg"
        >
          O lugar onde programadores viram referência.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#formations"
            className="group relative overflow-hidden rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            Explorar formações
          </a>
          <a
            href="#terminal"
            className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold text-foreground/80 backdrop-blur hover:border-neon hover:text-foreground"
          >
            &gt; iniciar carreira
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        role dev — pressione scroll
      </motion.div>
    </section>
  );
}

function AnimatedLine({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`inline-block ${className}`}>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.5, ease: "easeOut" }}
          className="inline-block"
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </span>
  );
}
