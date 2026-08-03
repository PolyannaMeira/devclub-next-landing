import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const PERSONAS = [
    {
        tag: "// zero.to.dev",
        title: "Quer começar do zero",
        desc: "Aprenda do jeito certo, sem experiência prévia. Você começa pelos fundamentos e evolui passo a passo até estar pronto para o mercado.",
    },
    {
        tag: "// specialist",
        title: "Quer se especializar",
        desc: "Aprofunde seus conhecimentos com formações completas em Front-end, Back-end, Full Stack e Mobile, usando as tecnologias mais exigidas pelas empresas.",
    },
    {
        tag: "// ai.engineer",
        title: "Quer evoluir com IA",
        desc: "MBA em Inteligência Artificial com certificações internacionais e reconhecimento pelo MEC, para quem busca diferenciação e crescimento acelerado.",
    },
];

const METRICS = [
    { value: "+1.000", label: "aulas gravadas" },
    { value: "+1.100h", label: "de conteúdo" },
    { value: "+100", label: "projetos reais" },
    { value: "7 dias", label: "de garantia" },
];

const SALARIES = [
    {
        level: "Júnior",
        range: "R$ 4k – R$ 6k",
        color: "from-emerald-400/20 to-cyan-500/5",
        border: "border-emerald-400/30",
    },
    {
        level: "Pleno",
        range: "R$ 8k – R$ 12k",
        color: "from-neon/20 to-neon/5",
        border: "border-neon/40",
        highlight: true,
    },
    {
        level: "Sênior",
        range: "+R$ 12k / ∞",
        color: "from-purple-400/20 to-fuchsia-500/5",
        border: "border-purple-400/30",
    },
];

const FEATURES = [
    "Suporte vitalício",
    "Mentorias ao vivo",
    "Certificado reconhecido",
    "Comunidade ativa 24/7",
    "Conteúdo sempre atualizado",
    "MBA reconhecido pelo MEC",
    "Acesso imediato após inscrição",
    "Aprenda no seu ritmo",
];

const fadeUp = {
    hidden: { opacity: 0, y: 36 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.55 },
    }),
};

export function About() {
    return (
        <section id="about" className="relative space-y-32 px-6 py-32">

            <div className="mx-auto max-w-6xl">
                <SectionHeader
                    title="Independente do seu nível"
                    description="O DevClub foi criado para quem quer entrar, crescer ou se consolidar no mercado de tecnologia."
                />

                <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {PERSONAS.map((p, i) => (
                        <motion.div
                            key={p.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            variants={fadeUp}
                            className="relative overflow-hidden rounded-2xl border border-border bg-card/40 p-8 backdrop-blur"
                        >
                            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-neon">
                                {p.tag}
                            </div>
                            <h3 className="text-xl font-bold">{p.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-5xl">
                <SectionHeader
                    title="O que você tem acesso"
                    description="Uma jornada completa, do fundamento à atuação profissional."
                />

                <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {METRICS.map((m, i) => (
                        <motion.div
                            key={m.label}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            className="rounded-xl border border-border bg-card/40 p-6 text-center backdrop-blur"
                        >
                            <div className="text-3xl font-bold text-gradient md:text-4xl">{m.value}</div>
                            <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                                {m.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {FEATURES.map((f, i) => (
                        <motion.div
                            key={f}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            className="flex items-center gap-2 rounded-lg border border-border bg-card/30 px-4 py-3 text-sm"
                        >
                            <span className="text-neon">✓</span>
                            <span className="text-foreground/80">{f}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-4xl">
                <SectionHeader
                    title="Média salarial de um programador"
                    description="A área de Desenvolvimento oferece excelentes oportunidades e salários altos."
                />

                <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {SALARIES.map((s, i) => (
                        <motion.div
                            key={s.level}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            className={`relative overflow-hidden rounded-2xl border ${s.border} bg-linear-to-br ${s.color} p-8 text-center backdrop-blur`}
                            style={s.highlight ? { boxShadow: "var(--shadow-glow)" } : undefined}
                        >
                            {s.highlight && (
                                <div className="absolute inset-x-0 top-0 h-px bg-neon opacity-60" />
                            )}
                            <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                                {s.level}
                            </div>
                            <div className="mt-4 text-3xl font-bold text-gradient">{s.range}</div>
                            {s.highlight && (
                                <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-neon">
                                    mais contratado
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <p className="mt-6 text-center font-mono text-[10px] text-muted-foreground">
                    * Valores aproximados — fonte: GlassDoor e LinkedIn. Podem variar por empresa e estado.
                </p>
            </div>
        </section>
    );
}
