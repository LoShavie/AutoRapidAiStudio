import React from 'react';
import { Star, Clock, MessageSquare, ShieldCheck, CheckCircle2, Zap, PhoneCall, MapPin } from 'lucide-react';
import { WORKSHOP_CONTACT } from '../data/workshopData';

interface HeroProps {
  onScrollToContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToContact }) => {
  return (
    <section className="relative w-full min-h-[500px] lg:min-h-[560px] flex items-center justify-center overflow-hidden bg-[#0F172A]">
      {/* Background Image with Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWwD32YKPsPwixFCwPRc1KpmJaorOrPkIoCskoxA78BMuNdQrx5u9H9kltkLvaCaMTWkyoGXRiCPzfrq-u-lCYcqiodGP_y38hq5SspO0mFMZb5F0pB7YQ602MlIk3BmJ7bEd8aXXxGvqQZhvtSdmQzXCkEVq5PutOJ1-hUNtDIMDssHnxaoAafktGzDDZQbtEt4miEEGeb9kddWhKHz0ZEHFz4fhAqQsWp9oAbJjncTD7uZuN1nMs"
          alt="Interior de taller mecánico Auto Ràpid Manresa"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-[#0F172A]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Column */}
        <div className="flex-1 text-white flex flex-col items-start gap-5 max-w-2xl">
          {/* Trust Badges */}
          <div className="flex flex-wrap gap-2.5 items-center">
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-sm">
              <Star className="w-4 h-4 text-[#F97316] fill-[#F97316]" />
              <span className="font-semibold text-xs tracking-wide text-white">4.8 en Google Reviews (+200 opiniones)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-sm">
              <Clock className="w-4 h-4 text-[#F97316]" />
              <span className="font-semibold text-xs tracking-wide text-white">L-V: 08:30 a 20:00 h</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-[1.15] text-white tracking-tight">
            Tu taller multimarca y{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-orange-400">
              mecánica rápida
            </span>{' '}
            en Manresa
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Mantenimiento preventivo, diagnosis electrónica, pre-ITV y reparación de averías mecánicas. Contacta directamente con nuestros mecánicos para cualquier consulta o cita previa.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-2">
            <button
              onClick={onScrollToContact}
              className="inline-flex items-center justify-center bg-[#F97316] hover:bg-orange-600 active:scale-[0.98] text-white font-bold text-base px-7 py-3.5 rounded-xl shadow-lg hover:shadow-orange-500/20 transition-all text-center min-h-[48px] cursor-pointer"
            >
              Pedir Cita o Información
            </button>

            <a
              href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white hover:text-[#0F172A] border border-white/30 text-white font-semibold text-base px-6 py-3.5 rounded-xl backdrop-blur-sm transition-all text-center min-h-[48px] gap-2 group"
            >
              <PhoneCall className="w-4 h-4 text-[#F97316] group-hover:text-[#0F172A] transition-colors" />
              <span>{WORKSHOP_CONTACT.phone}</span>
            </a>

            <a
              href={`https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent('Hola Auto Ràpid Manresa, me gustaría consultar una duda sobre mi vehículo.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-base px-6 py-3.5 rounded-xl transition-all text-center min-h-[48px] gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Trust bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-2 gap-x-4 pt-4 border-t border-white/15 w-full text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Atención rápida y honesta</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Todas las marcas y modelos</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-orange-400 shrink-0" />
              <span>Servicio en el mismo día</span>
            </div>
          </div>
        </div>

        {/* Right Info Box */}
        <div className="w-full lg:w-80 bg-slate-900/80 backdrop-blur-xl border border-white/15 p-6 rounded-2xl shadow-xl text-white">
          <h3 className="font-display font-bold text-base text-white mb-4 pb-3 border-b border-white/10 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#F97316]" />
            <span>Auto Ràpid Manresa</span>
          </h3>

          <div className="space-y-3.5 text-sm">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase">Dirección</p>
              <p className="text-slate-100 font-semibold">{WORKSHOP_CONTACT.addressLine1}</p>
              <p className="text-slate-300 text-xs">{WORKSHOP_CONTACT.city}</p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-medium uppercase">Horario de atención</p>
              <p className="text-slate-100 font-semibold">{WORKSHOP_CONTACT.hoursWeekday}</p>
              <p className="text-slate-300 text-xs">{WORKSHOP_CONTACT.hoursSaturday}</p>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-medium uppercase">Teléfono de contacto</p>
              <a
                href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
                className="text-[#F97316] font-bold text-base hover:underline block"
              >
                {WORKSHOP_CONTACT.phone}
              </a>
            </div>
          </div>

          <button
            onClick={onScrollToContact}
            className="w-full mt-5 bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs py-3 rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Ver mapa y formulario</span>
            <span>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
};
