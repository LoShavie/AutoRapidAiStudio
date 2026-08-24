import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { LeaveReviewModal } from './components/LeaveReviewModal';
import { LegalModal } from './components/LegalModal';
import { Testimonial } from './types';
import { ShieldCheck, CheckCircle2, Zap, ThumbsUp } from 'lucide-react';

export default function App() {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacidad' | 'aviso' | 'cookies' | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPrefilledService(serviceTitle);
    }
    const el = document.getElementById('contacto');
    if (el) {
      const navHeight = 75;
      const pos = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: pos - navHeight, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#191C1E] selection:bg-[#F97316] selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenContact={() => scrollToContact()} />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onScrollToContact={() => scrollToContact()} />

        {/* Value Proposition Highlights Banner */}
        <section className="bg-white border-b border-slate-200 py-6 px-4 md:px-8">
          <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#F97316] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs md:text-sm text-[#0F172A]">Mecánica en el Día</h4>
                <p className="text-[11px] text-slate-500">Mantenimiento rápido y eficaz</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0F172A] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs md:text-sm text-[#0F172A]">Garantía Oficial</h4>
                <p className="text-[11px] text-slate-500">En piezas y mano de obra</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs md:text-sm text-[#0F172A]">Trato Personalizado</h4>
                <p className="text-[11px] text-slate-500">Explicación clara de cada trabajo</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <ThumbsUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs md:text-sm text-[#0F172A]">Todas las Marcas</h4>
                <p className="text-[11px] text-slate-500">Turismos, furgonetas y SUV</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section (No Prices) */}
        <ServicesSection onSelectServiceForContact={(serviceTitle) => scrollToContact(serviceTitle)} />

        {/* Central Contact & Map Section */}
        <ContactSection preselectedService={prefilledService} />

        {/* Testimonials */}
        <TestimonialsSection onOpenReviewModal={() => setIsReviewModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Floating WhatsApp Contact Widget */}
      <WhatsAppFloatingButton />

      {/* Leave Review Modal */}
      <LeaveReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onAddReview={(_review: Testimonial) => {
          // Handled inside component
        }}
      />

      {/* Legal Information Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
