import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/Hero";
import { Formations } from "@/components/Formations";
import { Timeline } from "@/components/Timeline";
import { Companies, Stats } from "@/components/Stats";
import { Terminal } from "@/components/Terminal";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <SmoothScroll>
      <Cursor />
      <main className="relative">
        <Hero />
        <Formations />
        <Stats />
        <Companies />
        <Timeline />
        <Terminal />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
