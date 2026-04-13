import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

interface OfferFAQProps {
  faqs?: Array<{ question: string; answer: string }>;
}

export function OfferFAQ({ faqs }: OfferFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const defaultFaqs = [
    {
      question: 'Quels sont les délais de développement ?',
      answer: 'Pour un projet de développement web complet, comptez entre 8 et 16 semaines selon la complexité. Nous établissons un planning détaillé dès le début du projet et nous engageons à respecter les jalons définis.',
    },
    {
      question: 'Quel est le budget à prévoir ?',
      answer: 'Un projet de développement web sur-mesure débute à partir de 15 000€. Le budget final dépend de la complexité, du nombre de fonctionnalités et du niveau de personnalisation souhaité. Nous proposons toujours un devis détaillé après analyse de vos besoins.',
    },
    {
      question: 'Proposez-vous de la maintenance après livraison ?',
      answer: 'Absolument ! Nous proposons plusieurs formules de maintenance : corrections de bugs, mises à jour de sécurité, évolutions fonctionnelles, et support technique. Notre objectif est d\'être votre partenaire sur le long terme.',
    },
    {
      question: 'Quelles technologies utilisez-vous ?',
      answer: 'Nous utilisons les technologies les plus modernes et éprouvées : React, Next.js, TypeScript pour le front-end, Node.js, PostgreSQL pour le back-end. Le choix des technologies est toujours adapté à vos besoins spécifiques.',
    },
    {
      question: 'Comment se passent les échanges pendant le projet ?',
      answer: 'Nous travaillons en méthodologie agile avec des points hebdomadaires. Vous avez accès à une plateforme de suivi en temps réel et un interlocuteur dédié disponible par email, téléphone ou visio.',
    },
    {
      question: 'Formez-vous nos équipes à l\'utilisation de la plateforme ?',
      answer: 'Oui, la formation fait partie intégrante de notre prestation. Nous formons vos équipes à l\'utilisation et à l\'administration de la plateforme, et fournissons une documentation complète.',
    },
  ];

  const faqList = faqs || defaultFaqs;

  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            Questions fréquentes
          </h2>
          <p className="text-xl text-gray-600">
            Tout ce que vous devez savoir sur cette offre.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqList.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white border border-gray-200 rounded-tl-[2rem] rounded-br-[2rem] overflow-hidden hover:border-[#e26f57]/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={24} className="text-[#e26f57]" />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 text-center p-8 bg-white rounded-tl-[3rem] rounded-br-[3rem] border border-gray-200"
        >
          <p className="text-lg text-gray-700 mb-4">
            Vous avez d'autres questions ?
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors"
            >
              Contactez-nous
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
