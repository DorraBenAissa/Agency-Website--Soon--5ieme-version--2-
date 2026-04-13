import { motion } from 'motion/react';
import { MapPin, Mail, ArrowRight, Clock } from 'lucide-react';

export function LocationContactCTA() {
  const offices = [
    {
      city: 'Val d\'Europe',
      address: 'Immeuble Jazz, 26 avenue Hergé, 77700 Chessy - Val d\'Europe',
      email: 'hello@soon-agency.com',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            Rencontrons-nous
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Nos bureaux sont ouverts pour échanger sur votre projet autour d'un café.
          </p>
        </motion.div>

        {/* Map placeholder + Offices */}
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800 rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden h-96 border border-gray-700 relative group"
          >
            <iframe
              className="rounded-tl-[4rem] rounded-br-[4rem]"
              title="Google Maps - Agence Soon"
              width="100%"
              height="100%"
              style={{ border: 0 }}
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
          </motion.div>

          {/* Offices Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {offices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ x: 5 }}
                className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-tl-[4rem] rounded-br-[4rem] border border-gray-700 hover:border-[#e26f57]/50 transition-all"
              >
                <h3 className="text-2xl mb-6 text-[#e26f57]">{office.city}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="flex-shrink-0 mt-1 text-gray-400" size={20} />
                    <div className="text-gray-300">{office.address}</div>
                  </div>

                  <a
                    href={`mailto:${office.email}`}
                    className="flex items-center gap-3 text-gray-300 hover:text-[#e26f57] transition-colors"
                  >
                    <Mail size={20} className="text-gray-400" />
                    <span>{office.email}</span>
                  </a>

                  <div className="flex items-start gap-3 pt-4 border-t border-gray-700">
                    <Clock size={20} className="flex-shrink-0 mt-1 text-gray-400" />
                    <div>
                      <div className="text-gray-300">Lundi - Vendredi</div>
                      <div className="text-gray-400 text-sm">8h00 - 19h00</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-[#e26f57] to-[#d45a42] p-12 rounded-tl-[4rem] rounded-br-[4rem]">
            <h3 className="text-3xl mb-6">Démarrons votre projet ensemble</h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Réservez un créneau pour un premier échange de 30 minutes, gratuit et sans engagement.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://calendly.com/soon-agency"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#e26f57] rounded-full hover:bg-gray-100 transition-colors shadow-xl"
              >
                Réserver un créneau
                <ArrowRight size={20} />
              </motion.a>
              
              <motion.a
                href="mailto:hello@soon-agency.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-colors"
              >
                Nous écrire
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}