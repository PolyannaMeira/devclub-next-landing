import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./Formations";

const testimonials = [
  { name: "Lucas M.", role: "Dev @ Nubank", quote: "Saí do zero e fui contratado em 8 meses. A estrutura é absurda." },
  { name: "Bia R.", role: "Eng IA @ iFood", quote: "A trilha de IA me deu contexto real de agentes em produção." },
  { name: "Pedro C.", role: "FullStack @ Stone", quote: "Mentoria 1:1 mudou meu jogo de entrevistas técnicas." },
  { name: "Camila F.", role: "Frontend @ Loft", quote: "Comunidade é o diferencial. Tem sempre alguém para ajudar." },
  { name: "Rafael T.", role: "DevOps @ PicPay", quote: "MBA Dev me preparou para o próximo salto de carreira." },
  { name: "Julia S.", role: "Backend @ C6", quote: "Do primeiro commit à contratação, sem enrolação." },
];

export function Testimonials() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="relative py-32 px-6">
      <SectionHeader kicker="Parede 3D" title="Quem viveu isso" description="Clique num quadro. Ele sai da parede." />

      <div className="mx-auto mt-16 max-w-6xl" style={{ perspective: "1400px" }}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => setActive(i)}
              data-cursor="hover"
              initial={{ opacity: 0, rotateY: -30, z: -100 }}
              whileInView={{ opacity: 1, rotateY: (i % 3 - 1) * 8, z: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ z: 40, rotateY: 0, scale: 1.03 }}
              className="group relative rounded-xl border border-border bg-card/60 p-6 text-left backdrop-blur"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="font-mono text-xs text-neon">"</div>
              <p className="mt-2 text-sm text-foreground/90">{t.quote}</p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0, rotateY: -30 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg rounded-2xl border border-neon/60 bg-card p-10"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <div className="text-5xl text-neon">"</div>
              <p className="mt-4 text-xl leading-relaxed">{testimonials[active].quote}</p>
              <div className="mt-8">
                <div className="font-semibold">{testimonials[active].name}</div>
                <div className="text-sm text-muted-foreground">{testimonials[active].role}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
