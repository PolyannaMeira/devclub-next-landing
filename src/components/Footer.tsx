export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
          devclub // next — {new Date().getFullYear()}
        </div>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <a href="#" className="hover:text-neon">GitHub</a>
          <a href="#" className="hover:text-neon">LinkedIn</a>
          <a href="#" className="hover:text-neon">Discord</a>
          <a href="#" className="hover:text-neon">Contato</a>
        </div>
      </div>
    </footer>
  );
}
