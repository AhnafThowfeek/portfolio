export function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} Ahnaf Thowfeek. All rights reserved.</p>
        <p className="font-mono">Colombo, Sri Lanka · Built with Next.js</p>
      </div>
    </footer>
  );
}
