import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Clock, MapPin } from 'lucide-react';
import { WORKSHOP_CONTACT } from '../data/workshopData';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 75;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#0F172A] text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
              <span>{WORKSHOP_CONTACT.addressLine1} - Manresa</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#F97316]" />
              <span>L-V: 08:30 - 20:00 h</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
              className="text-white hover:text-[#F97316] font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F97316]" />
              <span>{WORKSHOP_CONTACT.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 bg-white transition-all duration-200 ${
          scrolled ? 'shadow-md py-2.5' : 'shadow-sm py-3.5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo & Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3bzzWN9nwTZ_ZMtUYdSIdfdQ3W1AX_MZZu_mqATD-Y_hfJFXFxTW5Anb29bsn0cCY1RxjlEzAwnd1RF2ZidXd17ZCmoxqpbIurLf_taj8DOTj2nhByIt0nQ6VM9LT_9qNJuT1RAnIkOpiwRhsrZbKPr-uVnR7BehgrXJ2_BY6z-nf5_B9hIvFHrVdVUHhWB15yY-69kHLm_jkyqtpeQS7KYNnNxaabQMRyLT9-eyCiyX9H7-lPSaF"
              alt="Auto Ràpid Manresa Logo"
              className="h-10 md:h-11 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg md:text-xl text-[#0F172A] tracking-tight leading-none">
                Auto Ràpid <span className="text-[#F97316]">Manresa</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium tracking-wide uppercase mt-0.5">
                Taller Mecánico Multimarca
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('servicios')}
              className="text-sm font-semibold text-slate-700 hover:text-[#F97316] transition-colors cursor-pointer"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-sm font-semibold text-slate-700 hover:text-[#F97316] transition-colors cursor-pointer"
            >
              Contacto & Cita
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-sm font-semibold text-slate-700 hover:text-[#F97316] transition-colors cursor-pointer"
            >
              Dónde Estamos
            </button>
            <button
              onClick={() => scrollToSection('testimonios')}
              className="text-sm font-semibold text-slate-700 hover:text-[#F97316] transition-colors cursor-pointer"
            >
              Opiniones
            </button>
          </nav>

          {/* Direct CTA Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
              className="hidden sm:inline-flex items-center justify-center bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#F97316]" />
              <span>Llamar</span>
            </a>

            <a
              href={`https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent('Hola Auto Ràpid Manresa, me gustaría hacer una consulta sobre mi vehículo.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#F97316] hover:bg-orange-600 text-white font-semibold text-xs md:text-sm px-4 md:px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors ml-1"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('servicios')}
                className="text-left font-semibold text-slate-800 hover:text-[#F97316] py-2 border-b border-slate-100"
              >
                Servicios del Taller
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="text-left font-semibold text-slate-800 hover:text-[#F97316] py-2 border-b border-slate-100"
              >
                Contacto y Cita Previa
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="text-left font-semibold text-slate-800 hover:text-[#F97316] py-2 border-b border-slate-100"
              >
                Dónde Estamos y Horarios
              </button>
              <button
                onClick={() => scrollToSection('testimonios')}
                className="text-left font-semibold text-slate-800 hover:text-[#F97316] py-2 border-b border-slate-100"
              >
                Opiniones de Clientes
              </button>

              <div className="pt-3 flex flex-col gap-2">
                <a
                  href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
                  className="w-full bg-[#0F172A] text-white font-semibold py-3 rounded-xl text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#F97316]" />
                  Llamar: {WORKSHOP_CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
