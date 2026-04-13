import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles, Zap, Layers, Gauge } from 'lucide-react';

// Import des logos IA
import chatgptLogo from 'figma:asset/29d2b5c9ff5846c3209b7d3761da87befe7d40d6.png';
import fireflyLogo from 'figma:asset/a65ffaf833919e811c0ba0f2a1f8c17485b559a8.png';
import soraLogo from 'figma:asset/b9d0629ee9665d9d19ac951dab09e64aca1f091a.png';
import runwayLogo from 'figma:asset/bdf24b47bd6d03d329e5471da510caaf14a0cd34.png';
import klingLogo from 'figma:asset/2804932d82be5de38d62f1b04927da6a5c22e7e7.png';
import artlistLogo from 'figma:asset/45cec67f1dda57b133ddba4399385e86a1139213.png';
import nanoBananaLogo from 'figma:asset/42a1d46b11b352961ed2eb1cb9598e368d385e13.png';

// Veo 3 logo en URL externe HD
const veo3Logo = 'https://soon-agency.com/wp-content/uploads/2026/04/68ba8bf62b5c582312252d52_76pfKPKlLR3omj5p2zY5xgZxaHiKv0d_CsPrnoTImlI-3.png';

export function SolutionSection() {
  const aiAdvantages = [
    {
      icon: Zap,
      title: 'Plus de réactivité',
      description: 'Création et adaptation ultrarapide des contenus pour répondre aux besoins du marché en temps réel. Nous itérons et ajustons vos messages instantanément.',
      color: '#e26f57'
    },
    {
      icon: Layers,
      title: 'Plus de variantes',
      description: 'Générez des dizaines de variations visuelles et textuelles pour tester, comparer et optimiser chaque idée. Trouvez la version la plus performante grâce à l\'A/B testing intelligent.',
      color: '#e26f57'
    },
    {
      icon: Sparkles,
      title: 'Plus d\'expérimentation',
      description: 'Explorez librement de nouvelles directions créatives sans contraintes. L\'IA nous permet de tester des concepts audacieux et d\'innover en permanence.',
      color: '#e26f57'
    },
    {
      icon: Gauge,
      title: 'Plus d\'efficacité',
      description: 'Production accélérée et workflow optimisé. Nous concentrons notre expertise humaine sur la stratégie et la créativité pendant que l\'IA gère les tâches répétitives.',
      color: '#e26f57'
    }
  ];

  const aiTools = [
    { name: 'ChatGPT', logo: chatgptLogo },
    { name: 'Adobe Firefly', logo: fireflyLogo },
    { name: 'Sora', logo: soraLogo },
    { name: 'Runway', logo: runwayLogo },
    { name: 'Kling AI', logo: klingLogo },
    { name: 'Veo 3', logo: veo3Logo },
    { name: 'Artlist', logo: artlistLogo },
    { name: 'Nano Banana', logo: nanoBananaLogo }
  ];

  return (
    <>
      {/* Section 1: L'IA créative au quotidien + Avantages - Fond gris clair */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f7ddd7] rounded-full mb-6">
              <Sparkles className="w-5 h-5 text-[#e26f57]" strokeWidth={1.5} />
              <span className="text-sm font-medium text-gray-800">Innovation IA</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6">
              L'IA créative au quotidien
            </h2>
            <p className="text-2xl font-semibold text-[#e26f57] mb-4">
              Dans la prod now chez Soon
            </p>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Nous intégrons l'intelligence artificielle à chaque étape de notre processus créatif. Cette révolution technologique transforme notre façon de travailler et décuple notre capacité à innover pour vos projets. Découvrez comment l'IA booste notre créativité et notre efficacité.
            </p>
          </motion.div>

          {/* Avantages de l'IA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid md:grid-cols-2 gap-6">
              {aiAdvantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-tl-[3rem] rounded-br-[3rem] border-2 border-gray-100 hover:border-[#e26f57] hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-14 h-14 bg-[#f7ddd7] rounded-full flex items-center justify-center group-hover:bg-[#e26f57] transition-colors duration-300">
                        <Icon className="w-7 h-7 text-[#e26f57] group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-[#e26f57] transition-colors duration-300">
                          {advantage.title}
                        </h4>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-[4.5rem]">
                      {advantage.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Logos des outils IA - Fond blanc */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-[#e26f57] text-center mb-8">Nos outils IA d'expertise</h3>
            <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
              Nous maîtrisons les technologies d'IA générative les plus avancées pour créer des contenus visuels, textuels et vidéo exceptionnels.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              {aiTools.map((tool, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className={`w-full flex items-center justify-center cursor-pointer ${
                    tool.name === 'Veo 3' 
                      ? 'max-w-[280px] h-32' 
                      : tool.name === 'Sora'
                      ? 'max-w-[140px] h-16'
                      : 'max-w-[180px] h-20'
                  }`}
                >
                  <img 
                    src={tool.logo} 
                    alt={`Logo ${tool.name}`}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Notre espace créatif augmenté par l'IA - Fond gris clair */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="space-y-6">
                <h3 className="text-3xl">Notre espace créatif augmenté par l'IA</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Chez Soon, notre espace créatif est un véritable laboratoire d'idées où technologie et créativité humaine fusionnent. Entre briefing stratégique, brainstorming collaboratif, mood boards inspirants et prototypage rapide, l'IA amplifie chaque étape pour transformer vos idées en expériences visuelles percutantes et innovantes.
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                  <div className="px-4 py-2 bg-[#f7ddd7] text-gray-800 rounded-full text-sm">Mood boards</div>
                  <div className="px-4 py-2 bg-[#f7ddd7] text-gray-800 rounded-full text-sm">Prototypage rapide</div>
                  <div className="px-4 py-2 bg-[#f7ddd7] text-gray-800 rounded-full text-sm">IA générative</div>
                  <div className="px-4 py-2 bg-[#f7ddd7] text-gray-800 rounded-full text-sm">Design thinking</div>
                  <div className="px-4 py-2 bg-[#f7ddd7] text-gray-800 rounded-full text-sm">Prompt engineering</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-1 lg:order-2"
            >
              <div className="rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden shadow-2xl">
                <video
                  src="https://soon-agency.com/wp-content/uploads/2026/03/Show_reel_1920x1080_33s_01.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  aria-label="Showreel de l'agence Soon présentant nos projets créatifs"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}