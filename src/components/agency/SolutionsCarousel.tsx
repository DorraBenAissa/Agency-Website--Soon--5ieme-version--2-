import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function SolutionsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const solutions = [
    {
      clientNeed: 'Visibilité digitale faible',
      solutionTitle: 'Stratégie de présence globale',
      solutionDescription: 'Nous créons des écosystèmes digitaux cohérents qui amplifient votre visibilité sur tous les canaux : site web optimisé SEO, réseaux sociaux, campagnes publicitaires ciblées.',
      results: [
        '+250% de trafic organique',
        '+180% d\'engagement social',
        'ROI publicitaire × 3',
      ],
      color: 'coral',
      image: 'https://soon-agency.com/wp-content/uploads/2024/06/livre-enfant-scaled.jpg'
    },
    {
      clientNeed: 'Conversion insuffisante',
      solutionTitle: 'Optimisation UX & parcours client',
      solutionDescription: 'Nous analysons en profondeur vos parcours utilisateurs et redesignons vos interfaces pour maximiser les conversions tout en améliorant l\'expérience.',
      results: [
        '+145% de taux de conversion',
        '-60% de taux de rebond',
        '+85% de satisfaction client',
      ],
      color: 'purple',
      image: 'https://images.unsplash.com/photo-1764601842167-ba701eed47f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMGRlc2lnbiUyMHVzZXIlMjBleHBlcmllbmNlJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3MzIyMjU5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      clientNeed: 'Plateforme obsolète',
      solutionTitle: 'Refonte technique & modernisation',
      solutionDescription: 'Migration vers des technologies modernes et scalables qui garantissent performance, sécurité et évolutivité de vos plateformes digitales.',
      results: [
        '-75% temps de chargement',
        '99.9% de disponibilité',
        'Architecture scalable',
      ],
      color: 'blue',
      image: 'https://images.unsplash.com/photo-1760548425425-e42e77fa38f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMG1vZGVybnxlbnwxfHx8fDE3NzMyMjI1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      clientNeed: 'Manque de différenciation',
      solutionTitle: 'Identité de marque unique',
      solutionDescription: 'Création d\'une identité visuelle distinctive et d\'un univers de marque qui vous positionne clairement face à vos concurrents.',
      results: [
        '+95% de mémorisation',
        'Positionnement premium',
        'Cohérence omnicanale',
      ],
      color: 'pink',
      image: 'https://soon-agency.com/wp-content/uploads/2024/06/people-brainstorming-work-meeting-scaled.jpg'
    },
  ];

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % solutions.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + solutions.length) % solutions.length);
  };

  const colorClasses = {
    coral: 'from-[#f7ddd7] to-[#fef3f0] border-[#e26f57]/20',
    indigo: 'from-[#f7ddd7] to-[#fef3f0] border-[#e26f57]/20',
    purple: 'from-[#f7ddd7] to-[#fef3f0] border-[#e26f57]/20',
    blue: 'from-[#f7ddd7] to-[#fef3f0] border-[#e26f57]/20',
    pink: 'from-[#f7ddd7] to-[#fef3f0] border-[#e26f57]/20',
  };

  const dotClasses = {
    coral: 'bg-[#e26f57]',
    indigo: 'bg-[#e26f57]',
    purple: 'bg-[#e26f57]',
    blue: 'bg-[#e26f57]',
    pink: 'bg-[#e26f57]',
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Nos solutions sur-mesure</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pour chaque problématique client, nous avons développé une approche spécifique qui garantit des résultats.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`bg-gradient-to-br ${
                colorClasses[solutions[currentIndex].color as keyof typeof colorClasses]
              } p-8 md:p-16 rounded-tl-[4rem] rounded-br-[4rem] border`}
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-sm font-medium text-gray-800 mb-8">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dotClasses[solutions[currentIndex].color as keyof typeof dotClasses]
                      }`}
                    />
                    Problématique : {solutions[currentIndex].clientNeed}
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-6">
                    {solutions[currentIndex].solutionTitle}
                  </h3>

                  <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                    {solutions[currentIndex].solutionDescription}
                  </p>

                  <div className="space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                      Résultats moyens :
                    </p>
                    <div className="flex flex-col gap-3">
                      {solutions[currentIndex].results.map((result, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <ArrowRight className="text-[#e26f57]" size={20} />
                          <span className="text-lg font-medium">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative hidden md:block aspect-square rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-lg border border-white/20">
                  <ImageWithFallback
                    src={solutions[currentIndex].image}
                    alt={solutions[currentIndex].solutionTitle}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                    <div className="text-white">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br ${
                            colorClasses[solutions[currentIndex].color as keyof typeof colorClasses]
                          } border-2 border-white/50 shadow-inner`}
                        />
                        <h4 className="text-2xl font-bold">L'Approche</h4>
                      </div>
                      <p className="text-white/90 text-lg">
                        Méthodologie sur-mesure pour{' '}
                        <span className="font-semibold">{solutions[currentIndex].clientNeed.toLowerCase()}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <button
            onClick={prev}
            className="absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors z-10"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={next}
            className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors z-10"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {solutions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentIndex ? 'bg-[#e26f57]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}