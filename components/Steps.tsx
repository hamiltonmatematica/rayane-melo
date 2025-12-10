import React from 'react';
import { STEPS } from '../constants';

const stepImages: Record<number, string> = {
  1: '/ray10.jpeg',
  2: '/ray6.jpeg',
  3: '/ray7.jpeg',
  4: '/ray4.jpeg'
};

export const Steps: React.FC = () => {
  return (
    <section id="procedimento" className="py-24 bg-[#F9F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h2 className="font-serif text-5xl text-rm-green mb-4">Procedimento Clínico</h2>
        <div className="w-24 h-1 bg-rm-gold mx-auto"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {STEPS.map((step, index) => (
          <div
            key={step.id}
            className={`flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Image Circle */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-full border border-rm-gold transform rotate-6 scale-105"></div>
                <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white shadow-lg z-10">
                  <img
                    src={stepImages[step.id]}
                    alt={step.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center z-20">
                  <span className="font-serif text-5xl text-rm-green">{step.id}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-serif text-3xl text-rm-green mb-6 uppercase tracking-wider">
                {step.title}
              </h3>
              <p className="font-sans text-stone-500 mb-6 italic text-lg">
                {step.description}
              </p>
              <div className="prose prose-stone text-stone-600 font-sans leading-relaxed text-justify">
                {step.details}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};