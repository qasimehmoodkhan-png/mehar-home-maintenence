import { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import MeharLogo from "./MeharLogo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-navy/95 backdrop-blur-xl border-b border-gold/20 shadow-lg shadow-navy/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <MeharLogo variant="emblem" className="h-12 w-12 drop-shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" />
          <div className="leading-none hidden sm:block">
            <div className="text-white font-display text-lg font-semibold tracking-tight leading-tight">
              Mehar <span className="text-gold">Home</span>
            </div>
            <div className="text-[10px] text-gold/90 tracking-[0.15em] uppercase font-medium mt-0.5">Maintenance</div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-gold text-sm font-medium transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-gold after:transition-all after:duration-300 after:rounded-full"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/923167085236"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy-deep font-semibold text-sm px-4 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-gold/20 hover:shadow-gold/40 hover:-translate-y-0.5"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            WhatsApp
          </a>
          <a
            href="tel:+923167085236"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-medium text-sm px-4 py-2.5 rounded-full transition-all"
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2 hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-deep border-t border-gold/10 shadow-2xl shadow-black/30 animate-in slide-in-from-top-4 duration-300">
          <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/90 hover:text-gold hover:bg-white/5 px-3 py-3 rounded-xl font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
              <a
                href="https://wa.me/923167085236"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-gold text-navy-deep font-bold py-3 rounded-full"
              >
                WhatsApp
              </a>
              <a
                href="tel:+923167085236"
                className="flex-1 text-center bg-white/10 text-white font-bold py-3 rounded-full border border-white/20"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
