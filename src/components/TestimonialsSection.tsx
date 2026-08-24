import React, { useState } from 'react';
import { Star, CheckCircle, MessageSquarePlus, ShieldCheck, Quote } from 'lucide-react';
import { INITIAL_TESTIMONIALS } from '../data/workshopData';
import { Testimonial } from '../types';

interface TestimonialsSectionProps {
  onOpenReviewModal: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenReviewModal }) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  const filtered = testimonials.filter((t) => {
    if (filterRating === 'all') return true;
    return Math.floor(t.rating) === filterRating;
  });

  return (
    <section className="py-16 md:py-20 px-4 md:px-8 max-w-[1280px] mx-auto w-full" id="testimonios">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-12">
        {/* Rating Overview (Left Side matching Mockup) */}
        <div className="lg:w-1/3">
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-8 h-8 text-[#F97316] fill-[#F97316]" />
            ))}
            <div className="relative w-8 h-8">
              <Star className="w-8 h-8 text-[#F97316] fill-[#F97316]" />
              <div className="absolute top-0 right-0 w-2 h-8 bg-[#F8FAFC]"></div>
            </div>
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0F172A]">
            4.8 de 5 estrellas
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-2">
            Basado en más de 200 reseñas reales de clientes en Google Maps en Manresa.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={onOpenReviewModal}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F97316] hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3.5 py-2 rounded-xl transition-colors cursor-pointer border border-orange-200"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Dejar una opinión</span>
            </button>
            <span className="text-xs text-slate-400">100% Verificadas</span>
          </div>
        </div>

        {/* Testimonials List (Right Side) */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {filtered.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(t.rating)
                            ? 'text-[#F97316] fill-[#F97316]'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400">{t.date}</span>
                </div>

                <p className="text-slate-700 text-sm md:text-base italic leading-relaxed mb-4">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#0F172A]">— {t.author}</p>
                  {t.service && (
                    <p className="text-[11px] text-slate-500 font-medium">{t.service}</p>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Google</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
