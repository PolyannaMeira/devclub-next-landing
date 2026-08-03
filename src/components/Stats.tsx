import { useState } from "react";
import { motion } from "framer-motion";
import { companies, stats } from "@/content/landingContent";
import type { Company } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Stats() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card/40 p-6 text-center backdrop-blur"
            >
              <div className="text-3xl font-bold text-gradient md:text-5xl">{item.n}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanyCard({ company }: { company: Company }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div data-cursor="hover" className="group flex items-center justify-center px-6">
      {!imgFailed ? (
        <img
          src={company.logo}
          alt={company.name}
          onError={() => setImgFailed(true)}
          className="h-10 w-auto max-w-30 object-contain opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : (
        <span className="font-display text-lg font-bold text-foreground/40 transition-colors group-hover:text-foreground/80">
          {company.name}
        </span>
      )}
    </div>
  );
}

export function Companies() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      <SectionHeader title="Onde nossos devs estão" />
      <div className="relative mt-16 flex gap-8 overflow-hidden mask-[linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <motion.div
          className="flex shrink-0 gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...companies, ...companies].map((company, index) => (
            <CompanyCard key={`${company.name}-${index}`} company={company} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
