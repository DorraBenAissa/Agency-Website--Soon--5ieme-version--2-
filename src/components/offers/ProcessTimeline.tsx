import { motion } from 'motion/react';
import { Search, Lightbulb, Palette, Layers, Rocket, BarChart } from 'lucide-react';

export function ProcessTimeline() {
  const steps = [
    {
      icon: Search,
      number: '01',
      title: 'Audit & Immersion',
      duration: '1-2 semaines',
      description: 'Analyse de votre écosystème, de vos concurrents et de votre cible. Compréhension de vos enjeux business et communicationnels.',
      deliverables: ['Audit de marque', 'Benchmark concurrentiel', 'Diagnostic'],
    },
    {
      icon: Lightbulb,
      number: '02',
      title: 'Stratégie 360°',
      duration: '2 semaines',
      description: 'Définition de votre positionnement, des messages clés et du plan d\'action multicanal (print, digital, social media, event).',
      deliverables: ['Plateforme de marque', 'Stratégie éditoriale', 'Plan de communication'],
    },
    {
      icon: Palette,
      number: '03',
      title: 'Création & Identité',
      duration: '2-4 semaines',
      description: 'Conception créative et direction artistique. Déclinaison de l\'identité visuelle et conceptuelle sur tous vos points de contact.',
      deliverables: ['Charte graphique', 'Direction Artistique', 'Concepts créatifs'],
    },
    {
      icon: Layers,
      number: '04',
      title: 'Production Multicanale',
      duration: 'Variable',
      description: 'Création et exécution technique : développement web, design print, production photo/vidéo et rédaction de contenus.',
      deliverables: ['Site web', 'Supports Print', 'Contenus multimédias'],
    },
    {
      icon: Rocket,
      number: '05',
      title: 'Déploiement & Diffusion',
      duration: '1 semaine',
      description: 'Lancement des campagnes publicitaires, mise en ligne des plateformes digitales et diffusion des supports physiques.',
      deliverables: ['Mise en production', 'Campagne Media', 'Livrables physiques'],
    },
    {
      icon: BarChart,
      number: '06',
      title: 'Mesure & Optimisation',
      duration: 'Continu',
      description: 'Suivi des indicateurs de performance (KPIs), analyse des retombées et ajustement stratégique de vos actions.',
      deliverables: ['Reporting', 'Recommandations', 'Bilan de campagne'],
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
          <h2 className="text-4xl md:text-5xl mb-6">
            Notre processus d'accompagnement
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une méthodologie éprouvée en 6 étapes pour garantir le succès de votre projet.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 hidden lg:block" />

          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`grid lg:grid-cols-2 gap-8 items-center ${isEven ? '' : 'lg:text-right'}`}>
                    {/* Content */}
                    <div className={`${isEven ? 'lg:pr-12' : 'lg:pl-12 lg:order-2'}`}>
                      <div className="bg-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-[#e26f57] to-[#d45a42] rounded-xl flex items-center justify-center text-white flex-shrink-0">
                            <Icon size={28} />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-[#e26f57] font-medium mb-1">
                              Étape {step.number}
                            </div>
                            <h3 className="text-2xl">{step.title}</h3>
                          </div>
                          <div className="text-sm text-gray-500 px-3 py-1 bg-gray-100 rounded-full">
                            {step.duration}
                          </div>
                        </div>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {step.description}
                        </p>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-3">Livrables :</div>
                          <div className="flex flex-wrap gap-2">
                            {step.deliverables.map((item, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-[#f7ddd7] text-[#e26f57] rounded-full text-sm"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Number Badge (center on desktop) */}
                    <div className={`hidden lg:flex items-center justify-center ${isEven ? 'lg:order-2' : ''}`}>
                      <div className="w-16 h-16 bg-[#e26f57] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg z-10">
                        {index + 1}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
