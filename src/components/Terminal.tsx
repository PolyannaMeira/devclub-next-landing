import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { terminalInitialLines, whatsappUrl } from "@/content/landingContent";
import { SectionHeader } from "./SectionHeader";

export function Terminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState(terminalInitialLines);
  const [unlocked, setUnlocked] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 500);
    return () => window.clearTimeout(timer);
  }, []);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    const next = [...lines, { type: "in" as const, text: input }];

    if (command === "start") {
      next.push({ type: "out", text: "> conectando..." });
      next.push({ type: "out", text: "> autenticando devcluber..." });
      next.push({ type: "out", text: "> bem-vindo ao DevClub." });
      setUnlocked(true);
    } else if (command === "help") {
      next.push({ type: "out", text: "comandos: start, formations, help, clear" });
    } else if (command === "clear") {
      setLines([]);
      setInput("");
      return;
    } else if (command === "formations") {
      next.push({ type: "out", text: "IA, FullStack, MBA, Mentorias, Empregabilidade" });
    } else if (command) {
      next.push({ type: "out", text: `comando '${command}' não reconhecido — tente 'help'` });
    }

    setLines(next);
    setInput("");
  };

  return (
    <section id="terminal" className="relative px-6 py-32">
      <SectionHeader title="Sua carreira em uma linha" />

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
          <div className="ml-3 text-xs text-muted-foreground">~ / devclub</div>
        </div>

        <div className="min-h-[280px] p-4 text-neon" onClick={() => inputRef.current?.focus()}>
          {lines.map((line, index) => (
            <div key={`${line.type}-${index}`} className={line.type === "in" ? "text-foreground" : "text-neon/90"}>
              {line.type === "in" ? "$ " : ""}
              {line.text}
            </div>
          ))}
          <form onSubmit={submit} className="mt-1 flex items-center">
            <span className="text-neon">$&nbsp;</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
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
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-90"
            >
              → abrir matrícula
            </motion.a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
