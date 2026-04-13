import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function TrustedClients() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const clients = [
    { name: 'Westfield', domain: 'westfield.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/westfield-blanc-400px.png' },
    { name: 'Viparis', domain: 'viparis.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/viparis-4.png' },
    { name: 'SeaLife Paris', domain: 'visitsealife.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/sea-4.png' },
    { name: 'Disney', domain: 'disney.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/disney-blnc-400px.png' },
    { name: 'Canal+', domain: 'canalplus.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/canal-400px.png' },
    { name: 'Covivio', domain: 'covivio.eu', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/covivo-4.png' },
    { name: 'Giorgio Armani', domain: 'armani.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/armani-400px.png' },
    { name: "Victoria's Secret", domain: 'victoriassecret.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/victoria-400px.png' },
    { name: 'Bic', domain: 'bic.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/bic-400px.png' },
    { name: 'Blockchain @polytechnique', domain: 'polytechnique.edu', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/poly-400px.png' },
    { name: 'Fives industry can do it', domain: 'fivesgroup.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/fives-2-00px.png' },
    { name: 'B&B hotels', domain: 'hotel-bb.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/bb-400px.png' },
    { name: 'Radisson Hotels & restaurants', domain: 'radissonhotels.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/radisson-400px.png' },
    { name: 'Lets&go', domain: 'letsgo.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/leogo-400px.png' },
    { name: "Val d'europe", domain: 'valdeurope.fr', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/val-400px.png' },
    { name: "Fédération de l'industrie du béton", domain: 'fib.org', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/fib-400px.png' }
  ];

  useEffect(() => {
    // Scroll animation handled by motion config now
  }, []);

  return (
    <section className="py-16 px-6 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider flex items-center justify-center gap-2">
            <span className="w-8 h-px bg-[#e26f57]" />
            Ils nous font confiance
            <span className="w-8 h-px bg-[#e26f57]" />
          </p>
        </motion.div>

        <div className="overflow-hidden" ref={containerRef}>
          <motion.div
            className="flex gap-12 items-center w-max pr-12"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 60,
                ease: "linear",
              },
            }}
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center"
              >
                <img
                  src={client.logoUrl}
                  alt={`${client.name} logo`}
                  className="max-h-16 max-w-[160px] object-contain brightness-0 opacity-40 hover:opacity-100 transition-all duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://logo.clearbit.com/${client.domain}`;
                    target.onerror = () => {
                      target.src = `https://www.google.com/s2/favicons?domain=${client.domain}&sz=128`;
                    };
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
