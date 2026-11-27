import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    CLINIC_INFO.whatsappMessage
  )}`;

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Trajetória & Portfólio", href: "#trajetoria" },
    { label: "O Espaço", href: "#localizacao" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#5C6B50]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/images/logo-elaine.png"
            alt="Elaine Usberti Espaço Personal"
            className="h-14 w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#3E4A36] hover:text-[#5C6B50] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5C6B50] hover:bg-[#3E4A36] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all shadow-sm"
          >
            <Phone className="w-4 h-4" />
            Agendar Avaliação
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[#3E4A36]"
          aria-label="Abrir menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#F6F3EC] border-b border-[#5C6B50]/15 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-[#3E4A36]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#5C6B50] text-white text-sm font-medium px-5 py-3 rounded-full"
          >
            <Phone className="w-4 h-4" />
            Agendar pelo WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}