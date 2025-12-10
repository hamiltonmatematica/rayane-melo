import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuoteSection } from './components/QuoteSection';
import { Steps } from './components/Steps';
import { Results } from './components/Results';
import { Footer } from './components/Footer';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-stone-800 selection:bg-rm-green selection:text-white">
      <Header />

      <main>
        <Hero />
        <QuoteSection />
        <Steps />
        <Results />
      </main>

      <Footer />

      {/* Floating Action Button (WhatsApp Style) */}
      <a
        href="https://wa.me/5561999478535"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-8 right-8 bg-green-600 text-white p-4 rounded-full shadow-2xl z-50 transition-all duration-300 transform hover:scale-110 flex items-center gap-2 ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle size={24} />
        <span className="font-sans font-bold text-sm hidden md:inline">Conversar no WhatsApp</span>
      </a>
    </div>
  );
};

export default App;