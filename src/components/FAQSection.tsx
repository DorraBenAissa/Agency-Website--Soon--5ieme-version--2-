import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { SERVER_URL } from '../utils/supabase/client';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [mainAccordionOpen, setMainAccordionOpen] = useState<boolean>(false);
  const [faqs, setFaqs] = useState<any[]>([
    {
      question: 'Quels sont vos délais de réalisation ?',
      answer: 'Les délais varient selon la complexité du projet. En moyenne, un site vitrine demande 4 à 6 semaines, une application web 8 à 12 semaines. Nous établissons un planning détaillé lors du lancement du projet et nous nous engageons à respecter les deadlines convenues.',
    },
    {
      question: 'Proposez-vous un accompagnement après livraison ?',
      answer: 'Absolument ! Nous proposons différentes formules de maintenance et d\'accompagnement post-livraison : corrections de bugs, évolutions fonctionnelles, support technique, formation de vos équipes, optimisations continues. Notre objectif est d\'être votre partenaire sur le long terme.',
    },
    {
      question: 'Comment se déroule un projet chez Soon ?',
      answer: 'Notre méthodologie agile se déroule en 5 phases : (1) Découverte et audit - nous analysons vos besoins et objectifs, (2) Stratégie et wireframes - nous définissons l\'architecture et les parcours utilisateurs, (3) Design - nous créons les maquettes UI/UX, (4) Développement - nous codons votre solution, (5) Tests et déploiement - nous assurons la qualité et la mise en production.',
    },
    {
      question: 'Quels sont vos tarifs ?',
      answer: 'Nos tarifs sont adaptés à chaque projet en fonction de sa complexité, des fonctionnalités souhaitées et du niveau de personnalisation. Un site vitrine débute à partir de 5 000€, une application web à partir de 15 000€. Nous proposons toujours un devis détaillé et transparent après une première analyse de vos besoins.',
    },
    {
      question: 'Travaillez-vous avec des entreprises de toutes tailles ?',
      answer: 'Oui ! Nous accompagnons aussi bien des startups en phase de lancement que des PME et des grands groupes. Chaque projet est unique et nous adaptons notre approche à votre maturité digitale et vos objectifs business.',
    },
    {
      question: 'Assurez-vous le référencement (SEO) de nos sites ?',
      answer: 'Le SEO fait partie intégrante de notre approche. Nous optimisons systématiquement la structure technique, les performances, et le contenu de vos sites pour favoriser leur référencement naturel. Nous proposons également des prestations SEO avancées : audit SEO, stratégie de contenu, netlinking, suivi des positions.',
    },
  ]);

  useEffect(() => {
    fetch(`${SERVER_URL}/faq`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          setFaqs(d);
        }
      })
      .catch(console.error);
  }, []);

  // Generate FAQ Schema for SEO
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    let script = document.getElementById('faq-schema') as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = 'faq-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.innerText = JSON.stringify(faqSchema);

    return () => {
      const existingScript = document.getElementById('faq-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [faqs]);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Main Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-gray-200 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden"
        >
          <button
            onClick={() => setMainAccordionOpen(!mainAccordionOpen)}
            className="w-full px-8 py-8 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <div>
              <h2 className="text-4xl md:text-5xl mb-3">
                Questions fréquentes
              </h2>
              <p className="text-xl text-gray-600">
                Tout ce que vous devez savoir sur nos services et notre méthode de travail.
              </p>
            </div>
            <motion.div
              animate={{ rotate: mainAccordionOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 ml-6"
            >
              <ChevronDown size={32} className="text-[#e26f57]" />
            </motion.div>
          </button>

          {/* FAQ Items inside main accordion */}
          <motion.div
            initial={false}
            animate={{
              height: mainAccordionOpen ? 'auto' : 0,
              opacity: mainAccordionOpen ? 1 : 0,
            }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="p-8 pt-0 space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="border border-gray-200 rounded-tl-[2rem] rounded-br-[2rem] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-lg pr-8 font-medium">{faq.question}</span>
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
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}