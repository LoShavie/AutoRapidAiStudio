import React from 'react';
import { X, ShieldCheck, FileText, Cookie } from 'lucide-react';
import { WORKSHOP_CONTACT } from '../data/workshopData';

interface LegalModalProps {
  type: 'privacidad' | 'aviso' | 'cookies' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {type === 'privacidad' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <div className="flex items-center gap-2 text-[#F97316] font-bold uppercase tracking-wider text-xs">
              <ShieldCheck className="w-4 h-4" />
              Política de Privacidad
            </div>
            <h3 className="font-display font-bold text-2xl text-[#0F172A]">
              Protección de Datos Personales (RGPD)
            </h3>
            <p>
              En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), te informamos que los datos facilitados a través de los formularios de cita y contacto serán tratados por <strong>{WORKSHOP_CONTACT.legalName}</strong> con CIF B-08242000 y domicilio en {WORKSHOP_CONTACT.addressLine1}, {WORKSHOP_CONTACT.city}.
            </p>
            <h4 className="font-bold text-sm text-[#0F172A]">Finalidad del tratamiento</h4>
            <p>
              Gestionar la solicitud de cita previa para el taller mecánico, confeccionar presupuestos, comunicar el estado de la reparación de tu vehículo y resolver dudas vía WhatsApp o telefónica.
            </p>
            <h4 className="font-bold text-sm text-[#0F172A]">Derechos del usuario</h4>
            <p>
              Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y portabilidad enviando un correo a <strong>{WORKSHOP_CONTACT.email}</strong> acompañado de tu documento de identidad.
            </p>
          </div>
        )}

        {type === 'aviso' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <div className="flex items-center gap-2 text-[#F97316] font-bold uppercase tracking-wider text-xs">
              <FileText className="w-4 h-4" />
              Aviso Legal
            </div>
            <h3 className="font-display font-bold text-2xl text-[#0F172A]">
              Aviso Legal e Información Corporativa
            </h3>
            <p>
              <strong>Titular:</strong> {WORKSHOP_CONTACT.legalName}
              <br />
              <strong>Dirección:</strong> {WORKSHOP_CONTACT.addressLine1}, {WORKSHOP_CONTACT.city}
              <br />
              <strong>Teléfono:</strong> {WORKSHOP_CONTACT.phone}
              <br />
              <strong>Email:</strong> {WORKSHOP_CONTACT.email}
            </p>
            <h4 className="font-bold text-sm text-[#0F172A]">Garantía legal del taller</h4>
            <p>
              Todas las reparaciones realizadas en Auto Ràpid Manresa están amparadas por la legislación vigente de talleres mecánicos en Cataluña, disponiendo de garantía mínima de 1 año en piezas nuevas y 3 meses o 2.000 km en mano de obra.
            </p>
          </div>
        )}

        {type === 'cookies' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <div className="flex items-center gap-2 text-[#F97316] font-bold uppercase tracking-wider text-xs">
              <Cookie className="w-4 h-4" />
              Política de Cookies
            </div>
            <h3 className="font-display font-bold text-2xl text-[#0F172A]">
              Uso de Cookies y Almacenamiento Local
            </h3>
            <p>
              Este sitio web utiliza cookies técnicas estrictamente necesarias para el correcto funcionamiento de la plataforma de reservas, almacenamiento temporal de tus preferencias y seguimiento de matrículas en taller.
            </p>
            <p>
              No compartimos datos con redes publicitarias de terceros sin tu consentimiento expreso.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#0F172A] text-white font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Entendido y Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
