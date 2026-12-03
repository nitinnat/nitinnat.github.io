import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">404 · Page not found</p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-8xl">Nothing here.</h1>
        <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground">
          The page you were looking for has moved or never existed.
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.16em]">
          <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">← Back to home</Link>
          <Link href="/blog" className="text-muted-foreground transition-colors hover:text-foreground">Read the writing →</Link>
        </div>
      </div>
    </div>
  );
}
