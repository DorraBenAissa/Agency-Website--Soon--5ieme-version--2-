import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CaseStudiesFilters } from '../components/caseclients/CaseStudiesFilters';
import { Pagination } from '../components/caseclients/Pagination';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { articles as defaultArticles } from '../data/articles';
import { SERVER_URL } from '../utils/supabase/client';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [serverArticles, setServerArticles] = useState<any[]>(defaultArticles);
  const itemsPerPage = 9;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, newsRes] = await Promise.all([
          fetch(`${SERVER_URL}/blog`),
          fetch(`${SERVER_URL}/news`)
        ]);
        
        let fetchedData: any[] = [];
        
        if (blogRes.ok) {
          const blogPosts = await blogRes.json();
          if (Array.isArray(blogPosts)) {
            fetchedData = [...fetchedData, ...blogPosts];
          }
        }
        
        if (newsRes.ok) {
          const newsItems = await newsRes.json();
          if (Array.isArray(newsItems)) {
            fetchedData = [...fetchedData, ...newsItems];
          }
        }

        if (fetchedData.length > 0) {
          const parseDateStr = (d: string | undefined): number => {
            if (!d) return 0;
            const t = Date.parse(d);
            if (!isNaN(t)) return t;
            const str = d.toLowerCase();
            const months: Record<string, number> = {'janvier': 0, 'février': 1, 'mars': 2, 'avril': 3, 'mai': 4, 'juin': 5, 'juillet': 6, 'août': 7, 'septembre': 8, 'octobre': 9, 'novembre': 10, 'décembre': 11};
            const parts = str.split(' ');
            if (parts.length >= 3 && months[parts[1]] !== undefined) {
                return new Date(parseInt(parts[2]), months[parts[1]], parseInt(parts[0])).getTime();
            }
            return 0;
          };
          // Sort by date descending
          fetchedData.sort((a, b) => parseDateStr(b.date || b.createdAt) - parseDateStr(a.date || a.createdAt));
          setServerArticles(fetchedData);
        }
      } catch (err) {
        console.error('Error fetching blog and news', err);
      }
    };
    fetchData();
  }, []);

  const categories = ['Branding', 'Tech & Web', 'Acquisition', '3D & Motion', 'Stratégie', 'Actualité'];

  const allArticles = serverArticles.map(art => {
    // Normalize date format
    let displayDate = art.date;
    if (!displayDate && art.createdAt) {
      try {
        const d = new Date(art.createdAt);
        if (!isNaN(d.getTime())) {
          displayDate = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
        } else {
          displayDate = art.createdAt;
        }
      } catch (e) {
        displayDate = art.createdAt;
      }
    }
    
    return {
      ...art,
      date: displayDate || 'Récemment',
      readTime: art.readTime || '3 min',
      href: `/blog/${art.id}`
    };
  });

  const featuredArticle = allArticles[0];
  const regularArticles = allArticles.slice(1);

  const filteredArticles = regularArticles.filter((article) => {
    const matchesCategory = activeCategory === 'Tous' || article.category === activeCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedArticles = filteredArticles.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Magazine Soon | Actualités, Insights & Tendances Communication"
        description="Découvrez nos articles et actualités sur la communication, le branding, le webdesign et le marketing digital. Conseils, tendances et analyses par Soon Agency."
        keywords="magazine, blog communication, tendances marketing, actualités digitales, insights branding"
        url="https://soon-agency.com/blog"
        canonical="https://soon-agency.com/blog"
      />
      <Header />

      <Breadcrumb items={[{ label: 'Magazine', href: '/blog' }]} />

      {/* Hero */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl mb-6">
              Blog & Actualités
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conseils, tutoriels et insights sur le digital, le design et le développement web.
            </p>
          </motion.div>

          {/* Featured Article */}
          {featuredArticle && (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-96 lg:h-auto">
                <ImageWithFallback
                  src={featuredArticle.image || ''}
                  alt={featuredArticle.title || 'Article à la une'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-[#e26f57] text-white rounded-full text-sm">
                    Article à la une
                  </span>
                </div>
              </div>

              <div className="p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="px-3 py-1 bg-[#f7ddd7] text-[#e26f57] rounded-full">
                    {featuredArticle.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{featuredArticle.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{featuredArticle.readTime}</span>
                  </div>
                </div>

                <h2 className="text-4xl mb-4">
                  {featuredArticle.title}
                </h2>

                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                <div className="text-gray-500 mb-6">Par {featuredArticle.author || 'Équipe Soon'}</div>

                <Link
                  to={featuredArticle.href}
                  className="inline-flex items-center gap-2 text-[#e26f57] hover:text-[#d45a42] font-medium hover:translate-x-1 transition-transform"
                >
                  Lire l'article
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </motion.article>
          )}
        </div>
      </section>

      {/* Filters */}
      <CaseStudiesFilters
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={(cat) => { setActiveCategory(cat); setCurrentPage(1); }}
        onSearchChange={(search) => { setSearchQuery(search); setCurrentPage(1); }}
      />

      {/* Articles List */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8">
            {paginatedArticles.map((article) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group bg-white rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-lg transition-all"
              >
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={article.image || ''}
                      alt={article.title || 'Article image'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="md:col-span-2 p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="px-3 py-1 bg-[#f7ddd7] text-[#e26f57] rounded-full">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{article.readTime} de lecture</span>
                      </div>
                    </div>

                    <h3 className="text-3xl mb-3 group-hover:text-[#e26f57] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 mb-4">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Par {article.author || 'Équipe Soon'}</span>
                      <Link
                        to={article.href}
                        className="inline-flex items-center gap-2 text-[#e26f57] hover:text-[#d45a42] hover:translate-x-1 transition-transform"
                      >
                        Lire l'article
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length > itemsPerPage && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}