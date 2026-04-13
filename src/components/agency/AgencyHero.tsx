import { motion } from 'motion/react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import { SERVER_URL } from '../../utils/supabase/client';

export function AgencyHero() {
  const [content, setContent] = useState<any>({
    agencyHeroTitle: "Une agence qui transforme vos ambitions en réalité",
    agencyHeroSubtitle: "Depuis 2015, Soon accompagne les entreprises dans leur transformation digitale avec une approche unique qui allie créativité, innovation technologique et excellence opérationnelle.\n\nNotre mission : créer des expériences de marque qui génèrent de la valeur, renforcent votre image et accélèrent votre croissance."
  });

  useEffect(() => {
    fetch(`${SERVER_URL}/content`).then(r => r.json()).then(d => {
      if (d.agency) setContent(prev => ({ ...prev, ...d.agency }));
    }).catch(console.error);
  }, []);

  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-6 px-4 py-2 bg-[#f7ddd7] text-[#e26f57] rounded-full text-sm"
            >
              À propos de Soon
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-8 tracking-tight">
              {content.agencyHeroTitle.split('ambitions').map((part: string, i: number, arr: any[]) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="text-[#e26f57]">ambitions</span>}
                </span>
              ))}
            </h1>

            <div className="space-y-6 text-xl text-gray-600 leading-relaxed whitespace-pre-line">
              {content.agencyHeroSubtitle}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap gap-6 mt-10"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#e26f57] rounded-full" />
                <span className="text-gray-700">Excellence technique</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#e26f57] rounded-full" />
                <span className="text-gray-700">Créativité sans limites</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-[#e26f57] rounded-full" />
                <span className="text-gray-700">Résultats mesurables</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://soon-agency.com/wp-content/uploads/2026/03/©Stephane_Gautier_28_05_24_00011-scaled.jpg"
                alt="L'équipe Soon"
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-tl-[2rem] rounded-br-[2rem] shadow-xl"
            >
              <div className="text-4xl mb-2 text-[#e26f57]">15 ANS</div>
              <div className="text-gray-600">D'EXISTENCE</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}