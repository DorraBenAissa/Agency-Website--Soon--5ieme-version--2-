import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Code, ChevronRight } from 'lucide-react';
import DesignToolMagicWandStreamlineFreehand from '../imports/DesignToolMagicWandStreamlineFreehand';
import Group from '../imports/Group-7054-106970';
import MultimediaControlsButtonNextStreamlineFreehand from '../imports/MultimediaControlsButtonNextStreamlineFreehand';
import BusinessManagementTeamworkClapStreamlineFreehand from '../imports/BusinessManagementTeamworkClapStreamlineFreehand';
import LaptopComputerSmileyStreamlineFreehand from '../imports/LaptopComputerSmileyStreamlineFreehand';
import { DecorativeArrow } from './DecorativeArrow';

export function DetailedExpertiseSection() {
  const [activeTab, setActiveTab] = useState(0);

  const expertises = [
    {
      id: 'branding',
      icon: 'magic-wand',
      title: 'Design de marque',
      subtitle: 'Notre mission ? Établir un lien émotionnel fort avec vos clients pour les fidéliser durablement, car chaque entreprise mérite d’être racontée de manière brillante et cohérente avec une expérience visuelle captivante.',
      intro: 'Voici ce que nous proposons :',
      list: [
        'Logos uniques et inspirants',
        'Chartes graphiques complètes',
        'Packagings qui attirent l’œil',
        'Supports marketing harmonisés',
        'Visuels percutants pour les réseaux sociaux',
        'Déclinaisons sur tous vos points de contact'
      ],
      outro: [
        'Nous comprenons l’importance cruciale de votre image. C’est pourquoi nous faisons du design de marque un atout puissant pour votre succès. En collaborant étroitement avec vous, nous capturons vos valeurs, vos ambitions et votre vision pour une création d’identité visuelle qui résonne avec votre public cible.',
        'Investir dans une identité de marque forte vous permet de laisser une empreinte indélébile et de vous démarquer dans un marché concurrentiel.',
        'Chez Soon, nous nous engageons à vous fournir des solutions de branding visuel qui attirent l’attention et renforcent la confiance et la fidélité de vos clients, garantissant ainsi une croissance durable et un impact significatif.'
      ]
    },
    {
      id: 'strategie',
      icon: 'group',
      title: 'Stratégie de communication',
      subtitle: '',
      intro: 'De ce fait, nous mettons en place un plan de communication sur-mesure pour maximiser votre impact et faire entendre votre voix. Notre approche est basée sur une compréhension profonde de votre marché et de vos besoins, afin de créer des stratégies qui résonnent véritablement avec votre audience.',
      list: [
        'Analyse approfondie de votre marché',
        'Plans de communication stratégiques',
        'Contenus percutants et adaptés',
        'Campagnes publicitaires multi-canaux',
        'Optimisation de votre présence en ligne',
        'Suivi et analyse des performances'
      ],
      outro: [
        'Transformer vos ambitions en réalisations exceptionnelles est au cœur de notre expertise. Nous optimisons la résonance de votre message pour qu’il atteigne précisément vos cibles stratégiques.',
        'Convaincus de la nécessité d’une communication multi-canal percutante et intégrée, nous vous accompagnons à chaque étape du parcours client avec des solutions innovantes.',
        'Grâce à un suivi rigoureux des performances, nous affinons continuellement nos stratégies pour maximiser vos résultats. Avec nous, engagez le plein potentiel de votre communication comme moteur de croissance et de succès durable.'
      ]
    },
    {
      id: 'digital',
      icon: 'code',
      title: 'Webdesign',
      subtitle: '',
      intro: 'La première impression digitale est cruciale. Chez Soon nous allons bien au-delà de la simple fonctionnalité en webdesign. Chaque site internet reflète vos valeurs et capte l’attention. Transformez votre vision en un élément digital qui répond à vos objectifs professionnels.\n\nVotre site internet est bien souvent le premier point de contact entre votre entreprise et vos clients et c’est pour cette raison que l’on conçoit des sites qui répondent à coup sûr à vos besoins. Nous croyons que chaque site doit être une véritable extension de votre marque, reflétant vos valeurs et captivant l’attention dès les premiers instants pour générer du lead.',
      list: [
        'Création de sites web personnalisés et responsives',
        'Interfaces utilisateur intuitives',
        'Designs esthétiques et modernes',
        'Optimisation de l’expérience du client',
        'Fonctionnalités interactives et engageantes',
        'Maintenance et mise à jour régulière'
      ],
      outro: [
        'Nous nous engageons à créer des interfaces qui non seulement séduisent visuellement, mais offrent également une navigation fluide et agréable. Grâce à des fonctionnalités interactives, nous renforçons l’engagement de vos visiteurs et les incitons à découvrir davantage vos produits ou services. En collaborant avec notre agence de communication, vous bénéficiez d’un partenaire dédié à l’excellence de votre présence en ligne, prêt à adapter et faire évoluer votre site au fil du temps.'
      ]
    },
    {
      id: 'audiovisuel',
      icon: 'next',
      title: 'Vidéo & 3D',
      subtitle: '',
      intro: 'La communication visuelle, c’est notre terrain de jeu. Grâce à notre expertise en vidéo et 3D, nous transformons vos idées en contenus percutants. Que ce soit pour un lancement produit ou captiver vos clients, nos visuels font mouche.\n\nGrâce à notre expertise en vidéo et en 3D, nous répondons à vos besoins et à ceux de vos clients avec des contenus dynamiques et immersifs. Que vous souhaitiez présenter un nouveau produit, expliquer un concept complexe ou captiver votre audience, nos créations sont conçues pour laisser une empreinte durable.\n\nNotre équipe spécialisée dans le développement 3D et le support vidéo personnalisé s’engage à fournir des solutions adaptées à votre identité visuelle.',
      list: [
        'Production de vidéos',
        'Animation 3D',
        'Création de contenus immersifs',
        'Visualisations 3D de produits',
        'Effets spéciaux de pointe',
        'Scénarisation et storyboard'
      ],
      outro: [
        'Nous transformons vos idées en expériences visuelles marquantes en s’assurant que chaque image raconte une histoire et que chaque vidéo crée une connexion. En combinant créativité et expertise technique, nous produisons des contenus qui captent l’attention et engagent votre audience. De la conception initiale à la post-production, chaque étape est soigneusement planifiée pour garantir un résultat de haute qualité.'
      ]
    },
    {
      id: 'social',
      icon: 'clap',
      title: 'Réseaux sociaux',
      subtitle: 'Placez votre marque au centre de la communication',
      intro: 'Soon c’est une équipe d’experts et l’un de nos atouts majeurs consiste à utiliser les tendances actuelles et les techniques de marketing numériques les plus innovantes pour positionner votre marque là où les opportunités se créent, et ce grâce à la création de contenus originaux et engageants.\n\nNous nous efforçons de rester à la pointe des évolutions du marché pour vous offrir des solutions toujours plus efficaces et pertinentes.',
      list: [
        'Stratégies personnalisées',
        'Création de contenus percutants',
        'Gestion de votre communauté',
        'Campagnes publicitaires ciblées',
        'Analyse des performances et ajustements',
        'Veille des tendances actuelles'
      ],
      outro: [
        'En s’assurant que votre marque soit au cœur des discussions, nous transformons vos réseaux sociaux en véritables leviers de croissance pour faciliter la génération de leads. Notre approche repose sur une compréhension approfondie de votre audience et de ses attentes, afin de créer des interactions authentiques et durables.',
        'Nous élaborons des stratégies digitales sur mesure qui captivent et engagent votre communauté, tout en maximisant la visibilité de votre marque. Grâce à des campagnes publicitaires ciblées et à une analyse continue des performances, nous ajustons nos actions pour garantir des résultats optimaux pour un succès à long terme.'
      ]
    },
    {
      id: 'event',
      icon: 'smiley',
      title: 'Acquisition de leads',
      subtitle: 'Boostez votre croissance en attirant des leads qualifiés',
      intro: 'Boostez le développement de votre entreprise grâce à notre expertise en génération de leads. Nos solutions stratégiques transforment vos ambitions en réalité, pour une progression électrisante vers l’excellence.\n\nNous nous concentrons sur des stratégies ciblées et des solutions innovantes pour attirer des leads qualifiés et convertir vos prospects en clients fidèles. Nous utilisons une approche méthodique et data-driven pour maximiser l’efficacité de chaque campagne et garantir des résultats mesurables.',
      list: [
        'Définition de vos cibles (pré-lancements, lancements, post-lancements, congrès)',
        'Campagnes publicitaires performantes',
        'Optimisation de vos landing pages',
        'Génération de leads via les réseaux sociaux',
        'Techniques avancées de SEO et SEM',
        'Suivi et analyse des performances'
      ],
      outro: [
        'Grâce à notre savoir-faire, chaque lead généré sera une opportunité de croissance pour votre entreprise, et vos efforts seront convertis en résultats concrets. En définissant précisément vos cibles, nous assurons que vos messages atteignent les bonnes personnes au bon moment. Nos campagnes publicitaires sont conçues pour être percutantes et efficaces, maximisant votre retour sur investissement.'
      ]
    }
  ];

  return (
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
            Nos expertises en détail
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez comment nous aidons nos clients à atteindre leurs objectifs digitaux à travers nos 6 cœurs de métier.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Tabs Navigation */}
          <div className="lg:col-span-4 space-y-2">
            {expertises.map((exp, index) => {
              const Icon = exp.icon;
              const isActive = activeTab === index;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveTab(index)}
                  className={`w-full flex items-center justify-between p-4 md:p-5 rounded-tl-[2rem] rounded-br-[2rem] transition-all duration-300 group ${
                    isActive
                      ? 'bg-white shadow-xl shadow-gray-200/50 border border-gray-100 scale-105 z-10 relative'
                      : 'bg-transparent hover:bg-white hover:shadow-md border border-transparent text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 flex-shrink-0 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[#e26f57] shadow-md' : 'bg-[#f7ddd7]/50 group-hover:bg-[#f7ddd7]'}`}
                    >
                      <div className={`w-6 h-6 ${isActive ? 'icon-white' : 'icon-coral'}`}>
                        {Icon === 'magic-wand' && <DesignToolMagicWandStreamlineFreehand />}
                        {Icon === 'group' && <Group />}
                        {Icon === 'next' && <MultimediaControlsButtonNextStreamlineFreehand />}
                        {Icon === 'clap' && <BusinessManagementTeamworkClapStreamlineFreehand />}
                        {Icon === 'smiley' && <LaptopComputerSmileyStreamlineFreehand />}
                        {Icon === 'code' && <Code className={isActive ? 'text-white' : 'text-[#e26f57]'} size={24} strokeWidth={1.5} />}
                      </div>
                    </div>
                    <span className={`font-medium text-left transition-colors duration-300 ${isActive ? 'text-gray-900 text-lg' : 'text-gray-600 group-hover:text-gray-900'}`}>
                      {exp.title}
                    </span>
                  </div>
                  {isActive && <ChevronRight className="text-[#e26f57]" size={20} />}
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-8 md:p-12 rounded-tl-[4rem] rounded-br-[4rem] shadow-sm border border-gray-100"
              >
                {(() => {
                  const content = expertises[activeTab];
                  const Icon = content.icon;
                  return (
                    <div>
                      <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-[#f7ddd7]/50 text-[#e26f57] text-sm font-medium mb-8 border border-[#e26f57]/20">
                        {Icon === 'magic-wand' && <DesignToolMagicWandStreamlineFreehand size={18} strokeWidth={2} />}
                        {Icon === 'group' && <Group size={18} strokeWidth={2} />}
                        {Icon === 'next' && <MultimediaControlsButtonNextStreamlineFreehand size={18} strokeWidth={2} />}
                        {Icon === 'clap' && <BusinessManagementTeamworkClapStreamlineFreehand size={18} strokeWidth={2} />}
                        {Icon === 'smiley' && <LaptopComputerSmileyStreamlineFreehand size={18} strokeWidth={2} />}
                        {Icon === 'code' && <Code size={18} strokeWidth={2} />}
                        {content.title}
                      </div>

                      {content.subtitle && (
                        <h3 className="text-2xl md:text-3xl font-medium mb-8 text-gray-900 leading-tight">
                          {content.subtitle}
                        </h3>
                      )}

                      <div className="text-gray-600 space-y-6 text-lg leading-relaxed">
                        {content.intro.split('\n\n').map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}

                        <div className="bg-gray-50 rounded-tl-[4rem] rounded-br-[4rem] p-8 my-10 border border-gray-100">
                          <h4 className="text-xl font-semibold text-gray-900 mb-6">Notre proposition de valeur :</h4>
                          <div className="grid sm:grid-cols-2 gap-4">
                            {content.list.map((item, idx) => (
                              <div key={idx} className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-[#e26f57] rounded-full mt-2.5 shrink-0" />
                                <span className="text-gray-700 font-medium">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {content.outro.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}