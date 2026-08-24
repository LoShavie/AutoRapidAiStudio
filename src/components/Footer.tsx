import React from 'react';
import { MapPin, Phone, MessageSquare, Clock } from 'lucide-react';
import { WORKSHOP_CONTACT } from '../data/workshopData';

interface FooterProps {
  onOpenLegal: (type: 'privacidad' | 'aviso' | 'cookies') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="bg-[#0F172A] text-white border-t border-slate-800 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3bzzWN9nwTZ_ZMtUYdSIdfdQ3W1AX_MZZu_mqATD-Y_hfJFXFxTW5Anb29bsn0cCY1RxjlEzAwnd1RF2ZidXd17ZCmoxqpbIurLf_taj8DOTj2nhByIt0nQ6VM9LT_9qNJuT1RAnIkOpiwRhsrZbKPr-uVnR7BehgrXJ2_BY6z-nf5_B9hIvFHrVdVUHhWB15yY-69kHLm_jkyqtpeQS7KYNnNxaabQMRyLT9-eyCiyX9H7-lPSaF"
                alt="Auto Ràpid Manresa"
                className="h-10 w-auto object-contain bg-white/10 p-1 rounded-lg"
              />
              <span className="font-display font-bold text-xl text-white">Auto Ràpid Manresa</span>
            </div>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-xs">
              Taller multimarca de mecánica rápida y general. Atención personalizada, profesionalidad y rapidez en Manresa.
            </p>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wider">
              Servicios del Taller
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Mecánica Rápida (Aceite y Filtros)</a></li>
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Correas de Distribución y Motor</a></li>
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Embragues y Transmisión</a></li>
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Revisión Pre-ITV</a></li>
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Diagnosis de Centralitas</a></li>
              <li><a href="#servicios" className="hover:text-orange-400 transition-colors">Neumáticos y Paralelo</a></li>
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div>
            <h4 className="font-display font-bold text-sm text-white mb-3 uppercase tracking-wider">
              Contacto Taller
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <span>{WORKSHOP_CONTACT.addressLine1}, {WORKSHOP_CONTACT.city}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                <a href={`tel:${WORKSHOP_CONTACT.phoneRaw}`} className="hover:text-white font-semibold">
                  {WORKSHOP_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>{WORKSHOP_CONTACT.hoursWeekday}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick WhatsApp Chat */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Atención Inmediata
            </h4>
            <p className="text-xs text-slate-400">
              ¿Tienes una consulta o avería? Escríbenos directamente por WhatsApp y te atendemos al instante.
            </p>
            <a
              href={`https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent('Hola Auto Ràpid Manresa, necesito información.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors w-full justify-center"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Abrir WhatsApp del Taller</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {WORKSHOP_CONTACT.legalName}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => onOpenLegal('privacidad')}
              className="hover:text-orange-400 underline transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <button
              onClick={() => onOpenLegal('aviso')}
              className="hover:text-orange-400 underline transition-colors cursor-pointer"
            >
              Aviso Legal
            </button>
            <button
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-orange-400 underline transition-colors cursor-pointer"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
