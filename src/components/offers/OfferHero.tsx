import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface OfferHeroProps {
  title: string;
  subtitle: string;
  image: string;
  rating?: number;
  reviewsCount?: number;
}

export function OfferHero({ 
  title = "Développement Web sur-mesure",
  subtitle = "Des applications web performantes qui transforment votre business et ravissent vos utilisateurs",
  image = "https://images.unsplash.com/photo-1603351130949-476794ec3dff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb2RpbmclMjBzY3JlZW58ZW58MXx8fHwxNzcwNzE1MDE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  rating = 4.9,
  reviewsCount = 127
}: OfferHeroProps) {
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-8 tracking-tight">
              {title}
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
              {subtitle}
            </p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10"
            >
              <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors shadow-lg shadow-[#e26f57]/20"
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
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full border-2 border-gray-200 hover:border-[#e26f57] transition-colors"
                >
                  Prendre rendez-vous
                </Link>
              </motion.div>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex items-center gap-6 pt-6 border-t border-gray-200"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(rating) ? 'fill-[#e26f57] text-[#e26f57]' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-lg font-medium">{rating}/5</span>
              </div>
              <div className="h-6 w-px bg-gray-300" />
              <div className="text-gray-600">
                <span className="font-medium text-gray-900">{reviewsCount}+</span> clients satisfaits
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
                src={image}
                alt={title}
                className="w-full h-[600px] object-cover"
              />
            </div>
            
            {/* Decorative badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-tl-[2rem] rounded-br-[2rem] shadow-xl"
            >
              <div className="text-4xl mb-2 text-[#e26f57]">+145%</div>
              <div className="text-gray-600">ROI moyen</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}