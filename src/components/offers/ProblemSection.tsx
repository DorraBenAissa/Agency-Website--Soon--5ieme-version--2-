import { motion } from 'motion/react';

interface ProblemSectionProps {
  title?: string;
  content?: string[];
}

export function ProblemSection({
  title = "Le défi que vous rencontrez",
  content = [
    "Votre identité de marque est fragmentée selon les supports. Votre site web, vos campagnes d'acquisition et vos prises de parole sociales racontent des histoires différentes, diluant la force de votre message.",
    "Vos équipes perdent un temps précieux à coordonner de multiples prestataires (agence web, agence media, studio de créa) qui travaillent en silos et peinent à s'aligner sur une vision commune.",
    "Vous avez besoin d'une agence partenaire capable de comprendre vos enjeux stratégiques à 360° et de déployer une expérience de marque cohérente et mémorable sur tous vos canaux."
  ]
}: ProblemSectionProps) {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-12 text-center">{title}</h2>
          
          <div className="space-y-8">
            {content.map((paragraph, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-100 shadow-sm"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#e26f57] rounded-full flex items-center justify-center text-white font-medium">
                    {index + 1}
                  </div>
                  <p className="text-lg text-gray-700 leading-relaxed flex-1">
                    {paragraph}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 p-8 bg-gradient-to-br from-[#f7ddd7] to-[#fef3f0] rounded-tl-[4rem] rounded-br-[4rem] border-2 border-[#e26f57]/20 text-center"
          >
            <p className="text-xl text-gray-800 italic">
              "Nous comprenons ces défis. C'est exactement pour cela que nous avons développé notre approche unique."
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
