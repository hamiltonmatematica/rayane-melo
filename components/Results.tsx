import React from 'react';

const resultImages = [
  '/ray2.jpeg',
  '/ray3.jpeg',
  '/ray5.jpeg',
  '/ray9.jpeg'
];

export const Results: React.FC = () => {
  return (
    <section id="resultados" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">

          {/* Gallery Grid */}
          <div className="flex-2 grid grid-cols-2 md:grid-cols-2 gap-4 w-full md:w-2/3">
            {resultImages.map((img, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden bg-stone-100">
                <img
                  src={img}
                  alt={`Resultado ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>

          {/* Side Content */}
          <div className="flex-1 w-full md:w-1/3 flex flex-col items-center text-center">
            <h2 className="font-serif text-4xl text-rm-green mb-8">Resultados Reais</h2>
            <p className="font-sans text-stone-600 mb-8 leading-relaxed">
              Cada rosto conta uma história única. O objetivo do RM Secret não é transformar você em outra pessoa, mas revelar a sua melhor versão com naturalidade e sofisticação.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};