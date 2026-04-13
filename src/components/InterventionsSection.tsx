import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { DecorativeArrow } from './DecorativeArrow';

export function InterventionsSection() {
  const interventions = [
    {
      title: 'Design de marque',
      description: 'Création d\'identités visuelles fortes et d\'expériences utilisateur mémorables.',
      category: 'Identité Visuelle',
      image: 'https://soon-agency.com/wp-content/uploads/2025/01/montage-brand.jpg',
      href: '/domaine/branding',
    },
    {
      title: 'Stratégie de communication',
      description: 'Accompagnement stratégique pour orienter vos décisions digitales avec pertinence.',
      category: 'Stratégie',
      image: 'https://soon-agency.com/wp-content/uploads/2024/07/Capture-decran-2024-07-18-a-10.14.39.png',
      href: '/domaine/strategie',
    },
    {
      title: 'Webdesign',
      description: 'Solutions techniques performantes et scalables pour tous vos projets digitaux.',
      category: 'Web',
      image: 'https://soon-agency.com/wp-content/uploads/2023/07/backto.jpg',
      href: '/domaine/web',
    },
    {
      title: 'Vidéo & 3D',
      description: 'Production de contenus visuels immersifs et de vidéos impactantes.',
      category: '3D & Motion',
      image: 'https://soon-agency.com/wp-content/uploads/2025/01/3d-render-soon-scaled-1.jpg',
      href: '/domaine/3d-motion',
    },
    {
      title: 'Acquisition de leads',
      description: 'Déploiement de campagnes d\'acquisition ciblées pour maximiser votre retour sur investissement.',
      category: 'Acquisition',
      image: 'https://soon-agency.com/wp-content/uploads/2024/07/AdobeStock_287295724-scaled.jpeg',
      href: '/domaine/acquisition',
    },
    {
      title: 'Réseaux sociaux',
      description: 'Stratégies d\'acquisition et d\'engagement pour maximiser votre croissance.',
      category: 'Social',
      image: 'https://soon-agency.com/wp-content/uploads/2023/07/site-web.jpg',
      href: '/domaine/social',
    },
  ];

  return (
    <section className="py-24 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            Nos domaines d'intervention
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une expertise complète pour répondre à tous vos besoins.
          </p>
          {/* Decorative arrow */}
          <DecorativeArrow 
            type="arrow6" 
            className="absolute -left-8 top-1/2 w-28 h-12 text-[#e26f57] opacity-30 hidden xl:block"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interventions.map((intervention, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-xl transition-all flex flex-col"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden shrink-0 rounded-tl-[4rem] rounded-br-[4rem]">
                <ImageWithFallback
                  src={intervention.image}
                  alt={intervention.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#e26f57] text-white rounded-full text-sm">
                    {intervention.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl mb-3 group-hover:text-[#e26f57] transition-colors">
                  {intervention.title}
                </h3>
                
                <p className="text-gray-600 mb-6 flex-grow">
                  {intervention.description}
                </p>

                <Link
                  to={intervention.href}
                  className="inline-flex items-center gap-2 text-[#e26f57] font-medium mt-auto hover:translate-x-1 transition-transform"
                >
                  Découvrir
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}