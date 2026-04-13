import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { OfferHero } from '../components/offers/OfferHero';
import { InterventionsSection } from '../components/InterventionsSection';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { motion } from 'motion/react';

export default function OffersListPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Nos Offres | Soon Agency"
        description="Découvrez l'ensemble des offres d'accompagnement de Soon Agency : Branding, Web, Marketing digital."
      />
      {/* Header */}
      <Header />

      {/* Breadcrumb */}
      <Breadcrumb 
        items={[
          { label: 'Découvrir nos offres', href: '/offres' }
        ]} 
      />

      <main>
        {/* L'ancienne section Premium Offer qui était présente au-dessus */}
        <OfferHero 
          title="Communication Globale 360°"
          subtitle="Une synergie parfaite entre stratégie de marque, design web et acquisition pour propulser votre croissance."
          image="https://soon-agency.com/wp-content/uploads/2026/03/0S6A5645-scaled.jpg"
          rating={4.9}
          reviewsCount={127}
        />

        {/* Hero Section simple */}
        <section className="pt-20 pb-12 px-6 bg-gradient-to-br from-white to-gray-50">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-medium mb-6">
                Découvrir <span className="text-[#e26f57]">nos expertises</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                De la stratégie à la création, en passant par le développement technique, 
                découvrez comment nous accompagnons votre croissance avec une vision 360°.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Réutilisation de la section des interventions existante */}
        <InterventionsSection />

        {/* CTA */}
        <CTASection variant="secondary" />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
