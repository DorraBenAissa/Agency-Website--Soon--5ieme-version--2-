import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function DifferentiatorsSection() {
  const differentiators = [
    {
      title: 'Approche stratégique',
      us: 'Audit complet et stratégie sur-mesure avant chaque projet',
      others: 'Solutions standardisées sans analyse préalable',
    },
    {
      title: 'Expertise technique',
      us: 'Technologies de pointe et architecture scalable',
      others: 'Solutions techniques basiques et peu évolutives',
    },
    {
      title: 'Suivi post-livraison',
      us: 'Accompagnement continu, formation et optimisations',
      others: 'Livraison puis relation commerciale limitée',
    },
    {
      title: 'Transparence totale',
      us: 'Accès temps réel aux avancements, KPIs et ROI',
      others: 'Reporting sporadique et indicateurs flous',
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
            Ce qui nous rend différents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une approche unique qui nous distingue clairement de nos concurrents.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {differentiators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-tl-[3rem] rounded-br-[3rem] overflow-hidden border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-xl transition-all"
            >
              <div className="p-8">
                <h3 className="text-2xl mb-8 text-center">{item.title}</h3>

                <div className="space-y-6">
                  {/* Soon */}
                  <div className="bg-gradient-to-br from-[#f7ddd7] to-[#fef3f0] p-6 rounded-xl border border-[#e26f57]/20">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-[#e26f57] rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm flex items-center justify-center shadow-md shadow-[#e26f57]/30">
                        <Check className="text-white" size={22} strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="text-sm text-[#e26f57] mb-2 font-bold uppercase tracking-wider">
                          Chez Soon
                        </div>
                        <div className="text-gray-900 leading-relaxed font-medium">
                          {item.us}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Others */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <div className="flex items-start gap-4 opacity-75">
                      <div className="flex-shrink-0 w-10 h-10 bg-gray-300 rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm flex items-center justify-center">
                        <X className="text-gray-600" size={22} strokeWidth={2.5} />
                      </div>
                      <div>
                        <div className="text-sm text-gray-500 mb-2 font-bold uppercase tracking-wider">
                          Ailleurs
                        </div>
                        <div className="text-gray-600 leading-relaxed font-medium">
                          {item.others}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
