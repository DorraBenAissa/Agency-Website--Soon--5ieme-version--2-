import { motion } from 'motion/react';
import { Heart, Zap, Users, Target } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function ValuesSection() {
  const values = [
    {
      icon: Heart,
      title: 'Passion & Excellence',
      description: 'Nous mettons notre cœur dans chaque projet, avec une exigence de qualité maximale à chaque étape.',
    },
    {
      icon: Zap,
      title: 'Innovation constante',
      description: 'Nous restons à la pointe des technologies et tendances pour offrir les meilleures solutions.',
    },
    {
      icon: Users,
      title: 'Collaboration sincère',
      description: 'Nous croyons en la co-création avec nos clients pour des résultats qui dépassent les attentes.',
    },
    {
      icon: Target,
      title: 'Impact mesurable',
      description: 'Chaque action est orientée vers des résultats concrets et mesurables pour votre business.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">Nos valeurs & engagements</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des principes forts qui guident chacune de nos actions et définissent notre culture d'entreprise.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Values List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="bg-white p-6 rounded-tl-[3rem] rounded-br-[3rem] border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-lg transition-all"
                >
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-14 h-14 bg-[#e26f57] rounded-xl flex items-center justify-center">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl mb-3">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Team Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://soon-agency.com/wp-content/uploads/2026/03/0S6A3750-scaled.jpg"
                alt="Notre équipe Soon"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Engagement Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-white p-8 rounded-tl-[3rem] rounded-br-[3rem] shadow-xl text-center"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-lg font-medium">B-Corp</div>
              <div className="text-sm text-gray-600">En cours</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
