import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Phone, Clock } from 'lucide-react';
import { WORKSHOP_CONTACT } from '../data/workshopData';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickTopics = [
    'Quiero pedir cita para mecánica rápida (aceite/filtros/frenos)',
    'Tengo un testigo o ruido extraño en el coche',
    'Consultar presupuesto de neumáticos o distribución',
    '¿Tenéis disponibilidad para hoy?'
  ];

  const handleSend = (text: string) => {
    const message = text || 'Hola Auto Ràpid Manresa, me gustaría hacer una consulta sobre mi vehículo.';
    const url = `https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive Chat Popup Window */}
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#0F172A] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                  <MessageSquare className="w-5 h-5 fill-white" />
                </div>
                <span className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0F172A] absolute bottom-0 right-0"></span>
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">Auto Ràpid Manresa</p>
                <p className="text-[11px] text-emerald-400 font-medium">Asesor del taller en línea</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200/80 text-xs text-slate-800 leading-relaxed">
              👋 ¡Hola! ¿En qué podemos ayudarte hoy con tu vehículo? Elige un tema rápido o escríbenos directamente:
            </div>

            {/* Quick Chips */}
            <div className="space-y-1.5 pt-1">
              {quickTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(topic)}
                  className="w-full text-left text-xs font-medium bg-white hover:bg-orange-50 hover:text-[#F97316] hover:border-orange-300 text-slate-700 p-2.5 rounded-xl border border-slate-200 transition-all flex items-center justify-between cursor-pointer"
                >
                  <span className="line-clamp-1">{topic}</span>
                  <span className="text-[#F97316] font-bold text-xs ml-1">→</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && customMsg.trim()) {
                  handleSend(customMsg);
                }
              }}
              placeholder="Escribe tu consulta aquí..."
              className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#25D366]"
            />
            <button
              onClick={() => handleSend(customMsg)}
              className="bg-[#25D366] hover:bg-emerald-600 text-white p-2 rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0"
              aria-label="Enviar por WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border-2 border-white"
        aria-label="Abrir chat de WhatsApp del taller"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="hidden sm:inline font-bold text-xs pr-1">WhatsApp Taller</span>
        <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
      </button>
    </div>
  );
};
