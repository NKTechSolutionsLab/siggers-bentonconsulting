
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Our Approach", href: "#approach" },
  { name: "Leadership", href: "#founder" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#172F3B]/95 shadow-lg shadow-black/5 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10 lg:px-16">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex flex-col"
        >
          <span className="text-lg font-semibold tracking-[0.12em] text-white md:text-xl">
            SIGGERS-BENTON
          </span>

          <span className="mt-1 text-[9px] font-medium tracking-[0.4em] text-[#9CBAC2]">
            CONSULTING
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-[12px] font-medium tracking-[0.08em] text-white/80 transition-colors duration-300 hover:text-[#A6A0FF]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-3 bg-[#172F3B] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#8580E8] border-green-950 border-[1px] lg:inline-flex"
        >
          Let's Chat
          <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#172F3B] transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "max-h-[450px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-5">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-4 text-sm font-medium tracking-wide text-white/85 transition-colors hover:text-[#A6A0FF]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-3 bg-[#76A3AC] px-5 py-4 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#8580E8]"
          >
            Let's Chat
            <ArrowUpRight size={16} />
          </a>

        </div>
      </div>

    </header>
  );
}

export default Navbar;
