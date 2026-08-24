import React from 'react';
import { Gauge, Settings, ShieldCheck, Cpu, CheckCircle, Disc, Wind, ArrowRight, Sparkles } from 'lucide-react';
import { WORKSHOP_SERVICES } from '../data/workshopData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Gauge className="w-6 h-6" />;
      case 'Wrench':
        return <Settings className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      case 'CheckCircle2':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Disc':
        return <Disc className="w-6 h-6" />;
      case 'Wind':
        return <Wind className="w-6 h-6" />;
      default:
        return <Settings className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-16 md:py-20 px-4 md:px-8 bg-[#F8FAFC] max-w-[1280px] mx-auto w-full" id="servicios">
      {/* Section Header */}
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-orange-100 text-[#F97316] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Servicios de Taller
        </div>
        <h2 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl text-[#0F172A] tracking-tight mb-3">
          ¿Qué necesita tu vehículo?
        </h2>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
          Atendemos todo tipo de vehículos y marcas. Desde el mantenimiento habitual hasta reparaciones mecánicas y diagnosis técnica.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {WORKSHOP_SERVICES.map((service: ServiceItem) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-slate-200/80 hover:border-orange-300 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center mb-4 group-hover:scale-105 group-hover:bg-[#F97316] group-hover:text-white transition-all">
                {getIcon(service.iconName)}
              </div>

              <h3 className="font-display font-bold text-xl text-[#0F172A] mb-2 group-hover:text-[#F97316] transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {service.shortDesc}
              </p>

              {/* What's included */}
              <div className="space-y-2 mb-6 text-xs text-slate-600">
                {service.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={() => onSelectServiceForContact(service.title)}
                className="w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#F97316] hover:text-white hover:bg-[#F97316] py-2.5 px-4 rounded-xl border border-orange-200 hover:border-[#F97316] transition-all cursor-pointer"
              >
                <span>Consultar o pedir cita</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
