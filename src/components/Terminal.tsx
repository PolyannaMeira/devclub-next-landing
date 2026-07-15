import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { SectionHeader } from "./Formations";

export function Terminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ type: "in" | "out"; text: string }[]>([
    { type: "out", text: "devclub-next v1.0.0 — sistema pronto" },
    { type: "out", text: "digite 'start' para iniciar sua carreira" },
  ]);
  const [unlocked, setUnlocked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 500);
    return () => clearTimeout(t);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    const next: typeof lines = [...lines, { type: "in", text: input }];
    if (cmd === "start") {
      next.push({ type: "out", text: "> conectando..." });
      next.push({ type: "out", text: "> autenticando devcluber..." });
      next.push({ type: "out", text: "> bem-vindo ao DevClub." });
      setUnlocked(true);
    } else if (cmd === "help") {
      next.push({ type: "out", text: "comandos: start, formations, help, clear" });
    } else if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    } else if (cmd === "formations") {
      next.push({ type: "out", text: "IA, FullStack, MBA, Mentorias, Empregabilidade" });
    } else if (cmd) {
      next.push({ type: "out", text: `comando '${cmd}' não reconhecido — tente 'help'` });
    }
    setLines(next);
    setInput("");
  };

  return (
    <section id="terminal" className="relative py-32 px-6">
      <SectionHeader kicker="Terminal" title="Sua carreira em uma linha" description="Nada de botão comum." />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-xl border border-border bg-black/80 font-mono text-sm backdrop-blur"
        style={{ boxShadow: "var(--shadow-glow)" }}
      >
        <div className="flex items-center gap-2 border-b border-border bg-card/60 px-4 py-2">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <div className="ml-3 text-xs text-muted-foreground">~ / devclub / next</div>
        </div>

        <div className="min-h-[280px] p-4 text-neon" onClick={() => inputRef.current?.focus()}>
          {lines.map((l, i) => (
            <div key={i} className={l.type === "in" ? "text-foreground" : "text-neon/90"}>
              {l.type === "in" ? "$ " : ""}{l.text}
            </div>
          ))}
          <form onSubmit={submit} className="mt-1 flex items-center">
            <span className="text-neon">$&nbsp;</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent text-foreground outline-none"
              autoComplete="off"
              spellCheck={false}
            />
            <span className="ml-0.5 inline-block h-4 w-2 bg-neon animate-blink" />
          </form>

          {unlocked && (
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              href="#"
              className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-primary-foreground"
            >
              → abrir matrícula
            </motion.a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
