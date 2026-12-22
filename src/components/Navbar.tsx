
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
];

function ArrowUpRight() {
  return (
    <svg
      className="h-3.5 w-3.5 text-violet-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/[0.07] bg-[#11101F]/85 shadow-[0_8px_30px_rgba(0,0,0,0.10)] backdrop-blur-2xl"
          : "border-transparent bg-transparent"
      }`}
    >
      {/* MAIN CONTAINER */}
      <div
        className={`mx-auto flex w-full items-center justify-between px-[clamp(24px,4.2vw,72px)] transition-all duration-300 ${
          scrolled ? "h-[68px]" : "h-[76px]"
        }`}
      >
        {/* LOGO */}
        <a
          href="/"
          aria-label="Samiha Sediri - Home"
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-300/20 bg-violet-400/[0.06] text-[13px] font-semibold text-violet-200 transition-all duration-300 group-hover:border-violet-300/40 group-hover:bg-violet-400/10">
            S
          </span>

          <span className="text-[15px] font-semibold tracking-[-0.04em] text-white/95 transition-colors duration-300 group-hover:text-violet-200">
            Samiha Sediri
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium tracking-wide text-white/75 transition-colors duration-300 hover:text-white"
            >
              {link.label}

              <span className="absolute bottom-0 left-0 h-px w-0 bg-violet-300/90 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* CONTACT BUTTON */}
          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/[0.025] px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-violet-300/50 hover:bg-violet-400/[0.09] hover:shadow-[0_0_20px_rgba(167,139,250,0.10)]"
          >
            Let's talk
            <ArrowUpRight />
          </a>
        </nav>

        {/* MOBILE CONTACT */}
        <a
          href="/#contact"
          className="group inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/[0.025] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-violet-300/50 hover:bg-violet-400/[0.09] md:hidden"
        >
          Let's talk
          <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
