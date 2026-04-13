import { motion } from 'motion/react';
import { useRef, useState } from 'react';

// Import des logos clients
import miniLogo from 'figma:asset/107e48803bb41ac90492667554e76f4eab26689f.png';
import skodaLogo from 'figma:asset/1deeebf2a1462d09ab3e889a31d586f5d98ca814.png';
import hormeLogo from 'figma:asset/a86a2e9de9a1d7b129d2a8c0f715fe3ed3df166e.png';
import normaCapitalLogo from 'figma:asset/d4aa4c0af6b958bdcd3eb0e0a2fc88b4eed151a1.png';
import cbreLogo from 'figma:asset/4e9185f595ca7ff8b18ca42692812b685eac5114.png';
import eurocommercialLogo from 'figma:asset/72fe9e26f53e6cb1204f3edccd9df1dd31567699.png';
import klepierreLogo from 'figma:asset/63a322be0052e9a24f5638e2f3e388b2aad08d38.png';
import mcdLogo from 'figma:asset/ae5dae65464f8038839f01747c84be399b419bd7.png';
import leclercLogo from 'figma:asset/fcaeea12239e35aba95e11425d00f8b47c9a102a.png';
import bbpaLogo from 'figma:asset/2e6f4ab1b47bb51fac17f3c5f20acb900746fd68.png';
import espoLogo from 'figma:asset/84c6325e593beea124c58671bece33bc90e9019e.png';
import samsungLogo from 'figma:asset/f2e8e9991a4d8481e7b8b278874704565b96b6f3.png';
import printempsLogo from 'figma:asset/a3d8a277673b277f90e274f8c1eef2bcd36bc9cb.png';
import evianLogo from 'figma:asset/a01db7a13a10bf750d0f441f04a419df09e7e937.png';

function ClientBrand({ client }: { client: { name: string; domain: string; logoUrl?: string; blackLogo?: boolean } }) {
  const [imgState, setImgState] = useState<'provided' | 'clearbit' | 'favicon' | 'text'>(
    client.logoUrl ? 'provided' : 'clearbit'
  );

  if (imgState === 'text') {
    return (
      <div className="text-xl font-bold text-gray-400/80 hover:text-gray-900 transition-colors cursor-default tracking-wide uppercase px-4 whitespace-nowrap">
        {client.name}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 justify-center" title={client.name}>
      <div className={`${
        client.blackLogo ? 'h-28 w-52' : 'h-20 w-40'
      } bg-white rounded-lg flex items-center justify-center p-2`}>
        <img
          src={
            imgState === 'provided'
              ? client.logoUrl
              : imgState === 'clearbit'
              ? `https://logo.clearbit.com/${client.domain}`
              : `https://www.google.com/s2/favicons?domain=${client.domain}&sz=128`
          }
          alt={`${client.name} logo`}
          onError={() => {
            if (imgState === 'provided') setImgState('clearbit');
            else if (imgState === 'clearbit') setImgState('favicon');
            else setImgState('text');
          }}
          className={`w-full h-full object-contain transition-all duration-300 ${
            client.blackLogo 
              ? 'brightness-0 opacity-80 hover:opacity-100' 
              : 'grayscale opacity-70 hover:grayscale-0 hover:opacity-100'
          }`}
        />
      </div>
      {imgState === 'favicon' && (
        <span className="text-xl font-bold text-gray-400/80 uppercase tracking-wide whitespace-nowrap">
          {client.name}
        </span>
      )}
    </div>
  );
}

export function ClientsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  const clients = [
    { name: 'Westfield', domain: 'westfield.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/westfield-blanc-400px.png', blackLogo: true },
    { name: 'Viparis', domain: 'viparis.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/viparis-4.png', blackLogo: true },
    { name: 'SeaLife Paris', domain: 'visitsealife.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/sea-4.png', blackLogo: true },
    { name: 'Disney', domain: 'disney.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/disney-blnc-400px.png', blackLogo: true },
    { name: 'Canal+', domain: 'canalplus.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/canal-400px.png', blackLogo: true },
    { name: 'Covivio', domain: 'covivio.eu', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/covivo-4.png', blackLogo: true },
    { name: 'Giorgio Armani', domain: 'armani.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/armani-400px.png', blackLogo: true },
    { name: 'Victoria\'s Secret', domain: 'victoriassecret.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/victoria-400px.png', blackLogo: true },
    { name: 'Bic', domain: 'bic.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/bic-400px.png', blackLogo: true },
    { name: 'B&B hotels', domain: 'hotel-bb.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/bb-400px.png', blackLogo: true },
    { name: 'Radisson Hotels', domain: 'radissonhotels.com', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/radisson-400px.png', blackLogo: true },
    { name: 'Val d\'Europe', domain: 'valdeurope.fr', logoUrl: 'https://soon-agency.com/wp-content/uploads/2024/05/val-400px.png', blackLogo: true },
    { name: 'MINI', domain: 'mini.com', logoUrl: miniLogo },
    { name: 'Skoda', domain: 'skoda.com', logoUrl: skodaLogo },
    { name: 'Hormé', domain: 'horme.fr', logoUrl: hormeLogo },
    { name: 'Norma Capital', domain: 'normacapital.fr', logoUrl: normaCapitalLogo },
    { name: 'CBRE', domain: 'cbre.com', logoUrl: cbreLogo },
    { name: 'Eurocommercial', domain: 'eurocommercialproperties.com', logoUrl: eurocommercialLogo },
    { name: 'Klépierre', domain: 'klepierre.com', logoUrl: klepierreLogo }
  ];

  return (
    <section className="py-20 px-6 bg-white relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">
            Ils nous font confiance
          </p>
        </motion.div>

        <div className="overflow-hidden relative" ref={containerRef}>
          {/* Fading edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          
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
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="flex-shrink-0 flex items-center justify-center"
              >
                <ClientBrand client={client} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}