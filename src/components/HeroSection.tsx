import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { SERVER_URL } from '../utils/supabase/client';
import { DecorativeArrow } from './DecorativeArrow';

export function HeroSection() {
  const [content, setContent] = useState<any>(({
    heroTitle: "Communication 360°\npour faire rayonner votre marque.",
    heroSubtitle: "Soon accompagne les marques ambitieuses dans leur développement et leur transformation grâce à la créativité, à l'expertise technique et à une vision stratégique."
  }));

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/content`);
        if (res.ok) {
          const data = await res.json();
          if (data.home) {
            setContent(prev => ({ ...prev, ...data.home }));
          }
        }
      } catch (err) {
        console.error("Failed to load hero content", err);
      }
    };
    fetchContent();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-indigo-50 pt-32 pb-20 px-6 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block mb-6 px-4 py-2 bg-[#f7ddd7] text-[#e26f57] rounded-full text-sm font-medium"
            >
              Agence de communication globale
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-5xl mb-6 tracking-tight font-medium text-gray-900 relative whitespace-pre-line">
              {content.heroTitle.split('Communication 360°').map((part: string, i: number, arr: any[]) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="text-[#e26f57]">Communication 360°</span>
                  )}
                </span>
              ))}
              {/* Decorative arrow pointing to CTA */}
              <DecorativeArrow 
                type="arrow4" 
                className="absolute -right-16 top-full mt-4 w-24 h-20 text-[#e26f57] opacity-60 hidden lg:block"
              />
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {content.heroSubtitle}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="btn-water inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full transition-colors shadow-lg shadow-[#e26f57]/20 font-medium"
                >
                  Démarrer un projet
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="https://calendly.com/agence-soon/rdv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full border border-gray-200 hover:border-[#e26f57] transition-colors font-medium"
                >
                  Prendre rendez-vous
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative w-full max-w-lg mx-auto lg:max-w-none lg:absolute lg:top-[100px] lg:right-0 lg:w-1/2 lg:h-[calc(100%-100px)] lg:rounded-none lg:rounded-tl-[16rem] rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden lg:shadow-none shadow-2xl aspect-video lg:aspect-auto bg-gray-900"
          >
            <video
              src="https://soon-agency.com/wp-content/uploads/2026/03/Show_reel_1080x1080_33s_01.mp4"
              className="absolute top-0 left-0 w-full h-full object-cover scale-105"
              autoPlay
              loop
              muted
              playsInline
              title="Agence Soon Video"
            />
            
            {/* Optional overlay to ensure text/UI feels balanced and it feels more like a hero video */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/10 to-transparent pointer-events-none"></div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute top-1/4 left-10 w-32 h-32 bg-[#f7ddd7] rounded-full blur-3xl opacity-30 pointer-events-none"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-1/4 right-10 w-48 h-48 bg-indigo-200 rounded-full blur-3xl opacity-30 pointer-events-none"
        />
      </div>
    </section>
  );
}