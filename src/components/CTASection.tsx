import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { SERVER_URL } from '../utils/supabase/client';
import { DecorativeArrow } from './DecorativeArrow';

interface CTASectionProps {
  variant?: 'primary' | 'secondary';
  hidePhone?: boolean;
}

export function CTASection({ variant = 'primary', hidePhone = false }: CTASectionProps) {
  const isPrimary = variant === 'primary';
  const [content, setContent] = useState<any>({
    ctaTitle: 'Prêt à propulser votre communication ?',
    ctaSubtitle: 'Discutons de votre projet et explorons ensemble comment nous pouvons vous aider à atteindre vos objectifs.'
  });

  useEffect(() => {
    fetch(`${SERVER_URL}/content`).then(r => r.json()).then(d => {
      if (d.home) setContent(prev => ({ ...prev, ...d.home }));
    }).catch(console.error);
  }, []);

  return (
    <section className={`py-24 px-6 relative ${isPrimary ? 'bg-gradient-to-br from-[#e26f57] to-[#d45a42] text-white' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-4xl md:text-5xl mb-6 ${isPrimary ? 'text-white' : 'text-gray-900'}`}>
            {isPrimary ? content.ctaTitle : 'Une question ? Un projet ?'}
          </h2>
          <p className={`text-xl mb-10 ${isPrimary ? 'text-white/90' : 'text-gray-600'}`}>
            {isPrimary 
              ? content.ctaSubtitle
              : 'Notre équipe est à votre écoute pour répondre à toutes vos questions et vous accompagner dans votre réflexion.'}
          </p>

          {/* Decorative arrows */}
          {isPrimary && (
            <>
              <DecorativeArrow 
                type="arrow8" 
                className="absolute -left-16 top-0 w-20 h-28 text-white opacity-20 hidden xl:block"
              />
              <DecorativeArrow 
                type="arrow9" 
                className="absolute -right-12 top-12 w-24 h-24 text-white opacity-20 hidden xl:block"
              />
            </>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className={`btn-water inline-flex items-center gap-2 px-8 py-4 rounded-full transition-colors font-medium ${
                  isPrimary 
                    ? 'bg-white text-[#e26f57] hover:bg-gray-100 shadow-lg' 
                    : 'bg-[#e26f57] text-white hover:bg-[#d45a42] shadow-lg shadow-[#e26f57]/20'
                }`}
              >
                Parlons de votre projet
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="https://calendly.com/agence-soon/rdv"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-full transition-colors ${
                  isPrimary 
                    ? 'bg-white text-[#e26f57] hover:bg-gray-100' 
                    : 'bg-[#e26f57] text-white hover:bg-[#d45a42]'
                }`}
              >
                Prendre rendez-vous
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </motion.div>

          {isPrimary && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-10 pt-10 border-t border-white/20"
            >
              {/* Telephone section removed */}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}