import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { testimonials } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Testimonials() {
  const [active, setActive] = useState<number | null>(null);
  const selectedTestimonial = active !== null ? testimonials[active] : null;

  return (
    <section id="testimonials" className="relative px-6 py-32">
      <SectionHeader title="Quem viveu isso" description="Alunos de todo o Brasil mudaram de vida com o DevClub." />

      <div className="mx-auto mt-16 max-w-6xl" style={{ perspective: "1400px" }}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.button
              key={testimonial.name}
              onClick={() => setActive(index)}
              data-cursor="hover"
              initial={{ opacity: 0, rotateY: -30, z: -100 }}
              whileInView={{ opacity: 1, rotateY: (index % 3 - 1) * 8, z: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.6 }}
              whileHover={{ z: 40, rotateY: 0, scale: 1.03 }}
              className="group relative rounded-xl border border-border bg-card/60 p-6 text-left backdrop-blur"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="font-mono text-xs text-neon">"</div>
              <p className="mt-2 text-sm text-foreground/90">{testimonial.quote}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedTestimonial && (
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
              onClick={(event) => event.stopPropagation()}
              className="max-w-lg rounded-2xl border border-neon/60 bg-card p-10"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <div className="text-5xl text-neon">"</div>
              <p className="mt-4 text-xl leading-relaxed">{selectedTestimonial.quote}</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={selectedTestimonial.avatar} alt={selectedTestimonial.name} className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{selectedTestimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedTestimonial.role}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
