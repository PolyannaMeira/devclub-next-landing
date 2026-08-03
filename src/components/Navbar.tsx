import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/content/landingContent";
import { useLenisScroll } from "./SmoothScroll";

const NAV_LINKS = [
    { label: "Home", href: "#" },
    { label: "Sobre", href: "#about" },
    { label: "Formações", href: "#formations" },
    { label: "Nossos Mentores", href: "#mentors" },
    { label: "Nossos Alunos", href: "#testimonials" },
] as const;


const LOGO_PIXELS = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
    [0, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 0, 0, 1, 0],
    [1, 0, 1, 1, 0, 0, 1],
    [1, 1, 1, 0, 0, 1, 0],
];

function PixelLogo() {
    const px = 5;
    const gap = 1;
    const total = LOGO_PIXELS[0].length * (px + gap) - gap;

    return (
        <svg width={total} height={total} viewBox={`0 0 ${total} ${total}`} aria-label="DevClub">
            {LOGO_PIXELS.flatMap((row, y) =>
                row.map((on, x) =>
                    on ? (
                        <rect
                            key={`${x}-${y}`}
                            x={x * (px + gap)}
                            y={y * (px + gap)}
                            width={px}
                            height={px}
                            fill="var(--neon)"
                        />
                    ) : null,
                ),
            )}
        </svg>
    );
}

export function Navbar() {
    const scrollTo = useLenisScroll();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // close menu on resize to desktop
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setMenuOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    function handleLink(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
        e.preventDefault();
        setMenuOpen(false);
        if (href === "#") {
            scrollTo(0);
        } else {
            scrollTo(href);
        }
    }

    return (
        <>
            <header
                className="fixed inset-x-0 top-0 z-40 transition-all duration-300"
                style={{
                    background: scrolled
                        ? "oklch(0.06 0.015 260 / 0.85)"
                        : "oklch(0.06 0.015 260 / 0.6)",
                    backdropFilter: "blur(16px)",
                    borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
                }}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    <a
                        href="#"
                        onClick={(e) => handleLink(e, "#")}
                        className="flex shrink-0 items-center gap-2"
                        data-cursor="hover"
                    >
                        <PixelLogo />
                    </a>

                    <nav className="hidden items-center gap-1 md:flex">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={(e) => handleLink(e, link.href)}
                                data-cursor="hover"
                                className="rounded-md px-3 py-1.5 text-sm text-foreground/70 transition-colors hover:text-neon"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="hover"
                            className="hidden items-center gap-2 rounded-full bg-neon px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 md:flex"
                            style={{ boxShadow: "var(--shadow-glow)" }}
                        >
                            <span>→</span> Matricule-se
                        </a>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((v) => !v)}
                            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-border md:hidden"
                            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                        >
                            <motion.span
                                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                className="block h-px w-5 bg-foreground origin-center"
                            />
                            <motion.span
                                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                                className="block h-px w-5 bg-foreground"
                            />
                            <motion.span
                                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                                className="block h-px w-5 bg-foreground origin-center"
                            />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-x-0 top-16 z-30 border-b border-border px-6 py-4 md:hidden"
                        style={{ background: "oklch(0.06 0.015 260 / 0.95)", backdropFilter: "blur(16px)" }}
                    >
                        <nav className="flex flex-col gap-1">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={(e) => handleLink(e, link.href)}
                                    className="rounded-md px-3 py-2.5 text-sm text-foreground/80 transition-colors hover:bg-card hover:text-neon"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-neon py-3 text-sm font-semibold text-primary-foreground"
                            >
                                <span>→</span> Matricule-se
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
