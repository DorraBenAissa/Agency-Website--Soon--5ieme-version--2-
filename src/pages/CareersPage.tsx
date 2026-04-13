import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Heart, Users, TrendingUp, Coffee, Briefcase, MapPin, ArrowRight, Send } from 'lucide-react';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQSection } from '../components/FAQSection';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { SERVER_URL } from '../utils/supabase/client';
import marieImage from 'figma:asset/e52e4c179c6716cb6754912f644a937a623dd99b.png';
import jeffImage from 'figma:asset/f1702cd78762361f151cf5764527d25492209944.png';
import gautierImage from 'figma:asset/69f3b1af6e16f3f8262f03735160dde6c6b9f292.png';
import soonLogoHeroImage from 'figma:asset/9d3306ca7fa12b8a2cdd24f72382e3e22e584811.png';

export default function CareersPage() {
  const [openPositions, setOpenPositions] = useState<any[]>([
    {
      id: 1,
      title: 'Directeur Artistique 360°',
      type: 'CDI',
      location: 'Paris',
      team: 'Design',
      description: 'Prenez la direction créative de nos campagnes globales, du branding à l\'expérience digitale.',
    },
    {
      id: 2,
      title: 'Expert Acquisition de Trafic',
      type: 'CDI',
      location: 'Paris',
      team: 'Acquisition',
      description: 'Pilotez l\'organisation complète de nos campagnes d\'acquisition et le suivi des performances pour nos clients premiums.',
    },
    {
      id: 3,
      title: 'Motion Designer 3D',
      type: 'Freelance',
      location: 'Remote',
      team: 'Audiovisuel',
      description: 'Donnez vie aux interfaces et créez des animations 3D immersives pour nos campagnes digitales.',
    },
    {
      id: 4,
      title: 'Développeur Fullstack Three.js',
      type: 'CDI',
      location: 'Paris / Remote',
      team: 'Tech',
      description: 'Créez des expériences web immersives en intégrant la 3D temps réel aux interfaces modernes.',
    },
  ]);

  useEffect(() => {
    fetch(`${SERVER_URL}/jobs`)
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          setOpenPositions(d);
        }
      })
      .catch(console.error);
  }, []);

  const benefits = [
    {
      icon: Heart,
      title: 'Flexibilité et agilité depuis 2011',
      description: 'Une structure agile et réactive qui s\'adapte rapidement aux évolutions du marché et aux besoins de nos clients.',
    },
    {
      icon: TrendingUp,
      title: 'Créativité et innovation',
      description: 'Une approche créative qui repousse les limites et intègre les dernières technologies pour des solutions innovantes.',
    },
    {
      icon: Users,
      title: 'Communication humaine',
      description: 'Des relations authentiques et transparentes, fondées sur l\'écoute active et la proximité avec nos clients.',
    },
    {
      icon: Coffee,
      title: 'Engagement écologique',
      description: 'Une démarche écoresponsable intégrée à chaque projet pour minimiser notre impact environnemental.',
    },
  ];

  const teamTestimonials = [
    {
      name: 'Marie',
      role: 'Lead Developer',
      quote: 'Chez Soon, j\'ai trouvé un environnement où je peux grandir techniquement tout en gardant un équilibre de vie.',
      image: marieImage,
    },
    {
      name: 'Jeff',
      role: 'UX Designer',
      quote: 'Une équipe bienveillante, des projets passionnants et une vraie culture d\'entreprise. Je recommande !',
      image: jeffImage,
    },
    {
      name: 'Gautier',
      role: 'Manager',
      quote: 'Soon m\'a donné l\'opportunité de travailler sur des projets d\'envergure avec une grande autonomie.',
      image: gautierImage,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Nous Rejoindre | Carrières Soon Agency"
        description="Envie de rejoindre l'aventure Soon ? Découvrez nos offres d'emploi, notre culture d'entreprise et nos valeurs."
      />
      <Header />

      <Breadcrumb items={[{ label: 'Nous rejoindre', href: '/rejoindre' }]} />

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
                Rejoignez l'aventure Soon
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Construisez votre carrière dans une agence qui valorise le talent, l'innovation et le bien-être de ses équipes.
              </p>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">50+</div>
                  <div className="text-gray-600">Talents</div>
                </div>
                <div className="h-12 w-px bg-gray-300" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">4.8/5</div>
                  <div className="text-gray-600">Satisfaction</div>
                </div>
                <div className="h-12 w-px bg-gray-300" />
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#e26f57] mb-1">1</div>
                  <div className="text-gray-600">bureau à Val d'Europe</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={soonLogoHeroImage}
                  alt="L'équipe Soon"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pourquoi nous rejoindre */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Pourquoi nous ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une approche qui fait la différence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-lg transition-all text-center"
                >
                  <div className="w-16 h-16 bg-[#e26f57] rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Offres d'emploi */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Postes ouverts
            </h2>
            <p className="text-xl text-gray-600">
              Trouvez le poste qui correspond à vos compétences et ambitions.
            </p>
          </motion.div>

          <div className="space-y-6">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-lg transition-all flex flex-col md:flex-row gap-8"
              >
                {position.image && (
                  <div className="w-full md:w-48 h-48 flex-shrink-0">
                    <ImageWithFallback 
                      src={position.image} 
                      alt={position.title}
                      className="w-full h-full object-cover rounded-tl-[3rem] rounded-br-[3rem]"
                    />
                  </div>
                )}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 flex-1">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-[#e26f57] text-white rounded-full text-sm">
                        {position.type}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2">
                        <MapPin size={16} />
                        {position.location}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2">
                        <Briefcase size={16} />
                        {position.team}
                      </span>
                    </div>
                    <h3 className="text-2xl mb-3">{position.title}</h3>
                    <p className="text-gray-600">{position.description}</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors whitespace-nowrap"
                    >
                      Postuler
                      <ArrowRight size={18} />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages équipe - Carousel */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-6">
              Ce qu'en pensent nos équipes
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-[#e26f57]">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidature spontanée */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#f7ddd7] to-[#fef3f0]" id="candidature">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl mb-6 text-center">Candidature spontanée</h2>
            <p className="text-xl text-gray-600 mb-12 text-center">
              Vous ne trouvez pas le poste idéal ? Envoyez-nous votre candidature, nous sommes toujours à la recherche de talents !
            </p>

            <form className="bg-white p-8 rounded-2xl border border-[#e26f57]/20 shadow-lg space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2">Prénom *</label>
                  <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors" />
                </div>
                <div>
                  <label className="block mb-2">Nom *</label>
                  <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors" />
                </div>
              </div>

              <div>
                <label className="block mb-2">Email *</label>
                <input type="email" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors" />
              </div>

              <div>
                <label className="block mb-2">Poste recherché *</label>
                <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors" />
              </div>

              <div>
                <label className="block mb-2">CV (PDF) *</label>
                <input type="file" accept=".pdf" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors" />
              </div>

              <div>
                <label className="block mb-2">Lettre de motivation</label>
                <textarea rows={6} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors resize-none"></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors shadow-lg shadow-[#e26f57]/20"
              >
                Envoyer ma candidature
                <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      <Footer />
    </div>
  );
}