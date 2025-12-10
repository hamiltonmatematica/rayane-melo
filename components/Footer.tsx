import React from 'react';
import { FINAL_QUOTE } from '../constants';
import { Instagram, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-rm-green text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Final Quote Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <div className="flex-1">
            <div className="max-w-md mx-auto relative">
              <img
                src="/ray8.jpeg"
                alt="Dra. Rayane Portrait"
                className="rounded-full w-64 h-64 object-cover object-top mx-auto border-4 border-rm-gold shadow-2xl"
              />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <p className="font-serif text-3xl md:text-4xl italic leading-tight text-white/90">
              "{FINAL_QUOTE}"
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <span className="font-serif text-4xl font-bold tracking-widest mb-2">RM</span>
            <span className="font-serif text-sm tracking-[0.3em] uppercase opacity-80">secret</span>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start space-y-4 font-sans text-sm tracking-wide">
            <h4 className="font-serif text-lg mb-2 text-rm-gold">Contato</h4>
            <a href="https://wa.me/5561999478535" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-rm-gold transition-colors">
              <Phone size={18} />
              (61) 99474-8535
            </a>
            <a href="https://www.instagram.com/dra.rayanemelo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-rm-gold transition-colors">
              <Instagram size={18} />
              @dra.rayanemelo
            </a>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-center md:items-end justify-center">
            <a
              href="https://wa.me/5561999478535"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-rm-green px-10 py-4 font-sans uppercase tracking-widest text-sm font-bold hover:bg-rm-gold hover:text-white transition-all duration-300 shadow-lg transform hover:-translate-y-1 inline-block"
            >
              Conversar no WhatsApp
            </a>
          </div>

        </div>

        <div className="mt-16 text-center text-xs font-sans text-white/40 uppercase tracking-widest">
          © {new Date().getFullYear()} RM Secret. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};