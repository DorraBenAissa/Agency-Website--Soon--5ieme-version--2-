import { motion } from 'motion/react';
import { Target, Users, Rocket, HeartHandshake } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function WhyChooseSoon() {
  const reasons = [
    {
      icon: Target,
      title: 'Excellence reconnue',
      description: '350+ campagnes déployées avec succès et une réputation d\'excellence dans l\'industrie du digital.',
    },
    {
      icon: Users,
      title: 'Équipe senior',
      description: 'Des experts avec 10+ ans d\'expérience, pas de juniors sur vos projets stratégiques.',
    },
    {
      icon: Rocket,
      title: 'Résultats prouvés',
      description: '150+ clients satisfaits avec un ROI moyen de +145% sur leurs investissements digitaux.',
    },
    {
      icon: HeartHandshake,
      title: 'Partenaire long terme',
      description: 'Nous ne livrons pas seulement un projet, nous construisons une relation durable.',
    },
  ];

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
          <h2 className="text-4xl md:text-5xl mb-6">
            Pourquoi choisir Soon ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ce qui fait de nous le partenaire idéal pour votre transformation digitale.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://soon-agency.com/wp-content/uploads/2026/03/0S6A3704-Modifier-scaled.jpg"
                alt="L'équipe Soon en action"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Stats overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-tl-[2rem] rounded-br-[2rem] shadow-xl"
            >
              <div className="flex items-center gap-4">
                <div className="text-5xl">🏆</div>
                <div>
                  <div className="text-3xl font-bold text-[#e26f57]">350+</div>
                  <div className="text-gray-600">Campagnes déployées</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Reasons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex gap-6 bg-gray-50 p-6 rounded-tl-[3rem] rounded-br-[3rem] border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-md transition-all"
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#e26f57] to-[#d45a42] rounded-xl flex items-center justify-center text-white">
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">{reason.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Additional trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid md:grid-cols-4 gap-6"
        >
          {[
            { value: '15 ANS', label: 'D\'EXISTENCE' },
            { value: '98%', label: 'clients satisfaits' },
            { value: '200+', label: 'projets livrés' },
            { value: '50+', label: 'experts' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-[#f7ddd7] to-white rounded-tl-[3rem] rounded-br-[3rem] border border-[#e26f57]/20">
              <div className="text-4xl font-bold text-[#e26f57] mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}