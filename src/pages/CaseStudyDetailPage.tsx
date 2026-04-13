import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import { ProjectsCarousel } from '../components/ProjectsCarousel';
import { OfferFAQ } from '../components/offers/OfferFAQ';
import { Footer } from '../components/Footer';
import { caseStudies as defaultCaseStudies } from '../data/caseStudies';
import { SERVER_URL } from '../utils/supabase/client';

import { useParams } from 'react-router';

export default function CaseStudyDetailPage({ id }: { id?: string }) {
  const params = useParams();
  const identifier = id || params.slug;
  const caseStudyId = id ? parseInt(id, 10) : 1;
  
  const [caseStudy, setCaseStudy] = useState(
    identifier
      ? defaultCaseStudies.find(c => c.slug === identifier || c.id.toString() === identifier) || defaultCaseStudies[0]
      : defaultCaseStudies[0]
  );

  useEffect(() => {
    fetch(`${SERVER_URL}/cases`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          const found = d.find((c: any) => c.id == identifier || c.slug === identifier);
          if (found) setCaseStudy(found);
        }
      })
      .catch(console.error);
  }, [identifier]);

  const objectives = [
    'Augmenter le taux de conversion',
    'Améliorer l\'expérience utilisateur',
    'Moderniser l\'identité visuelle',
    'Optimiser les performances',
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={`${caseStudy.title} | Cas Client Soon Agency - ${caseStudy.client}`}
        description={`Découvrez comment Soon a accompagné ${caseStudy.client} : ${caseStudy.description}`}
        keywords={`cas client, ${caseStudy.client}, ${caseStudy.category}, Soon Agency, étude de cas`}
        url={`https://soon-agency.com/cas-clients/${identifier}`}
        canonical={`https://soon-agency.com/cas-clients/${identifier}`}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": caseStudy.title,
          "description": caseStudy.description,
          "image": caseStudy.image,
          "author": {
            "@type": "Organization",
            "name": "Soon Agency"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Soon Agency",
            "logo": {
              "@type": "ImageObject",
              "url": "https://soon-agency.com/logo.png"
            }
          },
          "articleSection": caseStudy.category
        }}
      />
      <Header />

      <Breadcrumb 
        items={[
          { label: 'Portfolio', href: '/cas-clients' },
          { label: caseStudy.title, href: `/cas-clients/${caseStudy.id}` }
        ]} 
      />

      {/* Hero */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-6 px-4 py-2 bg-[#e26f57] text-white rounded-full">
              {caseStudy.category}
            </div>
            <h1 className="text-5xl md:text-6xl mb-6">
              {caseStudy.title}
            </h1>
            <p className="text-2xl text-[#e26f57] mb-12">
              Client : {caseStudy.client}
            </p>
            
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-96 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Context & Needs */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-6">Contexte & besoins</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {caseStudy.excerpt}
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Notre équipe a travaillé en étroite collaboration avec {caseStudy.client} pour comprendre leurs défis et proposer une solution sur-mesure adaptée à leurs ambitions de croissance.
                </p>
              </div>
              <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                  alt="Analyse"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center">Objectifs</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {objectives.map((objective, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-4 bg-white p-6 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-100"
                >
                  <CheckCircle className="text-[#e26f57] flex-shrink-0 mt-1" size={24} />
                  <p className="text-lg text-gray-700">{objective}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-12 text-center">Résultats obtenus</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {caseStudy.results && caseStudy.results.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 bg-gray-50 rounded-tl-[4rem] rounded-br-[4rem] text-center hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <TrendingUp className="mx-auto text-[#e26f57] mb-4" size={32} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{result.increase}</div>
                  <div className="text-sm text-gray-500 mb-4">{result.label}</div>
                  <div className="text-xs text-gray-400">
                    De {result.before} à {result.after}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#f7ddd7] to-[#fef3f0] p-12 rounded-tl-[4rem] rounded-br-[4rem] border-2 border-[#e26f57]/20"
          >
            <div className="text-6xl mb-6">💬</div>
            <p className="text-2xl text-gray-800 mb-8 italic">
              "Soon a transformé notre business. Les résultats ont dépassé toutes nos attentes. 
              Leur expertise technique et leur compréhension de nos enjeux business font vraiment la différence."
            </p>
            <div>
              <div className="font-medium text-lg">Direction</div>
              <div className="text-gray-600">{caseStudy.client}</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-6">
              Et si c'était votre projet ?
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Discutons de vos objectifs et voyons comment nous pouvons vous aider à les atteindre.
            </p>
            <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="btn-water inline-flex items-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full transition-colors shadow-lg shadow-[#e26f57]/20"
              >
                Parlons de votre projet
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Similar Cases */}
      <ProjectsCarousel />

      <Footer />
    </div>
  );
}