import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { TrustedClients } from '../components/offers/TrustedClients';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQSection } from '../components/FAQSection';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { DecorativeArrow } from '../components/DecorativeArrow';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Contactez-nous | Soon Agency - Parlons de votre projet"
        description="Besoin d'aide pour votre projet de communication ? Contactez Soon Agency pour en discuter avec notre équipe d'experts. Réponse garantie sous 24h."
        keywords="contact agence communication, devis communication, Soon Agency contact, projet communication"
        url="https://soon-agency.com/contact"
        canonical="https://soon-agency.com/contact"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "Soon Agency",
            "telephone": "+33185492288",
            "email": "contact@soon-agency.com",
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
      <Header />

      <Breadcrumb items={[{ label: 'Contact', href: '/contact' }]} />

      {/* Formulaire + Info */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Formulaire */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl mb-6">Envoyez-nous un message</h2>
              <p className="text-gray-600 mb-8">
                Remplissez ce formulaire, nous vous répondons sous 24h.
              </p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2">Prénom *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                      placeholder="Jean"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Nom *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                      placeholder="Dupont"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                    placeholder="jean.dupont@exemple.com"
                  />
                </div>

                <div>
                  <label className="block mb-2">Téléphone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="block mb-2">Entreprise</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                    placeholder="Votre entreprise"
                  />
                </div>

                <div>
                  <label className="block mb-2">Type de projet *</label>
                  <select
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="site-web">Site web</option>
                    <option value="app-web">Application web</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="refonte">Refonte</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2">Message *</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#e26f57] transition-colors resize-none"
                    placeholder="Décrivez votre projet..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#e26f57] text-white rounded-full hover:bg-[#d45a42] transition-colors shadow-lg shadow-[#e26f57]/20"
                >
                  Envoyer le message
                  <Send size={20} />
                </motion.button>

                <p className="text-sm text-gray-500 text-center">
                  En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </form>
            </motion.div>

            {/* Coordonnées + Carte */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl mb-6">Nos coordonnées</h2>

                {/* Bureau Val d'Europe */}
                <div className="bg-gradient-to-br from-[#f7ddd7] to-white p-8 rounded-tl-[4rem] rounded-br-[4rem] border border-[#e26f57]/20 mb-6">
                  <h3 className="text-2xl mb-4 text-[#e26f57]">Bureau Val d'Europe</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-gray-400 flex-shrink-0 mt-1" size={20} />
                      <div>Immeuble Jazz, 26 avenue Hergé<br />77700 Chessy - Val d'Europe</div>
                    </div>
                    <a href="mailto:hello@soon-agency.com" className="flex items-center gap-3 hover:text-[#e26f57] transition-colors">
                      <Mail size={20} className="text-gray-400" />
                      <span>hello@soon-agency.com</span>
                    </a>
                    <div className="flex items-start gap-3 pt-3 border-t border-gray-200">
                      <Clock size={20} className="text-gray-400 flex-shrink-0 mt-1" />
                      <div>
                        <div>Lundi - Vendredi</div>
                        <div className="text-gray-500">8h00 - 19h00</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="bg-gray-100 rounded-tl-[4rem] rounded-br-[4rem] h-80 border border-gray-200 overflow-hidden shadow-inner relative group isolate">
                  <iframe
                    title="Google Maps - Agence Soon"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    className="rounded-tl-[4rem] rounded-br-[4rem]"
                    src="https://maps.google.com/maps?q=Soon%20Agency%20Chessy&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <a
                    href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x47e604b94b97d90b:0x731091b16d4f1494?sa=X&ved=1t:8290&ictx=111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-6 left-6 bg-white/90 backdrop-blur text-gray-900 px-5 py-2.5 rounded-full font-medium text-sm hover:bg-[#e26f57] hover:text-white transition-all shadow-lg flex items-center gap-2 z-10"
                  >
                    <MapPin size={16} />
                    Ouvrir dans Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logos Clients */}
      <TrustedClients />

      {/* Témoignages */}
      <TestimonialsCarousel />

      {/* FAQ */}
      <FAQSection />

      <Footer />
    </div>
  );
}