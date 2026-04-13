import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { Star, ChevronRight, ChevronLeft, Quote } from 'lucide-react';

function TestimonialCard({ t, index }: { t: any; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 150;
  const isLong = t.quote.length > maxLength;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index + 1) * 0.1 }}
      className="flex-shrink-0 w-full lg:w-[400px] bg-white rounded-tl-[4rem] rounded-br-[4rem] p-10 border border-gray-100 shadow-md hover:shadow-xl hover:border-[#e26f57]/30 transition-all duration-300 flex flex-col snap-start relative group"
    >
      <div className="absolute top-6 right-6 text-gray-50 group-hover:text-[#f7ddd7]/50 transition-colors">
        <Quote size={48} strokeWidth={1.5} />
      </div>
      <div className="flex gap-1 mb-6 text-[#FBBC05]">
        {[...Array(t.stars)].map((_, i) => (
           <Star key={i} className="w-5 h-5 fill-current" />
        ))}
      </div>
      <h3 className="text-xl font-medium text-gray-900 mb-2 uppercase tracking-wide">{t.author}</h3>
      <p className="text-sm text-gray-500 mb-1">{t.datePub.toLowerCase().includes('il y a') ? t.datePub : `Publié le ${t.datePub}`}</p>
      <p className="text-sm text-gray-400 mb-8">Date de l'expérience : {t.dateExp}</p>
      
      <div className="flex-grow relative z-10 flex flex-col">
        <p className="text-gray-700 text-lg leading-relaxed">
          « {isLong && !isExpanded ? `${t.quote.substring(0, maxLength)}...` : t.quote} »
        </p>
        {isLong && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[#e26f57] font-medium mt-3 text-left hover:underline text-sm self-start transition-colors"
          >
            {isExpanded ? 'Voir moins' : 'Lire la suite'}
          </button>
        )}
      </div>
    </motion.div>
  );
}

export function TestimonialsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const testimonials = [
    {
      quote: "Sabrina et Gautier m'ont accompagné dans la réalisation du catalogue de 190 pages de la société Dimitro. Malgré un délai plutôt court — seulement 2 mois — le résultat est à la hauteur de nos attentes, livré dans les temps pour notre salon, et nous en sommes vraiment très satisfaits. Une équipe sympathique, réactive, toujours à l'écoute et disponible, qui a su comprendre immédiatement nos besoins et y répondre avec beaucoup de soin. Nous les recommandons vivement et avec grand plaisir.",
      author: "Sandy DE MONTEIRO",
      datePub: "Il y a 3 mois",
      dateExp: "Janvier 2025",
      stars: 5
    },
    {
      quote: "Nous travaillons avec Soon depuis plusieurs années et nous sommes toujours ravis de leur professionnalisme et de la qualité de leurs services. Leur réactivité et leur capacité à répondre à nos besoins font vraiment la différence. C'est un véritable plaisir de collaborer avec eux, et nous apprécions leur engagement constant à offrir des solutions adaptées à nos attentes. Une équipe de confiance sur qui nous pouvons toujours compter !",
      author: "Sandrine Roussel",
      datePub: "Il y a 4 mois",
      dateExp: "Novembre 2025",
      stars: 5
    },
    {
      quote: "Un service irréprochable et une équipe réactive. SOON à Val d'Europe offre un accompagnement d'une qualité rare : efficace, clair et toujours avec le sourire. La prise en charge est fluide, les solutions proposées sont pertinentes, et on sent une vraie volonté de bien faire. Bref, une société qui mérite largement les 5 étoiles et que je recommande sans la moindre réserve ! Un grand merci à toute l'équipe pour sa disponibilité, sa réactivité, sa compétence mais surtout sa bonne humeur :)",
      author: "Jokic Milijana",
      datePub: "Il y a 4 mois",
      dateExp: "Novembre 2025",
      stars: 5
    },
    {
      quote: "Une très bonne expérience avec l'équipe de Soon Agency. Une bonne prise en compte de nos besoins, une prestation de qualité dans un vrai rapport de confiance. A recommander les yeux fermés et au plaisir de retravailler bientôt avec vous.",
      author: "Olivier HOTTON",
      datePub: "Il y a 4 mois",
      dateExp: "Mars 2025",
      stars: 5
    },
    {
      quote: "Je recommande vivement Soon Agency qui réalise la page Instagram de mon entreprise. Une équipe professionnelle et créative qui propose un accompagnement complet avec toujours de la bonne humeur et une forte proximité. Bravo l'équipe",
      author: "Stéphane LE NY",
      datePub: "Il y a 4 mois",
      dateExp: "Novembre 2025",
      stars: 5
    },
    {
      quote: "Équipe au top ! Très réactive et passionnée. Beaucoup de plaisir à travailler avec cette agence qui sait comprendre le besoin de ses clients !",
      author: "Natacha Merel",
      datePub: "Il y a 4 mois",
      dateExp: "Novembre 2025",
      stars: 5
    }
  ];

  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center justify-center text-center gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl inline-block pb-4">
              Vos avis <span className="text-[#e26f57]">sont importants</span>
            </h2>
            <p className="text-xl text-gray-600 mt-2 max-w-2xl mx-auto">
              La satisfaction de nos clients est au cœur de notre démarche créative et stratégique.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-4 mt-2">
            <button 
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#e26f57] hover:text-white hover:border-[#e26f57] transition-all shadow-sm hover:shadow"
              aria-label="Avis précédent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#e26f57] hover:text-white hover:border-[#e26f57] transition-all shadow-sm hover:shadow"
              aria-label="Avis suivant"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        <div 
          ref={scrollRef}
          className="flex flex-col lg:flex-row gap-8 lg:overflow-x-auto pb-12 snap-x items-stretch scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Carte Résumé (Avis vérifiés / Google) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex-shrink-0 w-full lg:w-80 bg-gradient-to-br from-[#f7ddd7] to-white rounded-tl-[4rem] rounded-br-[4rem] p-10 border border-[#e26f57]/20 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center text-center snap-start group"
          >
             <div className="absolute top-6 left-6 text-white/50 group-hover:text-white/80 transition-colors">
               <Quote size={40} />
             </div>
             <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center text-white font-medium mb-6 text-xl shadow-md">
               Avis
             </div>
             <div className="flex gap-1.5 mb-4 text-[#FBBC05]">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} className="w-7 h-7 fill-current" />
               ))}
             </div>
             <div className="text-6xl font-medium mb-4 text-gray-900">5/5</div>
             <p className="text-gray-600 text-lg italic leading-relaxed">
               Note moyenne<br/>sur 42 avis
             </p>
          </motion.div>

          {/* Cartes Avis individuels */}
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <a 
            href="https://www.google.com/search?q=avis+soon+agency" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors font-medium text-lg"
          >
            Découvrir tous les avis
            <ChevronRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
