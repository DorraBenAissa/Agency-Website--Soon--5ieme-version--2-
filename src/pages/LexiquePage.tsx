import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Breadcrumb } from '../components/Breadcrumb';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { SERVER_URL } from '../utils/supabase/client';

export default function LexiquePage() {
  const [activeLetter, setActiveLetter] = useState('A');
  const [lexiqueData, setLexiqueData] = useState<Record<string, any[]>>({
    A: [
      { term: 'A/B Testing', definition: 'Méthode de comparaison de deux versions d\'une campagne ou d\'une page web pour optimiser les performances et l\'acquisition.' },
      { term: 'Accessibilité (a11y)', definition: 'Pratique consistant à rendre les sites web et interfaces utilisables par tous, y compris les personnes en situation de handicap.' },
      { term: 'Acquisition', definition: 'Stratégie visant à attirer de nouveaux prospects et clients via différents canaux (SEO, SEA, Social Ads).' },
      { term: 'Affordance', definition: 'Capacité d\'un objet ou d\'une interface à suggérer sa propre utilisation (ex: un bouton avec une ombre qui a l\'air cliquable).' },
      { term: 'Audit', definition: 'Analyse approfondie de la communication, du site web ou de l\'image de marque pour identifier les axes d\'amélioration.' },
    ],
    B: [
      { term: 'Baseline', definition: 'Slogan ou phrase d\'accroche qui accompagne souvent un logo pour expliciter le positionnement de la marque.' },
      { term: 'Branding', definition: 'Création et gestion de l\'identité d\'une marque (logo, valeurs, charte graphique) pour la rendre unique et mémorable.' },
      { term: 'B2B / B2C', definition: 'Business to Business (entreprises) / Business to Consumer (particuliers), désignant la cible d\'une stratégie de communication.' },
    ],
    C: [
      { term: 'Charte Graphique', definition: 'Document de référence contenant toutes les règles d\'utilisation des éléments visuels d\'une marque (logo, couleurs, typographies).' },
      { term: 'CMJN / RVB', definition: 'Modes colorimétriques. CMJN (Cyan, Magenta, Jaune, Noir) pour l\'impression, RVB (Rouge, Vert, Bleu) pour les écrans.' },
      { term: 'Contraste', definition: 'Différence visuelle entre deux éléments (couleur, taille, forme) permettant de hiérarchiser l\'information.' },
      { term: 'Copywriting', definition: 'L\'art de rédiger des textes persuasifs dans le but d\'informer, de convaincre ou de vendre.' },
    ],
    D: [
      { term: 'Design System', definition: 'Ensemble de composants réutilisables et de règles visant à maintenir une cohérence visuelle sur tous les supports digitaux.' },
      { term: 'Direction Artistique', definition: 'Conception visuelle et esthétique globale d\'un projet de communication, garantissant la cohérence du message.' },
      { term: 'DPI / PPI', definition: 'Dots Per Inch / Pixels Per Inch. Mesure de la résolution d\'une image, cruciale pour l\'impression ou le web.' },
    ],
    E: [
      { term: 'E-réputation', definition: 'L\'image et la notoriété d\'une marque sur internet, façonnées par les avis, les réseaux sociaux et les médias.' },
      { term: 'Engagement', definition: 'Mesure de l\'interaction (likes, partages, commentaires) entre une communauté et les contenus d\'une marque.' },
      { term: 'Espace négatif', definition: 'L\'espace vide intentionnel autour des éléments d\'un design pour aérer la composition et guider l\'œil.' },
    ],
    F: [
      { term: 'Fil Rouge', definition: 'Le concept ou message central qui relie toutes les actions d\'une campagne de communication 360°.' },
      { term: 'Flat Design', definition: 'Style de design graphique minimaliste caractérisé par l\'absence d\'effets de profondeur (pas d\'ombres, de dégradés ou de textures).' },
      { term: 'Funnel de conversion', definition: 'Parcours qu\'emprunte un prospect, de la découverte de la marque jusqu\'à l\'action finale (achat, contact).' },
    ],
    G: [
      { term: 'Grille (Grid)', definition: 'Structure invisible composée de lignes et de colonnes, utilisée pour aligner et organiser les éléments d\'une mise en page.' },
      { term: 'Growth Hacking', definition: 'Ensemble de techniques marketing innovantes visant à générer une croissance rapide à moindre coût.' },
      { term: 'Guidelines', definition: 'Lignes directrices définissant les bonnes pratiques pour l\'utilisation de l\'identité de marque ou la création de contenu.' },
    ],
    H: [
      { term: 'Hashtag', definition: 'Mot-clé précédé du symbole #, utilisé sur les réseaux sociaux pour catégoriser le contenu et augmenter sa visibilité.' },
      { term: 'Header', definition: 'La partie supérieure d\'un site web, contenant généralement le logo, le menu de navigation et un appel à l\'action.' },
      { term: 'Hiérarchie visuelle', definition: 'Organisation des éléments graphiques pour guider l\'œil de l\'utilisateur vers les informations les plus importantes en premier.' },
    ],
    I: [
      { term: 'Iconographie', definition: 'Ensemble des icônes et symboles visuels utilisés dans une interface ou une identité de marque pour faciliter la compréhension.' },
      { term: 'Identité Visuelle', definition: 'L\'ensemble des éléments graphiques (logo, couleurs, typographies) qui permettent d\'identifier immédiatement une marque.' },
      { term: 'Inbound Marketing', definition: 'Stratégie visant à attirer les clients vers soi en créant du contenu utile et pertinent, plutôt que d\'aller les chercher.' },
    ],
    J: [
      { term: 'Jingle', definition: 'Courte séquence sonore ou musicale associée à une marque pour renforcer sa reconnaissance auditive.' },
      { term: 'Journey (Customer)', definition: 'Le parcours client, regroupant toutes les étapes et interactions d\'un utilisateur avec une marque.' },
    ],
    K: [
      { term: 'Kerning', definition: 'Ajustement de l\'espacement (l\'approche) entre deux lettres spécifiques pour équilibrer l\'esthétique d\'un mot.' },
      { term: 'KPI', definition: 'Key Performance Indicator. Indicateurs clés de performance utilisés pour mesurer l\'efficacité d\'une campagne de communication.' },
      { term: 'Key Visual', definition: 'Image clé ou visuel principal qui sert de base pour décliner une campagne sur différents supports.' },
    ],
    L: [
      { term: 'Landing Page', definition: 'Page d\'atterrissage spécifiquement conçue pour convertir les visiteurs après avoir cliqué sur une annonce ou un lien.' },
      { term: 'Lead', definition: 'Un contact commercial ou prospect ayant manifesté un intérêt pour un produit ou service, souvent en laissant ses coordonnées.' },
      { term: 'Logotype', definition: 'Représentation graphique d\'une marque, qui peut être typographique (mot) ou symbolique (icône).' },
      { term: 'Lorem Ipsum', definition: 'Faux texte standardisé utilisé par les designers pour calibrer les mises en page avant d\'intégrer le contenu final.' },
    ],
    M: [
      { term: 'Mockup', definition: 'Maquette ou simulation visuelle d\'un produit, d\'un site web ou d\'un support imprimé pour se projeter avant production.' },
      { term: 'Moodboard', definition: 'Planche tendance regroupant des images, couleurs, typographies et textures pour définir la direction artistique d\'un projet.' },
      { term: 'Motion Design', definition: 'L\'art de donner vie à des éléments graphiques par l\'animation vidéo, très utilisé en communication digitale et 360°.' },
    ],
    N: [
      { term: 'Naming', definition: 'Processus créatif et stratégique consistant à trouver le nom idéal pour une marque, un produit ou un service.' },
      { term: 'Newsletter', definition: 'E-mail informatif ou promotionnel envoyé régulièrement à une liste d\'abonnés pour maintenir le lien et fidéliser.' },
    ],
    O: [
      { term: 'Omnicanal', definition: 'Stratégie de communication qui mobilise et synchronise tous les canaux de contact (physiques et digitaux) pour une expérience fluide.' },
      { term: 'Outbound Marketing', definition: 'Marketing sortant, technique traditionnelle consistant à aller chercher le client via la publicité, l\'e-mailing ou la prospection.' },
    ],
    P: [
      { term: 'Pantone', definition: 'Système de standardisation des couleurs mondialement utilisé, principalement dans l\'impression, pour garantir l\'exactitude d\'une teinte.' },
      { term: 'Persona', definition: 'Profil type d\'un client idéal, basé sur des données réelles et des comportements, pour mieux cibler les messages.' },
      { term: 'Pitch', definition: 'Présentation courte et percutante d\'un projet, d\'une idée ou d\'une agence pour convaincre rapidement un interlocuteur.' },
      { term: 'Prototype', definition: 'Modèle interactif d\'un site ou d\'une application permettant de tester la navigation et les fonctionnalités avant le développement.' },
    ],
    Q: [
      { term: 'QA (Quality Assurance)', definition: 'Tests rigoureux menés avant la mise en ligne d\'un site web pour s\'assurer qu\'il n\'y a aucun bug.' },
      { term: 'Qualification de leads', definition: 'Processus d\'évaluation des prospects pour déterminer leur potentiel et leur niveau de maturité avant de les contacter.' },
    ],
    R: [
      { term: 'Rebranding', definition: 'Refonte stratégique de l\'identité d\'une marque pour lui donner un nouveau souffle ou la repositionner sur son marché.' },
      { term: 'Responsive Design', definition: 'Technique de conception web garantissant qu\'une interface s\'adapte parfaitement à toutes les tailles d\'écrans (mobile, tablette, desktop).' },
      { term: 'ROI', definition: 'Return On Investment (Retour sur Investissement). Mesure de la rentabilité des actions de communication menées.' },
    ],
    S: [
      { term: 'SEO / SEA', definition: 'Search Engine Optimization (référencement naturel) et Search Engine Advertising (référencement payant) pour être visible sur Google.' },
      { term: 'Serif / Sans Serif', definition: 'Typographies avec empattements (Serif, aspect traditionnel) ou sans empattements (Sans Serif, aspect moderne et épuré).' },
      { term: 'Storytelling', definition: 'L\'art de raconter une histoire autour d\'une marque pour susciter l\'émotion et capter l\'attention de l\'audience.' },
      { term: 'SVG', definition: 'Scalable Vector Graphics. Format d\'image vectorielle idéal pour le web, car il s\'adapte à toutes les tailles sans perte de qualité.' },
    ],
    T: [
      { term: 'Tone of Voice', definition: 'Le ton de voix, la personnalité et le style rédactionnel adoptés par une marque pour communiquer avec son audience.' },
      { term: 'Tracking', definition: 'Suivi du comportement des utilisateurs sur un site web ou une application pour analyser les performances des campagnes.' },
      { term: 'Typographie', definition: 'L\'art et la technique de sélectionner, d\'agencer et de mettre en forme des caractères pour rendre le texte lisible et esthétique.' },
    ],
    U: [
      { term: 'UGC', definition: 'User Generated Content. Contenus créés par les utilisateurs ou clients, souvent utilisés par les marques pour plus d\'authenticité.' },
      { term: 'UX / UI Design', definition: 'User Experience (expérience utilisateur) et User Interface (interface utilisateur) pour concevoir des parcours intuitifs et esthétiques.' },
    ],
    V: [
      { term: 'Vectoriel', definition: 'Type d\'image mathématique (contrairement au matriciel/pixels) qui peut être redimensionnée à l\'infini sans perte de qualité.' },
      { term: 'Veille', definition: 'Surveillance constante des tendances du marché, des concurrents et des innovations pour rester compétitif.' },
      { term: 'Viralité', definition: 'Capacité d\'un contenu à se propager très rapidement sur internet grâce aux partages massifs des internautes.' },
    ],
    W: [
      { term: 'Webdesign', definition: 'Conception de l\'interface visuelle et de l\'ergonomie d\'un site internet, mêlant esthétique et fonctionnalité.' },
      { term: 'Wireframe', definition: 'Maquette fonctionnelle (ou schéma) d\'une page web définissant la structure et l\'emplacement des éléments avant le design.' },
    ],
    X: [
      { term: 'X-Channel', definition: 'Stratégie Cross-Channel où les différents canaux de communication interagissent entre eux pour guider le consommateur.' },
      { term: 'XML', definition: 'Extensible Markup Language. Langage informatique permettant de structurer et d\'échanger des données entre différents systèmes.' },
    ],
    Y: [
      { term: 'Yield Management', definition: 'Optimisation de la tarification et de l\'allocation des ressources en temps réel pour maximiser les revenus.' },
      { term: 'YouTube Ads', definition: 'Formats publicitaires vidéo diffusés sur la plateforme YouTube pour accroître la notoriété et l\'acquisition.' },
    ],
    Z: [
      { term: 'Zone de flottaison', definition: 'La ligne virtuelle qui sépare la partie visible d\'une page web de celle qui nécessite de scroller vers le bas.' },
      { term: 'Z-Pattern', definition: 'Modèle de lecture en forme de "Z" souvent utilisé en webdesign pour guider naturellement l\'œil de l\'internaute.' },
    ],
  });

  useEffect(() => {
    fetch(`${SERVER_URL}/lexique`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const grouped = data.reduce((acc, curr) => {
            const letter = (curr.term || '#')[0].toUpperCase();
            if (!acc[letter]) acc[letter] = [];
            acc[letter].push(curr);
            return acc;
          }, {} as Record<string, any[]>);

          Object.keys(grouped).forEach(k => {
             grouped[k].sort((a, b) => (a.term || '').localeCompare(b.term || ''));
          });

          setLexiqueData(grouped);
          
          const alphabetLetters = Object.keys(grouped).sort();
          if (alphabetLetters.length > 0 && !alphabetLetters.includes(activeLetter)) {
            setActiveLetter(alphabetLetters[0]);
          }
        } else {
          const alphabetLetters = Object.keys(lexiqueData).sort();
          if (alphabetLetters.length > 0 && !alphabetLetters.includes(activeLetter)) {
            setActiveLetter(alphabetLetters[0]);
          }
        }
      })
      .catch(err => {
        console.error(err);
        const alphabetLetters = Object.keys(lexiqueData).sort();
        if (alphabetLetters.length > 0 && !alphabetLetters.includes(activeLetter)) {
          setActiveLetter(alphabetLetters[0]);
        }
      });
  }, []);

  const alphabet = Object.keys(lexiqueData);

  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Glossaire Digital & Branding | Soon Agency"
        description="Découvrez notre glossaire de la communication digitale, du web, et du branding. Toutes les définitions pour comprendre notre métier."
      />
      <Header />

      <Breadcrumb items={[{ label: 'Glossaire', href: '/lexique' }]} />

      {/* Hero */}
      <section className="py-24 px-6 bg-gradient-to-br from-white via-gray-50 to-[#f7ddd7]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl mb-6">
              Lexique Digital
            </h1>
            <p className="text-xl text-gray-600">
              Comprendre le jargon du web, du design et du développement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Alphabet Navigation */}
      <div className="sticky top-24 z-40 bg-white border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {alphabet.map((letter) => (
              <motion.button
                key={letter}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveLetter(letter)}
                className={`w-12 h-12 rounded-full transition-all ${
                  activeLetter === letter
                    ? 'bg-[#e26f57] text-white shadow-lg shadow-[#e26f57]/20'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {letter}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Definitions */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {alphabet.map((letter) => (
            <div key={letter} id={letter} className={activeLetter === letter ? '' : 'hidden'}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-6xl font-bold text-[#e26f57] mb-8">{letter}</h2>
                <div className="space-y-6">
                  {lexiqueData[letter as keyof typeof lexiqueData].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-[#e26f57]/30 hover:shadow-md transition-all"
                    >
                      <h3 className="text-2xl mb-3 text-[#e26f57]">{item.term}</h3>
                      <p className="text-lg text-gray-700 leading-relaxed">{item.definition}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}