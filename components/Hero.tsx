import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-[#F9F8F6]">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-rm-green/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rm-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <div className="mb-12 transform hover:scale-105 transition-transform duration-700">
          {/* Logo */}
          <img
            src="/logo_ampliada.png"
            alt="RM Secret - Dra. Rayane Melo"
            className="w-full max-w-3xl md:max-w-4xl mx-auto"
          />
        </div>

        <div className="w-16 h-1 bg-rm-gold mx-auto mb-12"></div>

        <p className="font-sans text-stone-500 text-sm tracking-[0.2em] uppercase">
          Harmonização & Estética Avançada
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-rm-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};