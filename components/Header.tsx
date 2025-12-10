import React from 'react';
import { Menu } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#F9F8F6]/90 backdrop-blur-sm border-b border-stone-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center justify-center">
            <img src="/IMG_2432.PNG" alt="RM Secret - Dra. Rayane Melo" className="h-16 w-auto" />
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <a href="#filosofia" className="text-stone-600 hover:text-rm-green transition-colors font-sans text-sm tracking-wide uppercase">Filosofia</a>
            <a href="#procedimento" className="text-stone-600 hover:text-rm-green transition-colors font-sans text-sm tracking-wide uppercase">O Procedimento</a>
            <a href="#resultados" className="text-stone-600 hover:text-rm-green transition-colors font-sans text-sm tracking-wide uppercase">Resultados</a>
            <a
              href="https://wa.me/5561999478535"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-rm-green text-white font-sans text-sm tracking-widest uppercase hover:bg-rm-green-light transition-colors"
            >
              Conversar no WhatsApp
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-rm-green p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#F9F8F6] border-b border-stone-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            <a href="#filosofia" className="block px-3 py-2 text-stone-600 hover:text-rm-green font-sans text-sm uppercase" onClick={() => setIsMenuOpen(false)}>Filosofia</a>
            <a href="#procedimento" className="block px-3 py-2 text-stone-600 hover:text-rm-green font-sans text-sm uppercase" onClick={() => setIsMenuOpen(false)}>O Procedimento</a>
            <a href="#resultados" className="block px-3 py-2 text-stone-600 hover:text-rm-green font-sans text-sm uppercase" onClick={() => setIsMenuOpen(false)}>Resultados</a>
            <a
              href="https://wa.me/5561999478535"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 px-8 py-3 bg-rm-green text-white font-sans text-sm uppercase w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Conversar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};