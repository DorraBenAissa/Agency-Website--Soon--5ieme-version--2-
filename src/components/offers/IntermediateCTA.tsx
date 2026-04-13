import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router';

export function IntermediateCTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#e26f57] to-[#d45a42] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-tl-[1.5rem] rounded-br-[1.5rem] flex items-center justify-center mx-auto mb-6">
            <Calendar size={32} />
          </div>
          
          <h2 className="text-4xl md:text-5xl mb-6">
            Prêt à lancer votre projet ?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Discutons de vos besoins lors d'un premier rendez-vous gratuit de 30 minutes. 
            Sans engagement, juste une conversation pour comprendre votre vision.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="https://calendly.com/agence-soon/rdv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#e26f57] rounded-full hover:bg-gray-100 transition-colors shadow-xl"
              >
                Prendre rendez-vous
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            
            <motion.a
              href="tel:+33123456789"
              className="text-white/90 hover:text-white transition-colors flex items-center gap-2"
            >
              {/* Phone removed */}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-10 grid grid-cols-3 gap-6 pt-10 border-t border-white/20"
          >
            <div>
              <div className="text-3xl font-bold mb-2">24h</div>
              <div className="text-white/80 text-sm">Réponse garantie</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">30 min</div>
              <div className="text-white/80 text-sm">Premier RDV</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">Gratuit</div>
              <div className="text-white/80 text-sm">Sans engagement</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}