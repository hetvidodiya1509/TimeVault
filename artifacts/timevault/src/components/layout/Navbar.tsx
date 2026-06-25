import { Link, useLocation } from "wouter";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/legends", label: "Legends" },
    { href: "/innovations", label: "Innovations" },
    { href: "/compare", label: "Compare" },
    { href: "/quiz", label: "Trial" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-card-border/50">
      <div className="container mx-auto px-6 md:px-10 h-20 flex items-center">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <span className="font-serif text-2xl font-bold text-primary tracking-widest group-hover:text-primary/80 transition-colors uppercase">
            TimeVault
          </span>
        </Link>
        <div className="ml-auto pl-10 md:pl-16 flex gap-5 md:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-serif tracking-wider text-sm transition-colors hover:text-primary ${
                location === item.href ? "text-primary border-b-2 border-primary" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
