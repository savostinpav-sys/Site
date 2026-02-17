import Link from "next/link";

const navLinks = [
  { href: "/about", label: "О конференции" },
  { href: "/speakers", label: "Спикеры" },
  { href: "/program", label: "Программа" },
  { href: "/register", label: "Регистрация" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/70 bg-navy/95 backdrop-blur">
      <div className="section flex h-16 items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-wide text-white">
          itleadconf.ru
        </Link>
        <nav className="flex items-center gap-5 text-sm text-slate-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
