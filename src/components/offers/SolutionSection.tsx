import { motion } from 'motion/react';
import { TrendingUp, Zap, Shield, Sparkles } from 'lucide-react';

export function OfferSolutionSection() {
  const benefits = [
    {
      icon: Zap,
      metric: '360°',
      label: 'Couverture stratégique',
    },
    {
      icon: TrendingUp,
      metric: '+145%',
      label: 'Engagement de marque',
    },
    {
      icon: Shield,
      metric: '100%',
      label: 'Cohérence identitaire',
    },
    {
      icon: Sparkles,
      metric: '+200%',
      label: 'Impact mémoriel',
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
            Notre solution globale Soon
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une approche unifiée qui synchronise votre identité visuelle, votre présence web, votre contenu 3D et vos événements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-[#f7ddd7] to-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-[#e26f57]/20">
              <h3 className="text-2xl mb-4">Stratégie & Identité Visuelle</h3>
              <p className="text-gray-700 leading-relaxed">
                Nous créons des marques mémorables, de la définition de votre plateforme de marque jusqu'à votre système de design global, pensé pour se décliner sur tous les supports.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#f7ddd7] to-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-[#e26f57]/20">
              <h3 className="text-2xl mb-4">Web & Expériences Immersives</h3>
              <p className="text-gray-700 leading-relaxed">
                Nous développons des écosystèmes digitaux performants et immersifs (Web 3D, WebGL) pour transformer vos utilisateurs en véritables ambassadeurs de votre marque.
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#f7ddd7] to-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-[#e26f57]/20">
              <h3 className="text-2xl mb-4">Acquisition & Performance</h3>
              <p className="text-gray-700 leading-relaxed">
                Nous transformons votre audience en clients fidèles avec des campagnes d'acquisition ciblées et des stratégies orientées vers le retour sur investissement.
              </p>
            </div>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-[#e26f57] to-[#d45a42] p-12 rounded-tl-[4rem] rounded-br-[4rem] text-white">
              <h3 className="text-3xl mb-12 text-center">Gains mesurables</h3>
              
              <div className="grid grid-cols-2 gap-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 backdrop-blur-sm p-6 rounded-tl-[3rem] rounded-br-[3rem] text-center border border-white/20"
                    >
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Icon size={24} />
                      </div>
                      <div className="text-4xl font-bold mb-2">{benefit.metric}</div>
                      <div className="text-white/90">{benefit.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-10 pt-8 border-t border-white/20 text-center">
                <p className="text-white/90 text-lg">
                  Résultats moyens constatés sur nos 50+ projets clients
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
