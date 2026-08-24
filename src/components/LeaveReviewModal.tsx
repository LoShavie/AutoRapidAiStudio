import React, { useState } from 'react';
import { Star, X, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { Testimonial } from '../types';

interface LeaveReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Testimonial) => void;
}

export const LeaveReviewModal: React.FC<LeaveReviewModalProps> = ({
  isOpen,
  onClose,
  onAddReview
}) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState('Mecánica Rápida');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Testimonial = {
      id: 'rev-' + Date.now(),
      author: name.trim(),
      rating,
      date: 'Hoy',
      comment: comment.trim(),
      service,
      vehicle: vehicle.trim() || undefined,
      verified: true
    };

    onAddReview(newReview);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 relative">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#0F172A]">¡Gracias por tu opinión!</h3>
            <p className="text-xs text-slate-500">Tu reseña se ha publicado en nuestra web.</p>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 bg-orange-100 text-[#F97316] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <MessageSquarePlus className="w-3.5 h-3.5" />
                Tu Experiencia
              </div>
              <h3 className="font-display font-bold text-2xl text-[#0F172A]">
                Valorar Auto Ràpid Manresa
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Tu valoración nos ayuda a seguir manteniendo la máxima calidad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Star selector */}
              <div className="flex flex-col items-center justify-center py-2">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (hoverRating || rating)
                            ? 'text-[#F97316] fill-[#F97316]'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700 mt-1">
                  {rating === 5 ? 'Excelente (5/5)' : `${rating} de 5 estrellas`}
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1">
                  Tu Nombre o Inicial <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Joan S."
                  className="w-full h-11 px-4 text-xs rounded-xl border border-slate-300 bg-[#F8FAFC] focus:border-[#F97316] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1">
                    Vehículo (Opcional)
                  </label>
                  <input
                    type="text"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="Ej. Seat Arona"
                    className="w-full h-11 px-3 text-xs rounded-xl border border-slate-300 bg-[#F8FAFC] focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1">
                    Servicio
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-11 px-3 text-xs rounded-xl border border-slate-300 bg-[#F8FAFC] focus:border-[#F97316] focus:outline-none"
                  >
                    <option value="Mecánica Rápida">Mecánica Rápida</option>
                    <option value="Mecánica General">Mecánica General</option>
                    <option value="Revisión Pre-ITV">Revisión Pre-ITV</option>
                    <option value="Neumáticos">Neumáticos</option>
                    <option value="Diagnosis">Diagnosis</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1">
                  Comentario / Reseña <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Cuéntanos cómo fue la atención, rapidez o presupuesto..."
                  className="w-full p-3 text-xs rounded-xl border border-slate-300 bg-[#F8FAFC] focus:border-[#F97316] focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-bold text-xs py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                Publicar Opinión
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
