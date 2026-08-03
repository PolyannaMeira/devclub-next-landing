import { lazy, type RefObject, Suspense, useLayoutEffect, useRef, useState } from "react";
import { About } from "@/components/About";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { Formations } from "@/components/Formations";
import { Loader } from "@/components/Loader";
import { Mentors } from "@/components/Mentors";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll, useLenisScroll } from "@/components/SmoothScroll";
import { Companies, Stats } from "@/components/Stats";
import { Terminal } from "@/components/Terminal";
import { Testimonials } from "@/components/Testimonials";
import { Timeline } from "@/components/Timeline";

const Hero = lazy(() => import("@/components/Hero").then((m) => ({ default: m.Hero })));
const Planet3D = lazy(() =>
    import("@/components/Planet3D").then((m) => ({ default: m.Planet3D })),
);

function HeroFallback() {
    return <div className="h-screen w-full bg-background" />;
}

function AppInner({ loaderDone, resetScrollRef }: { loaderDone: boolean; resetScrollRef: RefObject<() => void> }) {
    const scrollTo = useLenisScroll();

    // Expose scroll-reset function so the Loader can call it before fading out
    useLayoutEffect(() => {
        resetScrollRef.current = () => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            scrollTo(0, { immediate: true });
        };
    }, [scrollTo, resetScrollRef]);

    useLayoutEffect(() => {
        if (loaderDone) {
            document.documentElement.style.overflow = "";
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            scrollTo(0, { immediate: true });
        }
    }, [loaderDone, scrollTo]);

    return (
        <>
            <Navbar />
            <Cursor />
            <main className="relative pt-16">
                <Suspense fallback={<HeroFallback />}>
                    <Hero />
                </Suspense>
                <Stats />
                <About />
                <Formations />
                <Companies />
                <Mentors />
                <Testimonials />
                <Timeline />
                <Suspense fallback={<div className="h-150" />}>
                    <Planet3D />
                </Suspense>
                <Terminal />
                <Footer />
            </main>
        </>
    );
}

export default function App() {
    const [loaderDone, setLoaderDone] = useState(false);
    const resetScrollRef = useRef<() => void>(() => { });

    return (
        <>
            {!loaderDone && (
                <Loader
                    onExitStart={() => resetScrollRef.current()}
                    onComplete={() => setLoaderDone(true)}
                />
            )}
            <SmoothScroll>
                <AppInner loaderDone={loaderDone} resetScrollRef={resetScrollRef} />
            </SmoothScroll>
        </>
    );
}
