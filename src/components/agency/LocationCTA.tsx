import { motion } from 'motion/react';
import { MapPin, Mail, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router';

export function LocationCTA() {
  const offices = [
    {
      city: 'Val d\'Europe',
      address: 'Immeuble Jazz, 26 avenue Hergé',
      zipcode: '77700 Chessy - Val d\'Europe',
      email: 'hello@soon-agency.com',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#e26f57] to-[#d45a42] text-white">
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
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Nos bureaux sont ouverts pour échanger sur vos projets autour d'un café.
          </p>
        </motion.div>

        {/* Offices */}
        <div className="max-w-5xl mx-auto mb-12">
          {offices.map((office, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-tl-[4rem] rounded-br-[4rem] border border-white/20 hover:bg-white/15 transition-all flex flex-col md:flex-row gap-8 lg:gap-16 items-center"
            >
              <div className="flex-1 w-full">
                <h3 className="text-3xl mb-6">{office.city}</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md flex items-center justify-center">
                      <MapPin size={24} strokeWidth={1.5} />
                    </div>
                    <div className="text-lg pt-1">
                      <div>{office.address}</div>
                      <div>{office.zipcode}</div>
                    </div>
                  </div>

                  <a
                    href={`mailto:${office.email}`}
                    className="flex items-center gap-4 hover:text-white/80 transition-colors text-lg group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <Mail size={24} strokeWidth={1.5} />
                    </div>
                    <span>{office.email}</span>
                  </a>

                  <div className="flex items-start gap-4 pt-6 border-t border-white/20">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md flex items-center justify-center">
                      <Clock size={24} strokeWidth={1.5} />
                    </div>
                    <div className="text-lg pt-1">
                      <div>Lundi - Vendredi</div>
                      <div className="text-white/80">8h00 - 19h00</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-3/5 min-h-[350px] flex items-stretch">
                <iframe
                  className="w-full h-full min-h-[350px] rounded-tl-[4rem] rounded-br-[4rem] shadow-lg"
                  title={`Google Maps - Soon Agency ${office.city}`}
                  style={{ border: 0 }}
                  src="https://maps.google.com/maps?q=Soon%20Agency,%2026%20avenue%20Hergé,%20Chessy&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xl text-white/90 mb-8">
            Vous préférez un rendez-vous en visio ? Pas de problème !
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05, x: 5 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="https://calendly.com/agence-soon/rdv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#e26f57] rounded-full hover:bg-gray-100 transition-colors"
              >
                Prendre rendez-vous
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-colors"
              >
                Nous écrire
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}