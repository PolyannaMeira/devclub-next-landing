import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type Phase = "title" | "phrase" | "exit";

type LoaderProps = {
    onComplete: () => void;
    onExitStart: () => void;
};

const PHRASE = "Você acaba de entrar na maior comunidade de tecnologia do Brasil";
const TYPING_SPEED_MS = 28;
const TITLE_HOLD_MS = 1100;
const TITLE_EXIT_MS = 500;
const PHRASE_HOLD_MS = 800;

function AnimatedDots() {
    return (
        <span className="inline-flex items-end gap-px">
            {[0, 1, 2].map((i) => (
                <motion.span
                    key={i}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                        duration: 0.9,
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: i * 0.18,
                        ease: "easeInOut",
                    }}
                    className="inline-block"
                >
                    .
                </motion.span>
            ))}
        </span>
    );
}

export function Loader({ onComplete, onExitStart }: LoaderProps) {
    const [phase, setPhase] = useState<Phase>("title");
    const [typedCount, setTypedCount] = useState(0);

    const isTypingDone = typedCount >= PHRASE.length;

    useEffect(() => {
        const toPhrase = window.setTimeout(
            () => setPhase("phrase"),
            TITLE_HOLD_MS + TITLE_EXIT_MS,
        );
        return () => window.clearTimeout(toPhrase);
    }, []);

    useEffect(() => {
        if (phase !== "phrase") return;

        const interval = window.setInterval(() => {
            setTypedCount((n) => {
                if (n >= PHRASE.length) {
                    window.clearInterval(interval);
                    return n;
                }
                return n + 1;
            });
        }, TYPING_SPEED_MS);

        return () => window.clearInterval(interval);
    }, [phase]);

    useEffect(() => {
        if (!isTypingDone) return;

        const toExit = window.setTimeout(() => {
            onExitStart();
            setPhase("exit");
            window.setTimeout(onComplete, 700);
        }, PHRASE_HOLD_MS);

        return () => window.clearTimeout(toExit);
    }, [isTypingDone, onComplete, onExitStart]);

    return (
        <AnimatePresence>
            {phase !== "exit" && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="fixed inset-0 z-60 flex flex-col items-center justify-center bg-background"
                >
                    <AnimatePresence mode="wait">
                        {phase === "title" && (
                            <motion.h1
                                key="title"
                                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -16, scale: 1.04 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="font-display text-5xl font-bold tracking-[0.35em] text-neon md:text-7xl"
                            >
                                DEVCLUB
                            </motion.h1>
                        )}

                        {phase === "phrase" && (
                            <motion.p
                                key="phrase"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="max-w-lg px-8 text-center font-mono text-sm text-neon md:text-base"
                            >
                                {PHRASE.slice(0, typedCount)}
                                {!isTypingDone && (
                                    <span className="ml-px inline-block h-[1em] w-0.5 translate-y-0.5 animate-blink bg-neon" />
                                )}
                                {isTypingDone && <AnimatedDots />}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
