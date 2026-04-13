import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function HistoryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const milestones = [
    {
      year: '2015',
      title: 'L\'émergence de Soon',
      description: 'Création de l\'agence avec une conviction forte : placer le design de marque et la stratégie de communication au cœur de chaque projet pour bâtir des identités uniques.',
      highlight: 'Création de l\'agence',
      image: 'https://soon-agency.com/wp-content/uploads/2026/03/0S6A5645-scaled.jpg'
    },
    {
      year: '2017',
      title: 'L\'ère du Webdesign',
      description: 'Élargissement de nos compétences avec la création de notre pôle Webdesign, concevant des expériences digitales intuitives, modernes et toujours à l\'image de nos clients.',
      highlight: 'Pôle Webdesign',
      image: 'https://soon-agency.com/wp-content/uploads/2023/11/289-2-scaled.jpg'
    },
    {
      year: '2019',
      title: 'L\'innovation Vidéo & 3D',
      description: 'Intégration de l\'expertise Vidéo et 3D au sein de l\'agence pour donner vie aux marques à travers des contenus immersifs, dynamiques et mémorables.',
      highlight: 'Studio 3D intégré',
      image: 'https://soon-agency.com/wp-content/uploads/2025/01/3d-render-soon-scaled-1.jpg'
    },
    {
      year: '2021',
      title: 'Performance & Acquisition',
      description: 'Développement de stratégies d\'acquisition de leads ultra-ciblées, couplées à une gestion experte des réseaux sociaux pour maximiser le ROI de nos partenaires.',
      highlight: 'Acquisition de leads',
      image: 'https://soon-agency.com/wp-content/uploads/2024/07/AdobeStock_287295724-scaled.jpeg'
    },
    {
      year: '2023',
      title: 'L\'approche globale 360°',
      description: 'Soon s\'affirme comme une agence de communication complète, maîtrisant parfaitement ses 6 piliers pour accompagner les marques dans toutes leurs ambitions créatives et stratégiques.',
      highlight: 'Agence 360°',
      image: 'https://images.unsplash.com/photo-1565351167686-7a19c5114965?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80'
    },
    {
      year: '2026',
      title: 'L\'Horizon Organique',
      description: 'Au-delà des tendances, nous cultivons des écosystèmes de marque vivants. Notre approche organique fusionne art, stratégie et émotion pour concevoir des expériences fluides qui redéfinissent les standards de demain.',
      highlight: 'Innovation continue',
      image: 'https://images.unsplash.com/photo-1742403528346-300429e979ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80',
      isColorful: true
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#fffcfb]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-1.5 bg-[#f7ddd7]/50 rounded-full text-[#e26f57] font-medium text-sm mb-4">
            Depuis 2015
          </div>
          <h2 className="text-4xl md:text-5xl font-['AktivGrotesk:Bold',sans-serif] font-bold tracking-tight text-[#333] mb-6">
            Notre histoire
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Plus de 10 ans d'expertise en tant qu'agence de communication 360°, offrant un accompagnement global pour bâtir et faire rayonner vos marques de A à Z.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline */}
          <div className="hidden md:flex items-center justify-center mb-16 mt-8 relative">
            {/* Base line */}
            <div className="absolute w-full max-w-5xl h-1 bg-gray-200 rounded-full" />
            
            {/* Animated active line */}
            <div className="absolute w-full max-w-5xl h-1 flex items-center justify-start">
              <motion.div 
                className="h-full bg-[#e26f57] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentIndex / (milestones.length - 1)) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>

            <div className="relative flex justify-between w-full max-w-5xl">
              {milestones.map((milestone, index) => {
                const isActive = index === currentIndex;
                const isPassed = index <= currentIndex;
                
                return (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`relative z-10 transition-all duration-300 group ${
                      isActive
                        ? 'scale-125'
                        : 'scale-90 hover:scale-110'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full transition-all duration-500 ${
                        isActive
                          ? 'bg-[#e26f57] ring-4 ring-[#f7ddd7] shadow-sm'
                          : isPassed
                            ? 'bg-[#e26f57]'
                            : 'bg-gray-300 group-hover:bg-[#e26f57]/60'
                      }`}
                    />
                    <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-medium transition-colors duration-300 ${
                        isActive || isPassed ? 'text-[#e26f57]' : 'text-gray-400 group-hover:text-gray-600'
                    }`}>
                      {milestone.year}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Box */}
          <div className="relative overflow-hidden mt-16 pb-8 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-white p-6 md:p-8 rounded-tl-[4rem] rounded-br-[4rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 max-w-5xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 items-center"
              >
                {/* Image Section */}
                <div className="w-full md:w-1/2 h-[300px] md:h-[400px] rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden relative group">
                  <motion.div
                    animate={milestones[currentIndex].isColorful ? {
                      filter: [
                        'hue-rotate(0deg)',
                        'hue-rotate(90deg)',
                        'hue-rotate(180deg)',
                        'hue-rotate(270deg)',
                        'hue-rotate(360deg)'
                      ]
                    } : { filter: 'hue-rotate(0deg)' }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback 
                      src={milestones[currentIndex].image} 
                      alt={milestones[currentIndex].title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Calendar size={18} className="text-[#e26f57]" />
                    <span className="font-bold text-gray-900">{milestones[currentIndex].year}</span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full md:w-1/2 text-left pr-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-[#e26f57] text-sm font-medium rounded-full mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#e26f57]" />
                    {milestones[currentIndex].highlight}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-['AktivGrotesk:Bold',sans-serif] font-bold text-gray-900 mb-6 leading-tight">
                    {milestones[currentIndex].title}
                  </h3>
                  
                  <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {milestones[currentIndex].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
