import { useState, useEffect, useMemo } from 'react';
import { Header } from '../components/Header';
import { SEO } from '../components/SEO';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { OfferFAQ } from '../components/offers/OfferFAQ';
import { Footer } from '../components/Footer';
import { IntermediateCTA } from '../components/offers/IntermediateCTA';
import { articles as defaultArticles } from '../data/articles';
import { SERVER_URL } from '../utils/supabase/client';
import marieImage from 'figma:asset/e52e4c179c6716cb6754912f644a937a623dd99b.png';
import jeffImage from 'figma:asset/f1702cd78762361f151cf5764527d25492209944.png';
import julieImage from 'figma:asset/b403f5e928212abcbe3c6cfe221b6648b470ad67.png';
import marionImage from 'figma:asset/71dde5f014ba61b3a2daadf826c430578c81a8b4.png';
import morganImage from 'figma:asset/9e52c97b47a3017d7bc19c6d2c00bab32b92367f.png';
import gautierImage from 'figma:asset/dbd3f5ebdfc720c12aed89b85132ba1f435cfd52.png';

import { useParams } from 'react-router';

export default function ArticlePage({ id }: { id?: string }) {
  const params = useParams();
  // Support both explicit ID (legacy fallback) or slug from router
  const identifier = id || params.slug;
  const articleId = id ? parseInt(id, 10) : 0;
  
  const [article, setArticle] = useState(
    identifier 
      ? defaultArticles.find(a => a.slug === identifier || a.id.toString() === identifier) || defaultArticles[0]
      : defaultArticles[0]
  );
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    fetch(`${SERVER_URL}/blog`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          const found = d.find((a: any) => a.id == id);
          if (found) setArticle(found);
        }
      })
      .catch(console.error);
  }, [id]);

  const safeContent = article.content || '';

  const contentWithIds = safeContent.replace(/<h2>(.*?)<\/h2>/g, (match, title) => {
    const id = title.toLowerCase().replace(/[^a-z0-9àéèêîôûùç]+/gi, '-').replace(/(^-|-$)/g, '');
    return `<h2 id="${id}">${title}</h2>`;
  });

  const tableOfContents = useMemo(() => Array.from(safeContent.matchAll(/<h2>(.*?)<\/h2>/g)).map(match => {
    const title = match[1].replace(/<[^>]+>/g, '');
    const id = title.toLowerCase().replace(/[^a-z0-9àéèêîôûùç]+/gi, '-').replace(/(^-|-$)/g, '');
    return { id, title };
  }), [safeContent]);

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = tableOfContents
        .map(({ id }) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      let found = false;
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const heading = headingElements[i];
        const top = heading.getBoundingClientRect().top;
        // 150px offset to trigger when it's near the top of the viewport
        if (top < 150) {
          setActiveId(heading.id);
          found = true;
          break;
        }
      }
      
      // If we haven't scrolled past any heading, we could clear it or keep the first one.
      // Let's activate the first one if we're at the top, or keep empty if none.
      if (!found && headingElements.length > 0) {
        setActiveId(headingElements[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 100); // Initial check after render

    return () => window.removeEventListener('scroll', handleScroll);
  }, [tableOfContents]);

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title={`${article.title} | Blog Soon`}
        description={article.excerpt}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": article.title,
          "image": [article.image],
          "datePublished": article.date,
          "author": {
            "@type": "Person",
            "name": article.author
          },
          "publisher": {
            "@type": "Organization",
            "name": "Soon",
            "logo": {
              "@type": "ImageObject",
              "url": "https://soon-agency.com/logo.png"
            }
          }
        }}
      />
      <Header />

      <Breadcrumb 
        items={[
          { label: 'Blog', href: '/blog' },
          { label: article.title, href: `/blog/${article.id}` }
        ]} 
      />

      {/* Header Article */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-6 px-4 py-2 bg-[#e26f57] text-white rounded-full">
              {article.category}
            </div>

            <h1 className="text-5xl md:text-6xl mb-6">
              {article.title}
            </h1>

            <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
              {article.excerpt}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-12 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <User size={20} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Image principale */}
            <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={article.image}
                alt={article.title}
                className="w-full h-96 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Sommaire (Sidebar) */}
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-32">
                <h3 className="text-lg font-medium mb-4">Sommaire</h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item, index) => (
                    <a
                      key={index}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(item.id);
                        if (element) {
                          const y = element.getBoundingClientRect().top + window.scrollY - 100;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                      }}
                      className={`block py-2 px-4 rounded-lg transition-colors cursor-pointer ${
                        activeId === item.id 
                          ? 'text-[#e26f57] font-semibold bg-[#f7ddd7]' 
                          : 'text-gray-600 hover:text-[#e26f57] hover:bg-[#f7ddd7]/50'
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>

                {/* Social Share */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Share2 size={20} />
                    Partager
                  </h3>
                  <div className="flex gap-2">
                    <motion.a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#e26f57] hover:text-white transition-colors"
                    >
                      <Facebook size={18} />
                    </motion.a>
                    <motion.a
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#e26f57] hover:text-white transition-colors"
                    >
                      <Twitter size={18} />
                    </motion.a>
                    <motion.a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#e26f57] hover:text-white transition-colors"
                    >
                      <Linkedin size={18} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 prose prose-lg max-w-none prose-headings:font-normal prose-headings:text-gray-900 prose-a:text-[#e26f57]"
            >
              <div className="bg-[#f7ddd7] p-8 rounded-tl-[4rem] rounded-br-[4rem] mb-12 border-l-4 border-[#e26f57]">
                <p className="text-lg text-gray-800 italic mb-0">
                  {article.excerpt}
                </p>
              </div>

              <div dangerouslySetInnerHTML={{ __html: contentWithIds || '<p>Contenu en cours de rédaction...</p>' }} />

              {/* Author Bio */}
              <div className="bg-gradient-to-br from-[#f7ddd7] to-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-[#e26f57]/20 mt-12">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={
                        article.author === 'Marie' ? marieImage : 
                        article.author === 'Jeff' ? jeffImage : 
                        article.author === 'Julie' ? julieImage :
                        article.author === 'Marion' ? marionImage :
                        article.author === 'Morgan' ? morganImage :
                        article.author === 'Gautier Pernot' ? gautierImage :
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200"
                      }
                      alt={article.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">{article.author}</h3>
                    <div className="text-[#e26f57] mb-3">
                      {article.author === 'Marie' ? 'Directrice de création & Social Media Manager @ Soon' : 
                       article.author === 'Jeff' ? 'Multimedia Designer @ Soon' : 
                       article.author === 'Julie' ? 'Chargée de projet @ Soon' :
                       article.author === 'Marion' ? 'Motion Designer @ Soon' :
                       article.author === 'Morgan' ? 'Graphiste Multimedia @ Soon' :
                       article.author === 'Gautier Pernot' ? 'Directeur de création & CEO @ Soon' :
                       'Expert Digital @ Soon'}
                    </div>
                    <p className="text-gray-700">
                      {article.author === 'Marie' 
                        ? "Passionnée par la création visuelle et les stratégies sociales, Marie partage régulièrement son expertise pour aider les marques à se démarquer."
                        : article.author === 'Jeff'
                        ? "Passionné par la création multimédia, Jeff conçoit des expériences visuelles interactives et impactantes pour sublimer l'image des marques."
                        : article.author === 'Julie'
                        ? "Passionnée par la gestion de projets digitaux, Julie accompagne les marques dans la réussite de leurs stratégies en assurant une coordination fluide et efficace."
                        : article.author === 'Marion'
                        ? "Experte en animation et création vidéo, Marion donne vie aux idées en concevant des contenus dynamiques qui captivent et engagent l'audience."
                        : article.author === 'Morgan'
                        ? "Passionnée par le graphisme multimédia, Morgan conçoit des créations visuelles uniques pour enrichir l'identité des marques."
                        : article.author === 'Gautier Pernot'
                        ? "Fort d'une solide expertise en direction artistique et stratégique, Gautier pilote l'agence avec une vision innovante pour hisser les marques au sommet."
                        : `Passionné(e) par la stratégie digitale, ${article.author} partage régulièrement son expertise pour aider les marques à se démarquer.`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      <IntermediateCTA />
      <OfferFAQ />
      <Footer />
    </div>
  );
}