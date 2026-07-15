import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ClientOnly } from "@/components/ClientOnly";
import { Formations } from "@/components/Formations";
import { Timeline } from "@/components/Timeline";
import { Companies, Stats } from "@/components/Stats";
import { Terminal } from "@/components/Terminal";
import { Footer } from "@/components/Footer";
import { Mentors } from "@/components/Mentors";
import { Testimonials } from "@/components/Testimonials";

const Hero = lazy(() => import("@/components/Hero").then((m) => ({ default: m.Hero })));
const Planet3D = lazy(() => import("@/components/Planet3D").then((m) => ({ default: m.Planet3D })));

export const Route = createFileRoute("/")({
  component: Home,
});

function HeroFallback() {
  return <div className="h-screen w-full bg-background" />;
}

function Home() {
  return (
    <SmoothScroll>
      <ClientOnly>
        <Cursor />
      </ClientOnly>
      <main className="relative">
        <ClientOnly fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <Hero />
          </Suspense>
        </ClientOnly>
        <Formations />
        <ClientOnly fallback={<div className="h-[600px]" />}>
          <Suspense fallback={<div className="h-[600px]" />}>
            <Planet3D />
          </Suspense>
        </ClientOnly>
        <Stats />
        <Mentors />
        <Companies />
        <Timeline />
        <Testimonials />
        <Terminal />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
