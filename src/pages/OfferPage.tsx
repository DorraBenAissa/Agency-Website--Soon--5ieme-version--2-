import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { OfferHero } from '../components/offers/OfferHero';
import { TrustedClients } from '../components/offers/TrustedClients';
import { ProblemSection } from '../components/offers/ProblemSection';
import { OfferSolutionSection } from '../components/offers/SolutionSection';
import { ProcessTimeline } from '../components/offers/ProcessTimeline';
import { IntermediateCTA } from '../components/offers/IntermediateCTA';
import { ProjectsCarousel } from '../components/ProjectsCarousel';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { WhyChooseSoon } from '../components/offers/WhyChooseSoon';
import { BlogAndNewsSection } from '../components/BlogAndNewsSection';
import { OfferFAQ } from '../components/offers/OfferFAQ';
import { LocationContactCTA } from '../components/offers/LocationContactCTA';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export default function OfferPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Offre Communication Globale 360° | Soon Agency"
        description="Confiez votre communication globale à Soon Agency. Une stratégie sur-mesure pour développer votre marque sur tous les canaux."
      />
      {/* Header Navigation */}
      <Header />

      {/* Breadcrumb */}
      <Breadcrumb 
        items={[
          { label: 'Offres', href: '/offres' },
          { label: 'Communication Globale 360°', href: '/offres/communication-globale' }
        ]} 
      />

      {/* Main Content - Following the exact zoning structure */}
      <main>
        {/* 1. Hero (H1 Offre) - Titre + sous-titre + visuel + 2 CTA + preuve sociale */}
        <OfferHero
          title="Communication Globale 360°"
          subtitle="Une synergie parfaite entre stratégie, identité visuelle, web et acquisition pour propulser votre marque"
          image="https://soon-agency.com/wp-content/uploads/2026/03/©Stephane_Gautier_28_05_24_00007-scaled.jpg"
          rating={4.9}
          reviewsCount={127}
        />

        {/* 2. Logos clients - Carrousel "Trusted by the best" */}
        <TrustedClients />

        {/* 3. Problématique cible - Texte éditorial */}
        <ProblemSection />

        {/* 4. Solution Soon - Texte + chiffres clés (gains) */}
        <OfferSolutionSection />

        {/* 5. Processus d'accompagnement - Timeline en vignettes */}
        <ProcessTimeline />

        {/* 6. CTA intermédiaire - Prise de RDV */}
        <IntermediateCTA />

        {/* 7. Cas clients liés - Carrousel projets */}
        <ProjectsCarousel theme="light" />

        {/* 8. Témoignages - Carrousel */}
        <TestimonialsCarousel />

        {/* 9. Pourquoi choisir Soon - Texte + image */}
        <WhyChooseSoon />

        {/* 10. Blog lié - Carrousel articles */}
        <BlogAndNewsSection />

        {/* 11. FAQ - Bloc accordéon */}
        <OfferFAQ />

        {/* 12. Localisation + CTA - Carte + contact */}
        <LocationContactCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
