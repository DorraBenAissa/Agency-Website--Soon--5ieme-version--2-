import { Header } from '../components/Header';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { AgencyHero } from '../components/agency/AgencyHero';
import { HistoryCarousel } from '../components/agency/HistoryCarousel';
import { ValuesSection } from '../components/agency/ValuesSection';
import { SolutionsCarousel } from '../components/agency/SolutionsCarousel';
import { DifferentiatorsSection } from '../components/agency/DifferentiatorsSection';
import { TeamCarousel } from '../components/agency/TeamCarousel';
import { StatsSection } from '../components/StatsSection';
import { DetailedExpertiseSection } from '../components/DetailedExpertiseSection';
import { ProjectsCarousel } from '../components/ProjectsCarousel';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { LocationCTA } from '../components/agency/LocationCTA';
import { Footer } from '../components/Footer';

export default function AgencyPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="L'Agence Soon | Communication 360° & Branding - Paris Val d'Europe"
        description="Découvrez l'agence Soon, votre partenaire pour une communication globale. Expertise en branding, stratégie digitale, webdesign, 3D motion et acquisition. Équipe créative à Paris."
        keywords="agence communication Paris, branding, stratégie digitale, agence créative, Soon Agency, Val d'Europe"
        url="https://soon-agency.com/agence"
        canonical="https://soon-agency.com/agence"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "Soon Agency",
            "description": "Agence de communication 360° spécialisée en branding, stratégie digitale et création de contenu.",
            "url": "https://soon-agency.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "14 Cours du Danube",
              "addressLocality": "Serris",
              "postalCode": "77700",
              "addressCountry": "FR"
            }
          }
        }}
      />
      {/* Header Navigation */}
      <Header />

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "L'agence", href: '/agence' }]} />

      {/* Main Content - Following the exact zoning structure */}
      <main>
        {/* 1. Hero (H1) - Titre + sous-titre + visuel */}
        <AgencyHero />

        {/* 2. Historique - Carrousel chronologique */}
        <HistoryCarousel />

        {/* 3. Valeurs & engagements - Texte + photo en 2 colonnes */}
        <ValuesSection />

        {/* 4. Solutions (domaines d'intervention) - Carrousel de cards */}
        <SolutionsCarousel />

        {/* 5. Ce qui nous rend différents - 4 vignettes comparatives */}
        <DifferentiatorsSection />

        {/* 6. Équipe - Carrousel collaborateurs */}
        <TeamCarousel />

        {/* 7. Chiffres clés - Vignettes */}
        <StatsSection />

        {/* 8. Expertise Détaillée */}
        <DetailedExpertiseSection />

        {/* 9. Cas clients - Projets Récents (Focus Restauration) */}
        <ProjectsCarousel />

        {/* 10. Témoignages - Carrousel avis clients */}
        <TestimonialsCarousel />

        {/* 10. CTA final - Bloc prise de RDV + localisation */}
        <LocationCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}