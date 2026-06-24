import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-card-border/50 py-12 mt-20 glass-panel">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center opacity-70">
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
          <span className="font-serif text-xl font-bold text-primary tracking-widest uppercase">
            TimeVault
          </span>
          <p className="text-sm mt-2 text-muted-foreground font-sans italic">
            Preserving the echoes of antiquity.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground font-serif tracking-wider">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/explore" className="hover:text-primary transition-colors">Explore</Link>
          <Link href="/compare" className="hover:text-primary transition-colors">Compare</Link>
        </div>
      </div>
    </footer>
  );
}
