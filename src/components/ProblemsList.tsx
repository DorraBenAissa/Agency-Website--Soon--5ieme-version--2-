import { motion } from 'motion/react';
import BrandFragmentedIcon from '../imports/BrandFragmentedIcon';
import CommunicationIcon from '../imports/CommunicationIcon';
import MultiProviderIcon from '../imports/MultiProviderIcon';
import CreativityIdeaStrategyStreamlineFreehand from '../imports/CreativityIdeaStrategyStreamlineFreehand';

export function ProblemsList() {
  const problems = [
    {
      icon: BrandFragmentedIcon,
      title: 'Identité de marque fragmentée',
      description: 'Votre image manque de cohérence entre vos différents canaux de communication physiques et digitaux.',
    },
    {
      icon: CommunicationIcon,
      title: 'Stratégie de communication décousue',
      description: 'Vos messages peinent à résonner auprès de votre cible et manquent d\'impact global.',
    },
    {
      icon: MultiProviderIcon,
      title: 'Gestion multi-prestataires complexe',
      description: 'Vous perdez du temps et de l\'énergie à coordonner plusieurs agences, freelances et médias.',
    },
    {
      icon: CreativityIdeaStrategyStreamlineFreehand,
      title: 'Manque de synergie et d\'acquisition',
      description: 'Vos actions marketing sont silotées et ne génèrent pas le retour sur investissement attendu.',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-4 py-2 bg-[#f7ddd7] text-[#e26f57] rounded-full text-sm font-medium">
            Vos enjeux
          </span>
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Les défis que vous rencontrez
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous comprenons les enjeux auxquels font face les marques modernes pour harmoniser leur communication globale.
          </p>
        </motion.div>

        {/* Two-column layout: list on left, image on right */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Vertical list of problems */}
          <div className="space-y-8">
            {problems.map((problem, index) => {
              const IconComponent = problem.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="bg-white p-6 rounded-tl-[3rem] rounded-br-[3rem] border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-6">
                    {/* Icon badge */}
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#e26f57] to-[#f7a68f] rounded-xl flex items-center justify-center shadow-lg shadow-[#e26f57]/20">
                        <div className="w-7 h-7 text-white" style={{ '--fill-0': 'currentColor' } as any}>
                          <IconComponent />
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-gray-900">
                        {problem.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1758691737045-3ece61135061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjBtZWV0aW5nJTIwYnJhaW5zdG9ybWluZ3xlbnwxfHx8fDE3NzU2MzcxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Équipe créative en réunion stratégique"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
              {/* Decorative badge overlay */}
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
                <div className="text-lg font-medium text-gray-900">Solutions 360°</div>
                <div className="text-sm text-gray-600">En cours</div>
              </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}