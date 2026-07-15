import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<"default" | "hover" | "button">("default");

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", move);

    let raf = 0;
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("button, a, [role=button]")) setVariant("button");
      else if (t.closest("[data-cursor=hover]")) setVariant("hover");
      else setVariant("default");
    };
    window.addEventListener("mouseover", over);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  const size = variant === "hover" ? 80 : variant === "button" ? 56 : 32;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--neon)", boxShadow: "0 0 12px var(--neon)" }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block transition-[width,height,background-color,border-color] duration-200"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: `1px solid ${variant === "button" ? "var(--neon-alt)" : "var(--neon)"}`,
          backgroundColor: variant === "hover" ? "oklch(0.85 0.22 145 / 0.1)" : "transparent",
          mixBlendMode: "difference",
        }}
      />
    </>
  );
}
