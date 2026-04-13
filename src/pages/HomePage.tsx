import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { ClientsCarousel } from '../components/ClientsCarousel';
import { ProblemsList } from '../components/ProblemsList';
import { InterventionsSection } from '../components/InterventionsSection';
import { ProjectsCarousel } from '../components/ProjectsCarousel';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { SolutionSection } from '../components/SolutionSection';
import { StatsSection } from '../components/StatsSection';
import { BlogAndNewsSection } from '../components/BlogAndNewsSection';
import { CTASection } from '../components/CTASection';
import { FAQSection } from '../components/FAQSection';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Soon Agency",
    "image": "https://soon-agency.com/logo.png",
    "url": "https://soon-agency.com",
    "description": "Agence de communication 360° spécialisée en branding, stratégie digitale, webdesign, 3D & motion, acquisition et réseaux sociaux. Accompagnement des marques ambitieuses.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "14 Cours du Danube",
      "addressLocality": "Serris",
      "postalCode": "77700",
      "addressCountry": "FR"
    },
    "telephone": "+33185492288",
    "priceRange": "€€€",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "42"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "48.8407",
      "longitude": "2.7828"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/soon-agency",
      "https://www.instagram.com/soon.agency",
      "https://www.facebook.com/soon.agency"
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Soon | Agence de Communication 360° - Branding, Web, 3D & Acquisition"
        description="Soon accompagne les marques ambitieuses dans leur développement grâce à la créativité, à l'expertise technique et à une vision stratégique 360°. Design de marque, webdesign, vidéo 3D, acquisition de leads et stratégie digitale."
        keywords="agence communication, branding, stratégie digitale, webdesign, 3D motion, acquisition leads, réseaux sociaux, Paris, Val d'Europe"
        url="https://soon-agency.com"
        canonical="https://soon-agency.com"
        structuredData={structuredData}
      />
      <Header />
      <main>
        <HeroSection />
        <ClientsCarousel />
        <ProblemsList />
        <InterventionsSection />
        <ProjectsCarousel />
        <TestimonialsCarousel />
        <SolutionSection />
        <StatsSection />
        <BlogAndNewsSection />
        <FAQSection />
        <CTASection variant="secondary" />
      </main>
      <Footer />
    </div>
  );
}