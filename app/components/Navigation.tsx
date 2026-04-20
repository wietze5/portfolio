"use client";

const links = [
  { label: "Over mij", href: "over-mij" },
  { label: "Skills", href: "skills" },
  { label: "Projecten", href: "projecten" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    inline: "start",
    block: "nearest",
  });
}

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] backdrop-blur-md bg-[#080808]/70">
      <nav className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo("hero")}
          className="font-mono text-sm text-white/40 hover:text-white transition-colors duration-300 tracking-widest uppercase"
        >
          WH
        </button>

        <ul className="flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="text-sm text-white/40 hover:text-white transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
