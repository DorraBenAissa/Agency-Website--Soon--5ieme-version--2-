import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import gautierImg from 'figma:asset/5d5136ec24adef82463894a1e7b5d4f177d0a4d5.png';
import marieImg from 'figma:asset/a6bebbe1ffd1cce2993fb0cc4903aa3760965669.png';
import marionImg from 'figma:asset/14489de03651d2b98fa274a7f4b247a2d429e32c.png';
import jeffImg from 'figma:asset/efca1cf62faac6ac53d38ff24d54ec9366aa83cd.png';
import morganImg from 'figma:asset/2ae21e04427b1dd4736d765e5327a9e0f7238509.png';
import geraldineImg from 'figma:asset/fc32c312ea9670d0281dfc7a901a3d7e331b5949.png';
import sabrinaImg from 'figma:asset/2953567512c4812ea6c340851dffe6070bf04eeb.png';
import adelineImg from 'figma:asset/2399c667c2513c87428a62a8a4c939e63563c36f.png';
import lisaImg from 'figma:asset/16b14785fb53bdb3644a6deda4fcb552df819cd5.png';
import julieImg from 'figma:asset/c715f238f25c5c49a6362b68c2244f0660e90f94.png';

export function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;

  const team = [
    {
      name: 'Gautier',
      role: 'Directeur de création & CEO',
      image: gautierImg,
      expertise: ['Direction Artistique', 'Stratégie', 'Management'],
    },
    {
      name: 'Marie',
      role: 'Directrice de création & Social Media Manager',
      image: marieImg,
      expertise: ['Direction Créative', 'Social Media', 'Stratégie de contenu'],
    },
    {
      name: 'Marion',
      role: 'Motion Designer',
      image: marionImg,
      expertise: ['Motion Design', 'Animation 2D/3D', 'Montage Vidéo'],
    },
    {
      name: 'Jeff',
      role: 'Multimedia Designer',
      image: jeffImg,
      expertise: ['Multimédia', 'Création Visuelle', 'Interactivité'],
    },
    {
      name: 'Morgan',
      role: 'Graphiste Multimedia',
      image: morganImg,
      expertise: ['Design Graphique', 'Création Numérique', 'Illustration'],
    },
    {
      name: 'Geraldine',
      role: 'Administrative Manager',
      image: geraldineImg,
      expertise: ['Gestion Administrative', 'Organisation', 'Ressources Humaines'],
    },
    {
      name: 'Sabrina',
      role: 'Graphiste Créative',
      image: sabrinaImg,
      expertise: ['Design Graphique', 'Identité Visuelle', 'Créativité'],
    },
    {
      name: 'Adeline',
      role: 'Motion Designer',
      image: adelineImg,
      expertise: ['Motion Design', 'Animation', 'Post-production'],
    },
    {
      name: 'Lisa',
      role: 'Graphiste Créative',
      image: lisaImg,
      expertise: ['Design Graphique', 'Création Visuelle', 'Direction Artistique'],
    },
    {
      name: 'Julie',
      role: 'Chargée de projet',
      image: julieImg,
      expertise: ['Gestion de Projet', 'Organisation', 'Coordination'],
    },
  ];

  const maxIndex = Math.ceil(team.length / itemsPerPage) - 1;

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const visibleTeam = team.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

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
          <h2 className="text-4xl md:text-5xl mb-6">Notre équipe</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des experts passionnés qui mettent leur talent au service de vos projets.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-8"
            >
              {visibleTeam.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white border border-gray-100 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden hover:shadow-xl transition-all group"
                >
                  {/* Photo */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-2xl mb-2">{member.name}</h3>
                    <div className="text-[#e26f57] mb-6">{member.role}</div>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm group-hover:bg-[#f7ddd7] group-hover:text-[#e26f57] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center hover:border-[#e26f57]/50 transition-colors shadow-sm"
            >
              <ChevronLeft size={20} />
            </motion.button>

            <div className="text-sm text-gray-600">
              {currentIndex + 1} / {maxIndex + 1}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center hover:border-[#e26f57]/50 transition-colors shadow-sm"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-gray-600 mb-6">
            Envie de rejoindre l'aventure Soon ?
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/rejoindre"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors"
            >
              Voir nos offres d'emploi
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}