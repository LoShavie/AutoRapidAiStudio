import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Clock, Send, CheckCircle2, Navigation, Mail, Car, Calendar } from 'lucide-react';
import { WORKSHOP_CONTACT, WORKSHOP_SERVICES } from '../data/workshopData';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    serviceType: 'Mecánica Rápida',
    message: '',
    preferredDate: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getWhatsAppMessageText = () => {
    let msg = `¡Hola Auto Ràpid Manresa! Me gustaría solicitar una cita previa para mi vehículo:\n\n`;
    msg += `👤 *Nombre:* ${formData.name}\n`;
    msg += `📞 *Teléfono de contacto:* ${formData.phone}\n`;
    if (formData.email) {
      msg += `📧 *Email:* ${formData.email}\n`;
    }
    msg += `🚗 *Vehículo:* ${formData.vehicle ? formData.vehicle : 'No especificado'}\n`;
    msg += `🔧 *Servicio solicitado:* ${formData.serviceType}\n`;
    msg += `📅 *Fecha preferida:* ${formData.preferredDate ? formData.preferredDate : 'Lo antes posible'}\n`;
    if (formData.message) {
      msg += `💬 *Observaciones:* ${formData.message}\n`;
    }
    return msg;
  };

  const getWhatsAppUrl = () => {
    return `https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent(getWhatsAppMessageText())}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);
    
    // Generate WhatsApp link and trigger redirection
    const whatsappUrl = getWhatsAppUrl();
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section className="py-16 md:py-20 px-4 md:px-8 max-w-[1280px] mx-auto w-full" id="contacto">
      {/* Header */}
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-orange-100 text-[#F97316] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <Phone className="w-3.5 h-3.5" />
          Contacto & Cita Previa
        </div>
        <h2 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl text-[#0F172A] tracking-tight mb-3">
          Estamos a tu disposición
        </h2>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed">
          Ponte en contacto con nuestro equipo por teléfono, WhatsApp o enviando el formulario para cualquier consulta o para pedir cita.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Contact & Appointment Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <h3 className="font-display font-bold text-xl text-[#0F172A] mb-1">
            Envíanos un mensaje o solicita cita
          </h3>
          <p className="text-xs md:text-sm text-slate-500 mb-6">
            Te responderemos con la mayor brevedad posible para confirmar tu solicitud.
          </p>

          {submitted ? (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-6 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-[#0F172A]">
                  ¡Solicitud de cita preparada!
                </h4>
                <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
                  Se ha generado el mensaje de WhatsApp para el taller con los datos de <strong className="text-slate-800">{formData.name}</strong> ({formData.phone}).
                </p>
              </div>

              {/* Message preview snippet */}
              <div className="bg-white rounded-xl p-3.5 border border-emerald-200 text-left text-xs text-slate-700 whitespace-pre-line font-mono max-w-md mx-auto shadow-inner">
                {getWhatsAppMessageText()}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Abrir WhatsApp con Auto Ràpid</span>
                </a>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      vehicle: '',
                      serviceType: 'Mecánica Rápida',
                      message: '',
                      preferredDate: ''
                    });
                  }}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 py-2.5 px-4 rounded-xl border border-slate-300 transition-colors cursor-pointer"
                >
                  Modificar o nueva cita
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Nombre y Apellidos *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ej. Juan García"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Ej. 612 34 56 78"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Car className="w-3.5 h-3.5 text-slate-500" />
                    <span>Vehículo (Modelo o Matrícula)</span>
                  </label>
                  <input
                    type="text"
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleChange}
                    placeholder="Ej. Seat León / 1234 ABC"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Servicio o Motivo de Consulta
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent bg-white transition-all"
                  >
                    {WORKSHOP_SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Consulta General">Consulta General / Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>Fecha preferida (Opcional)</span>
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                    <span>Email (Opcional)</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nombre@ejemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  ¿Qué le ocurre a tu coche o qué necesitas?
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos brevemente si escuchas algún ruido, testigo en cuadro o trabajo que deseas realizar..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#25D366] hover:bg-emerald-600 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70 text-base"
              >
                {loading ? (
                  <span>Generando mensaje de WhatsApp...</span>
                ) : (
                  <>
                    <MessageSquare className="w-5 h-5 fill-white" />
                    <span>Solicitar Cita por WhatsApp</span>
                  </>
                )}
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                Al enviar el formulario, se abrirá WhatsApp con el mensaje estructurado listo para enviar al taller.
              </p>
            </form>
          )}
        </div>

        {/* Right Column: Direct Contact Details & Map */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Contact Box */}
          <div className="bg-[#0F172A] text-white rounded-2xl p-6 md:p-7 shadow-sm border border-slate-800">
            <h3 className="font-display font-bold text-lg text-white mb-4 pb-3 border-b border-slate-800">
              Datos Directos del Taller
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Llámanos directamente</p>
                  <a
                    href={`tel:${WORKSHOP_CONTACT.phoneRaw}`}
                    className="text-white hover:text-[#F97316] font-bold text-base transition-colors"
                  >
                    {WORKSHOP_CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4 fill-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">WhatsApp</p>
                  <a
                    href={`https://wa.me/${WORKSHOP_CONTACT.whatsappNumber}?text=${encodeURIComponent('Hola Auto Ràpid Manresa, me gustaría consultar una duda sobre mi vehículo.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline font-bold text-base"
                  >
                    {WORKSHOP_CONTACT.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Dirección</p>
                  <p className="text-white font-medium">{WORKSHOP_CONTACT.addressLine1}</p>
                  <p className="text-slate-400 text-xs">{WORKSHOP_CONTACT.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-[#F97316] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Horario del Taller</p>
                  <p className="text-white font-medium">{WORKSHOP_CONTACT.hoursWeekday}</p>
                  <p className="text-slate-300 text-xs">{WORKSHOP_CONTACT.hoursSaturday}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <a
                href={WORKSHOP_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white hover:text-[#0F172A] text-white font-semibold text-xs md:text-sm py-3 px-4 rounded-xl border border-white/20 transition-all"
              >
                <Navigation className="w-4 h-4 text-[#F97316]" />
                <span>Cómo llegar en Google Maps</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm overflow-hidden">
            <div className="w-full h-56 rounded-xl overflow-hidden relative">
              <iframe
                title="Mapa de ubicación Auto Ràpid Manresa"
                src="https://maps.google.com/maps?q=Carretera+del+Pont+de+Vilomara+120+Manresa&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              ></iframe>
            </div>
            <div className="pt-3 flex items-center justify-between text-xs text-slate-500 px-1">
              <span>Ctra. del Pont de Vilomara, 120 (Manresa)</span>
              <a
                href={WORKSHOP_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F97316] font-bold hover:underline"
              >
                Ampliar mapa
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
