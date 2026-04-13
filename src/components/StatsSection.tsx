import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { SERVER_URL } from '../utils/supabase/client';
import HumanResourcesBusinessmanStreamlineFreehand from '../imports/HumanResourcesBusinessmanStreamlineFreehand';
import BusinessDealHandshakeStreamlineFreehand from '../imports/BusinessDealHandshakeStreamlineFreehand';
import OptimizationConfigurationStreamlineFreehand from '../imports/OptimizationConfigurationStreamlineFreehand';
import AnalyticsBoardGraphLineStreamlineFreehand from '../imports/AnalyticsBoardGraphLineStreamlineFreehand';
import { DecorativeArrow } from './DecorativeArrow';

export function StatsSection() {
  const [content, setContent] = useState<any>({
    statsTitle: "Nos chiffres clés",
    statsSubtitle: "Des résultats concrets qui témoignent de notre expertise et de notre engagement."
  });

  useEffect(() => {
    fetch(`${SERVER_URL}/content`).then(r => r.json()).then(d => {
      if (d.home) setContent(prev => ({ ...prev, ...d.home }));
    }).catch(console.error);
  }, []);

  const stats = [
    {
      icon: 'projects',
      value: '+1500',
      label: 'Projets réalisés',
    },
    {
      icon: 'clients',
      value: '+150',
      label: 'Clients satisfaits',
    },
    {
      icon: 'campaigns',
      value: '+500',
      label: 'Campagnes déployées',
    },
    {
      icon: 'roi',
      value: '145%',
      label: 'ROI moyen client',
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#e26f57] to-[#d45a42] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            {content.statsTitle}
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {content.statsSubtitle}
          </p>
        </motion.div>

        {/* Decorative arrows */}
        <DecorativeArrow 
          type="arrow3" 
          className="absolute left-4 top-1/4 w-20 h-24 text-white opacity-10 hidden xl:block"
        />
        <DecorativeArrow 
          type="arrow5" 
          className="absolute right-8 bottom-1/4 w-24 h-20 text-white opacity-10 hidden xl:block"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 icon-white group-hover:scale-110 transition-all duration-300">
                  {stat.icon === 'projects' && <HumanResourcesBusinessmanStreamlineFreehand />}
                  {stat.icon === 'clients' && <BusinessDealHandshakeStreamlineFreehand />}
                  {stat.icon === 'campaigns' && <OptimizationConfigurationStreamlineFreehand />}
                  {stat.icon === 'roi' && <AnalyticsBoardGraphLineStreamlineFreehand />}
                </div>
                <div className="text-5xl md:text-6xl font-light mb-4 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-white/90 text-lg font-medium tracking-wide">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}