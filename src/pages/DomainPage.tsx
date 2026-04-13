import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTASection } from '../components/CTASection';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface DomainPageProps {
  id: string;
}

const domainData: Record<string, any> = {
  'branding': {
    title: 'Design de marque',
    subtitle: 'Création d\'identités visuelles fortes et d\'expériences utilisateur mémorables.',
    image: 'https://soon-agency.com/wp-content/uploads/2025/01/montage-brand.jpg',
    description: 'Notre pôle créatif conçoit des marques qui marquent les esprits. De la création de logo à la charte graphique complète, en passant par l\'UX/UI design, nous façonnons des identités visuelles uniques, organiques et asymétriques qui traduisent l\'essence de votre entreprise.',
    benefits: [
      'Identité visuelle sur-mesure et impactante',
      'Design organique avec notre signature asymétrique',
      'Expérience utilisateur (UX) optimisée',
      'Charte graphique complète et déclinable'
    ],
    category: 'Identité Visuelle'
  },
  'strategie': {
    title: 'Stratégie de communication',
    subtitle: 'Accompagnement stratégique pour orienter vos décisions digitales avec pertinence.',
    image: 'https://soon-agency.com/wp-content/uploads/2024/07/Capture-decran-2024-07-18-a-10.14.39.png',
    description: 'Une communication efficace repose sur une stratégie solide. Nous analysons votre marché, vos cibles et vos objectifs pour définir un plan d\'action précis. Nos experts vous accompagnent dans le positionnement de votre marque pour garantir un ROI maximal sur toutes vos campagnes.',
    benefits: [
      'Audit et analyse de votre positionnement',
      'Définition des personas et parcours clients',
      'Plan de communication multicanal',
      'Stratégie de marque et brand content'
    ],
    category: 'Stratégie'
  },
  'web': {
    title: 'Webdesign',
    subtitle: 'Solutions techniques performantes et scalables pour tous vos projets digitaux.',
    image: 'https://soon-agency.com/wp-content/uploads/2023/07/backto.jpg',
    description: 'Nous développons des sites web, applications et plateformes sur-mesure à la pointe de la technologie. Notre expertise technique nous permet de relever vos défis les plus complexes tout en garantissant performance, sécurité et éco-conception.',
    benefits: [
      'Développement web sur-mesure (React, Node.js)',
      'Sites vitrines et e-commerce performants',
      'Architecture scalable et sécurisée',
      'Optimisation SEO technique et accessibilité'
    ],
    category: 'Web'
  },
  '3d-motion': {
    title: 'Vidéo & 3D',
    subtitle: 'Production de contenus visuels immersifs et de vidéos impactantes.',
    image: 'https://soon-agency.com/wp-content/uploads/2025/01/3d-render-soon-scaled-1.jpg',
    description: 'Donnez vie à vos projets grâce à l\'image animée et la modélisation 3D. Notre studio de production réalise des vidéos corporate, du motion design dynamique et des rendus 3D hyper-réalistes pour sublimer vos produits et vos messages.',
    benefits: [
      'Production vidéo corporate et publicitaire',
      'Motion design et animations 2D/3D',
      'Modélisation et rendu 3D de produits',
      'Prises de vue drone et reportages'
    ],
    category: '3D & Motion'
  },
  'social': {
    title: 'Réseaux sociaux',
    subtitle: 'Stratégies d\'acquisition et d\'engagement pour maximiser votre croissance.',
    image: 'https://soon-agency.com/wp-content/uploads/2023/07/site-web.jpg',
    description: 'Nous transformons vos réseaux sociaux en véritables leviers d\'acquisition. De la création de contenu à la gestion de campagnes publicitaires (Social Ads), nous construisons une communauté engagée autour de votre marque pour générer des leads qualifiés.',
    benefits: [
      'Community management et ligne éditoriale',
      'Création de contenus viraux (Reels, TikTok)',
      'Campagnes publicitaires (Meta, LinkedIn, Google)',
      'Analyse des performances et reporting'
    ],
    category: 'Social'
  },
  'acquisition': {
    title: 'Acquisition de leads',
    subtitle: 'Déploiement de campagnes d\'acquisition ciblées pour maximiser votre retour sur investissement.',
    image: 'https://soon-agency.com/wp-content/uploads/2024/07/AdobeStock_287295724-scaled.jpeg',
    description: 'Nous concevons des stratégies d\'acquisition pour attirer et convertir vos prospects. Grâce à une approche data-driven, nous optimisons vos campagnes sur l\'ensemble des canaux pertinents pour garantir une croissance pérenne.',
    benefits: [
      'Génération de leads qualifiés',
      'Campagnes SEA et Social Ads optimisées',
      'Analyse de données et tracking',
      'Stratégies de conversion et d\'engagement'
    ],
    category: 'Acquisition'
  },
};

import { useParams } from 'react-router';

export default function DomainPage({ id }: DomainPageProps) {
  const params = useParams();
  const domainId = id || params.id || 'branding';
  const domain = domainData[domainId] || domainData['branding'];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": domain.title,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Soon Agency",
      "url": "https://soon-agency.com"
    },
    "description": domain.description,
    "areaServed": {
      "@type": "Country",
      "name": "France"
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={`${domain.title} | Expertise Soon Agency - ${domain.category}`}
        description={domain.subtitle + ' ' + domain.description}
        keywords={`${domain.title}, ${domain.category}, agence communication, Paris, Soon Agency`}
        url={`https://soon-agency.com/domaine/${domainId}`}
        canonical={`https://soon-agency.com/domaine/${domainId}`}
        structuredData={structuredData}
      />
      <Header />

      <Breadcrumb 
        items={[
          { label: 'Domaines d\'expertise', href: '/offres' },
          { label: domain.title, href: `/domaine/${id}` }
        ]} 
      />

      <main>
        {/* Hero Section du Domaine */}
        <section className="relative pt-20 pb-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-block mb-6 px-4 py-2 bg-[#f7ddd7] text-[#e26f57] rounded-full text-sm font-medium">
                  {domain.category}
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 font-medium tracking-tight text-gray-900">
                  {domain.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  {domain.subtitle}
                </p>

                <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                  {domain.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors shadow-lg shadow-[#e26f57]/20 font-medium"
                    >
                      Parlons de votre projet
                      <ArrowRight size={20} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
                  <ImageWithFallback
                    src={domain.image}
                    alt={domain.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent pointer-events-none" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Détails et bénéfices */}
        <section className="py-24 px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6">Notre approche pour votre réussite</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                L'expertise de Soon s'appuie sur une méthodologie éprouvée et une créativité sans limite.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {domain.benefits.map((benefit: string, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-white rounded-tl-[2rem] rounded-br-[2rem] shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <CheckCircle2 className="text-[#e26f57] shrink-0 mt-1" size={24} />
                  <p className="text-lg font-medium text-gray-800">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <CTASection variant="primary" />
      </main>

      <Footer />
    </div>
  );
}