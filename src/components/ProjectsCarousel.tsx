import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { caseStudies as defaultCaseStudies } from '../data/caseStudies';
import { SERVER_URL } from '../utils/supabase/client';

export function ProjectsCarousel({ theme = 'coral' }: { theme?: 'coral' | 'light' }) {
  const [projects, setProjects] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch(`${SERVER_URL}/projects`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
            setProjects(d.map((p: any) => ({
                id: p.id,
                title: p.name,
                client: p.client,
                excerpt: p.problem,
                image: (p.images && p.images[0]) || p.image || defaultCaseStudies[0].image,
                href: `/cas-clients/${p.id}`,
                category: p.category || p.solution || 'Projet'
            })));
        } else {
            const firstProject = defaultCaseStudies.find(cs => cs.id === 2);
            const otherProjects = defaultCaseStudies.filter(cs => cs.id !== 2).slice(0, 5);
            setProjects([firstProject, ...otherProjects].filter(Boolean).map(cs => ({
                ...cs,
                href: `/cas-clients/${cs?.id}`
            })));
        }
      })
      .catch((e) => {
          console.error(e);
          const firstProject = defaultCaseStudies.find(cs => cs.id === 2);
          const otherProjects = defaultCaseStudies.filter(cs => cs.id !== 2).slice(0, 5);
          setProjects([firstProject, ...otherProjects].filter(Boolean).map(cs => ({
              ...cs,
              href: `/cas-clients/${cs?.id}`
          })));
      });
  }, []);

  const next = () => setActiveIndex((curr) => (curr + 1) % projects.length);
  const prev = () => setActiveIndex((curr) => (curr - 1 + projects.length) % projects.length);
  const goTo = (index: number) => setActiveIndex(index);

  if (projects.length === 0) return null;

  const isLight = theme === 'light';

  return (
    <section className={`py-24 px-6 ${isLight ? 'bg-white' : 'bg-[#e26f57]'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-['AktivGrotesk:Bold',sans-serif] font-bold tracking-tight ${isLight ? 'text-[#333]' : 'text-white'} mb-4`}>
            Nos projets récents
          </h2>
          <p className={`text-xl ${isLight ? 'text-gray-600' : 'text-white/90'} max-w-3xl mx-auto`}>
            Découvrez comment nous avons aidé nos clients à atteindre leurs objectifs avec notre approche asymétrique et organique.
          </p>
        </motion.div>

        {/* Coverflow Container */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center mt-12 perspective-1000">
          <AnimatePresence initial={false}>
            {projects.map((project, index) => {
              const total = projects.length;
              let offset = index - activeIndex;
              if (offset > Math.floor(total / 2)) offset -= total;
              if (offset < -Math.floor(total / 2)) offset += total;

              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              let scale = 1;
              let x = "-50%";
              let zIndex = 5;
              let brightness = 1;
              let opacity = 1;

              if (offset === 0) {
                  scale = 1;
                  x = "-50%";
                  zIndex = 5;
                  brightness = 1;
              } else if (offset === -1) {
                  scale = 0.85;
                  x = "-80%";
                  zIndex = 4;
                  brightness = 0.5;
              } else if (offset === 1) {
                  scale = 0.85;
                  x = "-20%";
                  zIndex = 4;
                  brightness = 0.5;
              } else if (offset === -2) {
                  scale = 0.7;
                  x = "-105%";
                  zIndex = 3;
                  brightness = 0.3;
              } else if (offset === 2) {
                  scale = 0.7;
                  x = "5%";
                  zIndex = 3;
                  brightness = 0.3;
              } else {
                  scale = 0.5;
                  x = offset < 0 ? "-130%" : "30%";
                  zIndex = 2;
                  opacity = 0;
              }

              return (
                <motion.div
                  key={project.id}
                  className="absolute top-1/2 left-1/2 w-[85vw] max-w-[960px] aspect-[2/1] rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden"
                  style={{ transformOrigin: 'center center' }}
                  initial={false}
                  animate={{
                      x,
                      y: "-50%",
                      scale,
                      zIndex,
                      filter: `brightness(${brightness})`,
                      opacity
                  }}
                  transition={{
                      duration: 0.6,
                      ease: [0.32, 0.72, 0, 1]
                  }}
                  onClick={() => !isActive && goTo(index)}
                >
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? 'cursor-default' : 'cursor-pointer'}`}
                  />
                  
                  {/* Overlay for active item */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                        className="absolute bottom-0 left-0 w-full h-[100px] md:h-[128px] backdrop-blur-[10px] bg-black/30 flex items-center px-6 md:px-12 gap-4 md:gap-6 border-t border-white/10"
                      >
                        <div className="w-12 h-12 md:w-[80px] md:h-[80px] bg-white rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden shadow-lg border-2 border-white/20">
                           <ImageWithFallback src={project.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-white flex-grow">
                          <h3 className="text-lg md:text-[24px] font-['Inter:Bold',sans-serif] font-bold leading-tight mb-1">{project.client || project.title}</h3>
                          <p className="text-xs md:text-[16px] font-['Inter:Regular',sans-serif] opacity-80 line-clamp-2 max-w-[715px] hidden sm:block">
                            {project.excerpt}
                          </p>
                        </div>
                        <a 
                          href={project.href} 
                          className="flex-shrink-0 px-4 py-2 md:px-6 md:py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-medium transition-colors backdrop-blur-sm text-sm md:text-base whitespace-nowrap"
                        >
                          Voir le projet
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-6 mt-12 md:mt-16">
          <button
            onClick={prev}
            className={`p-2 transition-colors ${isLight ? 'text-[#333] hover:text-[#e26f57]' : 'text-white/70 hover:text-white'}`}
            aria-label="Previous project"
          >
            <ArrowLeft size={24} strokeWidth={2} />
          </button>
          
          <div className="flex gap-2 items-center">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all rounded-full ${
                  i === activeIndex 
                    ? `w-3 h-2 ${isLight ? 'bg-[#333]' : 'bg-white'}` 
                    : `w-2 h-2 ${isLight ? 'bg-[#efefef] hover:bg-[#d0d0d0]' : 'bg-white/30 hover:bg-white/50'}`
                }`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
          
          <button
            onClick={next}
            className={`p-2 transition-colors ${isLight ? 'text-[#333] hover:text-[#e26f57]' : 'text-white/70 hover:text-white'}`}
            aria-label="Next project"
          >
            <ArrowRight size={24} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
