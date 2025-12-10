import React from 'react';
import { QUOTE_TEXT } from '../constants';

export const QuoteSection: React.FC = () => {
  return (
    <section id="filosofia" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          <div className="flex-1 lg:order-2">
            <div className="relative p-4 bg-white shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500 max-w-md mx-auto">
              <img
                src="/ray1.jpeg"
                alt="Dra. Rayane Melo"
                className="w-full h-auto object-cover aspect-[3/4]"
              />
            </div>
          </div>

          <div className="flex-1 lg:order-1 text-center lg:text-right">
            <div className="relative">
              <span className="absolute -top-10 -left-10 text-9xl font-serif text-rm-green/10">"</span>
              <p className="font-serif text-2xl md:text-3xl text-stone-800 leading-relaxed italic">
                {QUOTE_TEXT}
              </p>
              <div className="mt-8 flex flex-col items-center lg:items-end">
                <span className="font-serif text-3xl text-rm-green">Dra. Rayane Melo</span>
                <div className="h-0.5 w-24 bg-rm-gold mt-2"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};