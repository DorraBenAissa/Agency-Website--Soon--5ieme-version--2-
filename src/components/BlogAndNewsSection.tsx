import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Calendar, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { articles as defaultArticles } from '../data/articles';
import { SERVER_URL } from '../utils/supabase/client';
import { DecorativeArrow } from './DecorativeArrow';

export function BlogAndNewsSection() {
  const [mixedContent, setMixedContent] = useState(
    defaultArticles.slice(0, 6).map(art => ({
      ...art,
      href: `/blog/${art.id}`,
      isNews: art.category === 'Actualité' || art.category === 'Entreprise' || art.category === 'Partenariat' || art.id >= 5
    }))
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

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
            fetchedData = [...fetchedData, ...blogPosts.map((p: any) => ({
              ...p,
              href: `/blog/${p.id}`,
              isNews: false,
              category: p.category || 'Article',
            }))];
          }
        }
        
        if (newsRes.ok) {
          const newsItems = await newsRes.json();
          if (Array.isArray(newsItems)) {
            fetchedData = [...fetchedData, ...newsItems.map((n: any) => ({
              ...n,
              href: `/blog/${n.id}`,
              isNews: true,
              category: n.category || 'Actualité',
              image: n.image || 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
            }))];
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
          fetchedData.sort((a, b) => parseDateStr(b.date || b.createdAt) - parseDateStr(a.date || a.createdAt));
          setMixedContent(fetchedData.slice(0, 6));
        }
      } catch (err) {
        console.error('Error fetching blog and news', err);
      }
    };
    fetchData();
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % mixedContent.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + mixedContent.length) % mixedContent.length);
  };

  // Calculate which cards to show (previous, current, next)
  const getVisibleCards = () => {
    const prevIndex = (currentIndex - 1 + mixedContent.length) % mixedContent.length;
    const nextIndex = (currentIndex + 1) % mixedContent.length;
    return {
      prev: mixedContent[prevIndex],
      current: mixedContent[currentIndex],
      next: mixedContent[nextIndex],
      prevIndex,
      currentIndex,
      nextIndex
    };
  };

  const visibleCards = getVisibleCards();

  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden" id="blog-et-actualites">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            Magazine & Actualités
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nos dernières réflexions sur le digital, le design, la technologie, et les actualités marquantes de l'agence.
          </p>
          <DecorativeArrow 
            type="arrow10" 
            className="absolute -right-8 top-0 w-12 h-32 text-[#e26f57] opacity-40 hidden xl:block"
          />
        </motion.div>

        {/* Curved Carousel with 3D Perspective */}
        <div className="relative mb-16" style={{ perspective: '2000px' }}>
          <div className="relative h-[520px] flex items-center justify-center">
            {/* Previous Card - Left Side */}
            <motion.div
              key={`prev-${visibleCards.prevIndex}`}
              initial={{ opacity: 0, x: -100, rotateY: -45, scale: 0.8 }}
              animate={{ opacity: 0.5, x: 0, rotateY: -35, scale: 0.75 }}
              exit={{ opacity: 0, x: -100, rotateY: -45, scale: 0.7 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute left-0 lg:left-8 z-0 hidden md:block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <BlogCard item={visibleCards.prev} isActive={false} />
            </motion.div>

            {/* Current Card - Center */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`current-${visibleCards.currentIndex}`}
                custom={direction}
                initial={{ opacity: 0, scale: 0.8, rotateY: direction > 0 ? 45 : -45 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, zIndex: 10 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: direction > 0 ? -45 : 45 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="relative z-10"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <BlogCard item={visibleCards.current} isActive={true} />
              </motion.div>
            </AnimatePresence>

            {/* Next Card - Right Side */}
            <motion.div
              key={`next-${visibleCards.nextIndex}`}
              initial={{ opacity: 0, x: 100, rotateY: 45, scale: 0.8 }}
              animate={{ opacity: 0.5, x: 0, rotateY: 35, scale: 0.75 }}
              exit={{ opacity: 0, x: 100, rotateY: 45, scale: 0.7 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute right-0 lg:right-8 z-0 hidden md:block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <BlogCard item={visibleCards.next} isActive={false} />
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 lg:-left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white border-2 border-gray-200 hover:border-[#e26f57] hover:bg-[#e26f57] hover:text-white rounded-full shadow-lg flex items-center justify-center transition-all"
            aria-label="Précédent"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 lg:-right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white border-2 border-gray-200 hover:border-[#e26f57] hover:bg-[#e26f57] hover:text-white rounded-full shadow-lg flex items-center justify-center transition-all"
            aria-label="Suivant"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {mixedContent.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#e26f57] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Aller à l'article ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 rounded-full hover:border-[#e26f57] transition-colors w-full sm:w-auto"
            >
              Tous les articles
              <ArrowUpRight size={20} strokeWidth={1.5} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Card Component
function BlogCard({ item, isActive }: { item: any; isActive: boolean }) {
  return (
    <article
      className={`bg-white border ${
        item.isNews ? 'border-[#e26f57]/30' : 'border-gray-100'
      } rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-xl transition-all w-[320px] md:w-[380px] flex flex-col ${
        isActive ? 'shadow-2xl' : 'shadow-md'
      }`}
      style={{ 
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden' 
      }}
    >
      <div className="relative h-56 overflow-hidden shrink-0">
        <ImageWithFallback
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <div
          className={`absolute top-4 left-4 px-3 py-1 backdrop-blur-sm rounded-full text-sm font-medium ${
            item.isNews ? 'bg-[#e26f57] text-white' : 'bg-white/90 text-gray-900'
          }`}
        >
          {item.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Calendar size={16} strokeWidth={1.5} />
            {item.date}
          </div>
          {!item.isNews && item.readTime && <div>{item.readTime} de lecture</div>}
        </div>
        <h3 className="text-xl mb-3 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
          {item.excerpt}
        </p>
        {isActive && (
          <motion.div whileHover={{ x: 5 }}>
            <Link
              to={item.href}
              className="inline-flex items-center gap-2 text-[#e26f57] font-medium mt-auto"
            >
              {item.isNews ? "Lire l'actualité" : "Lire l'article"}
              {item.isNews ? <ArrowRight size={18} strokeWidth={1.5} /> : <ArrowUpRight size={18} strokeWidth={1.5} />}
            </Link>
          </motion.div>
        )}
      </div>
    </article>
  );
}