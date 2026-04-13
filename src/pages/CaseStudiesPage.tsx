import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CaseStudiesFilters } from '../components/caseclients/CaseStudiesFilters';
import { CaseStudyCard } from '../components/caseclients/CaseStudyCard';
import { Pagination } from '../components/caseclients/Pagination';
import { LocationContactCTA } from '../components/offers/LocationContactCTA';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { caseStudies as defaultCaseStudies } from '../data/caseStudies';
import { SERVER_URL } from '../utils/supabase/client';

export default function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [serverCases, setServerCases] = useState<any[]>(defaultCaseStudies);
  const itemsPerPage = 9;

  useEffect(() => {
    fetch(`${SERVER_URL}/cases`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          setServerCases(d);
        }
      })
      .catch(console.error);
  }, []);

  const categories = ['Identité Visuelle', 'Web Design', 'Acquisition', '3D & Motion', 'Stratégie Digitale'];

  const allCaseStudies = serverCases.map(cs => ({
    ...cs,
    href: `/cas-clients/${cs.id}`
  }));

  // Filter by category and search
  const filteredCaseStudies = allCaseStudies.filter((caseStudy) => {
    const matchesCategory = activeCategory === 'Tous' || caseStudy.category === activeCategory;
    const matchesSearch = 
      caseStudy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseStudy.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCaseStudies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCaseStudies = filteredCaseStudies.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Portfolio & Réalisations | Soon Agency - Projets & Cas Clients"
        description="Découvrez nos projets et cas clients : branding, webdesign, stratégie digitale, 3D motion et acquisition. Résultats concrets et accompagnement sur-mesure."
        keywords="portfolio, cas clients, projets communication, réalisations Soon Agency, études de cas"
        url="https://soon-agency.com/cas-clients"
        canonical="https://soon-agency.com/cas-clients"
      />
      <Header />

      <Breadcrumb items={[{ label: 'Portfolio', href: '/cas-clients' }]} />

      {/* Hero */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl mb-6">
                Nos réalisations
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Découvrez comment nous avons transformé les défis de nos clients en succès mesurables.
              </p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">200+</div>
                  <div className="text-gray-600">Projets livrés</div>
                </div>
                <div className="h-12 w-px bg-gray-300" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">98%</div>
                  <div className="text-gray-600">Clients satisfaits</div>
                </div>
                <div className="h-12 w-px bg-gray-300" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">+145%</div>
                  <div className="text-gray-600">ROI moyen</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://soon-agency.com/wp-content/uploads/2026/03/0S6A3750-scaled.jpg"
                  alt="Nos cas clients"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <CaseStudiesFilters
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onSearchChange={setSearchQuery}
      />

      {/* Case Studies Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedCaseStudies.map((caseStudy) => (
              <CaseStudyCard key={caseStudy.id} {...caseStudy} />
            ))}
          </div>

          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Aucun cas client trouvé pour cette recherche.</p>
            </div>
          )}

          {filteredCaseStudies.length > itemsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </section>

      {/* Location + CTA */}
      <LocationContactCTA />

      <Footer />
    </div>
  );
}