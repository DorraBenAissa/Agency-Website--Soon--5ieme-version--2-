import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Mentions Légales | Soon Agency"
        description="Mentions légales de l'agence de communication Soon. Informations juridiques et coordonnées."
      />
      <Header />
      
      <main className="pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Titre principal */}
          <h1 className="text-4xl md:text-5xl mb-8">
            Mentions légales et politique de confidentialité
          </h1>

          {/* Introduction */}
          <div className="prose max-w-none mb-12 space-y-4">
            <p>
              L'agence Soon est un nom commercial de Graphissime, soucieuse des droits des individus, notamment au regard des traitements automatisés et dans une volonté de transparence avec ses clients, a mis en place une politique reprenant l'ensemble de ces traitements, des finalités poursuivies par ces derniers ainsi que des moyens d'actions à la disposition des individus afin qu'ils puissent au mieux exercer leurs droits.
            </p>
            <p>
              Pour toute information complémentaire sur la protection des données personnelles, nous vous invitons à consulter le site : <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">https://www.cnil.fr/</a>
            </p>
            <p>
              La poursuite de la navigation sur ce site vaut acceptation sans réserve des dispositions et conditions d'utilisation qui suivent.
              La version actuellement en ligne de ces conditions d'utilisation est la seule opposable pendant toute la durée d'utilisation du site et jusqu'à ce qu'une nouvelle version la remplace.
            </p>
          </div>

          {/* Articles */}
          <div className="space-y-12">
            {/* Article 1 */}
            <section>
              <h2 className="text-2xl mb-4">Article 1 - Mentions légales</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl mb-2">1.1 Site (ci-après « le site ») :</h3>
                  <p>SOON-AGENCY</p>
                </div>

                <div>
                  <h3 className="text-xl mb-2">1.2 Éditeur (ci-après « l'éditeur ») :</h3>
                  <p>
                    Soon Agency<br />
                    Immeuble Jazz, 26 avenue Hergé<br />
                    77700 Chessy - Val d'Europe<br />
                    adresse mail : contact@soon-agency.com
                  </p>
                  <p className="mt-2">Directeur de publication : M. Gautier Pernot</p>
                </div>

                <div>
                  <h3 className="text-xl mb-2">1.3 Hébergeur (ci-après « l'hébergeur ») :</h3>
                  <p>Soon-agency.com est hébergé par OVH SAS, dont le siège social est situé 2 rue Kellermann BP 80157 59053 ROUBAIX CEDEX 1.</p>
                </div>
              </div>
            </section>

            {/* Article 2 */}
            <section>
              <h2 className="text-2xl mb-4">Article 2 - Accès au site</h2>
              <p>
                L'accès au site et son utilisation sont réservés à un usage strictement personnel. Vous vous engagez à ne pas utiliser ce site et les informations ou données qui y figurent à des fins commerciales, politiques, publicitaires et pour toute forme de sollicitation commerciale et notamment l'envoi de courriers électroniques non sollicités.
              </p>
            </section>

            {/* Article 3 */}
            <section>
              <h2 className="text-2xl mb-4">Article 3 - Contenu du site</h2>
              <p>
                Toutes les marques, photographies, textes, commentaires, illustrations, images animées ou non, séquences vidéo, sons, ainsi que toutes les applications informatiques qui pourraient être utilisées pour faire fonctionner ce site et plus généralement tous les éléments reproduits ou utilisés sur le site sont protégés par les lois en vigueur au titre de la propriété intellectuelle.
              </p>
              <p className="mt-4">
                Ils sont la propriété pleine et entière de l'éditeur ou de ses partenaires. Toute reproduction, représentation, utilisation ou adaptation, sous quelque forme que ce soit, de tout ou partie de ces éléments, y compris les applications informatiques, sans l'accord préalable et écrit de l'éditeur, sont strictement interdites. Le fait pour l'éditeur de ne pas engager de procédure dès la prise de connaissance de ces utilisations non autorisées ne vaut pas acceptation desdites utilisations et renonciation aux poursuites.
              </p>
            </section>

            {/* Article 4 */}
            <section>
              <h2 className="text-2xl mb-4">Article 4 - Gestion du site</h2>
              <p>Pour la bonne gestion du site, l'éditeur pourra à tout moment :</p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>suspendre, interrompre ou limiter l'accès à tout ou partie du site, réserver l'accès au site, ou à certaines parties du site, à une catégorie déterminée d'internautes ;</li>
                <li>supprimer toute information pouvant en perturber le fonctionnement ou entrant en contravention avec les lois nationales ou internationales ;</li>
                <li>suspendre le site afin de procéder à des mises à jour.</li>
              </ul>
            </section>

            {/* Article 5 */}
            <section>
              <h2 className="text-2xl mb-4">Article 5 - Responsabilités</h2>
              <p>
                La responsabilité de l'éditeur ne peut être engagée en cas de défaillance, panne, difficulté ou interruption de fonctionnement, empêchant l'accès au site ou à une de ses fonctionnalités.
              </p>
              <p className="mt-4">
                Le matériel de connexion au site que vous utilisez est sous votre entière responsabilité. Vous devez prendre toutes les mesures appropriées pour protéger votre matériel et vos propres données notamment d'attaques virales par Internet. Vous êtes par ailleurs seul responsable des sites et données que vous consultez.
              </p>
              <p className="mt-4">L'éditeur ne pourra être tenu responsable en cas de poursuites judiciaires à votre encontre :</p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>du fait de l'usage du site ou de tout service accessible via Internet ;</li>
                <li>du fait du non-respect par vous des présentes conditions générales.</li>
              </ul>
              <p className="mt-4">
                L'éditeur n'est pas responsable des dommages causés à vous-même, à des tiers et/ou à votre équipement du fait de votre connexion ou de votre utilisation du site et vous renoncez à toute action contre lui de ce fait.
              </p>
              <p className="mt-4">
                Si l'éditeur venait à faire l'objet d'une procédure amiable ou judiciaire en raison de votre utilisation du site, il pourra se retourner contre vous pour obtenir l'indemnisation de tous les préjudices, sommes, condamnations et frais qui pourraient découler de cette procédure.
              </p>
            </section>

            {/* Article 6 */}
            <section>
              <h2 className="text-2xl mb-4">Article 6 - Liens hypertextes</h2>
              <p>
                La mise en place par les utilisateurs de tous liens hypertextes vers tout ou partie du site est autorisée par l'éditeur. Tout lien devra être retiré sur simple demande de l'éditeur.
              </p>
              <p className="mt-4">
                Toute information accessible via un lien vers d'autres sites n'est pas publiée par l'éditeur. L'éditeur ne dispose d'aucun droit sur le contenu présent dans ledit lien.
              </p>
            </section>

            {/* Article 7 */}
            <section>
              <h2 className="text-2xl mb-4">Article 7 - Collecte et protection des données</h2>
              <p>Vos données sont collectées par l'entreprise individuelle Jennifer Aubert.</p>
              <p className="mt-4">
                Une donnée à caractère personnel désigne toute information concernant une personne physique identifiée ou identifiable (personne concernée) ; est réputée identifiable une personne qui peut être identifiée, directement ou indirectement, notamment par référence à un nom, un numéro d'identification ou à un ou plusieurs éléments spécifiques, propres à son identité physique, physiologique, génétique, psychique, économique, culturelle ou sociale.
              </p>
              <p className="mt-4">
                Les informations personnelles pouvant être recueillies sur le site sont principalement utilisées par l'éditeur pour la gestion des relations avec vous, et le cas échéant pour le traitement de vos commandes.
              </p>
              <p className="mt-4">Les données personnelles collectées sont les suivantes :</p>
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>nom et prénom</li>
                <li>adresse</li>
                <li>adresse mail</li>
                <li>numéro de téléphone</li>
                <li>date de naissance</li>
              </ul>
            </section>

            {/* Article 8 */}
            <section>
              <h2 className="text-2xl mb-4">Article 8 - Droit d'accès, de rectification et de référencement de vos données</h2>
              <p>
                En application de la réglementation applicable aux données à caractère personnel, les utilisateurs disposent des droits suivants :
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-3">
                <li>
                  <strong>le droit d'accès :</strong> ils peuvent exercer leur droit d'accès, pour connaître les données personnelles les concernant, en écrivant à l'adresse électronique ci-dessous mentionnée. Dans ce cas, avant la mise en œuvre de ce droit, la Plateforme peut demander une preuve de l'identité de l'utilisateur afin d'en vérifier l'exactitude ;
                </li>
                <li>
                  <strong>le droit de rectification :</strong> si les données à caractère personnel détenues par la Plateforme sont inexactes, ils peuvent demander la mise à jour des informations ;
                </li>
                <li>
                  <strong>le droit de suppression des données :</strong> les utilisateurs peuvent demander la suppression de leurs données à caractère personnel, conformément aux lois applicables en matière de protection des données ;
                </li>
                <li>
                  <strong>le droit à la limitation du traitement :</strong> les utilisateurs peuvent de demander à la Plateforme de limiter le traitement des données personnelles conformément aux hypothèses prévues par le RGPD ;
                </li>
                <li>
                  <strong>le droit de s'opposer au traitement des données :</strong> les utilisateurs peuvent s'opposer à ce que leurs données soient traitées conformément aux hypothèses prévues par le RGPD ;
                </li>
                <li>
                  <strong>le droit à la portabilité :</strong> ils peuvent réclamer que la Plateforme leur remette les données personnelles qu'ils ont fournies pour les transmettre à une nouvelle Plateforme.
                </li>
              </ul>
              <p className="mt-4">Vous pouvez exercer ce droit en nous contactant, à l'adresse suivante :</p>
              <p className="mt-2">26 avenue Hergé – 77700 CHESSY.</p>
              <p className="mt-2">Ou par email, à l'adresse :</p>
              <p className="mt-2">
                <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a>
              </p>
              <p className="mt-4">
                Toute demande doit être accompagnée de la photocopie d'un titre d'identité en cours de validité signé et faire mention de l'adresse à laquelle l'éditeur pourra contacter le demandeur. La réponse sera adressée dans le mois suivant la réception de la demande. Ce délai d'un mois peut être prolongé de deux mois si la complexité de la demande et/ou le nombre de demandes l'exigent.
              </p>
              <p className="mt-4">
                De plus, et depuis la loi n°2016-1321 du 7 octobre 2016, les personnes qui le souhaitent, ont la possibilité d'organiser le sort de leurs données après leur décès. Pour plus d'information sur le sujet, vous pouvez consulter le site Internet de la CNIL : <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">https://www.cnil.fr/</a>.
              </p>
              <p className="mt-4">
                Les utilisateurs peuvent aussi introduire une réclamation auprès de la CNIL sur le site de la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">https://www.cnil.fr</a>.
              </p>
              <p className="mt-4">
                Nous vous recommandons de nous contacter dans un premier temps avant de déposer une réclamation auprès de la CNIL, car nous sommes à votre entière disposition pour régler votre problème.
              </p>
            </section>

            {/* Article 9 */}
            <section>
              <h2 className="text-2xl mb-4">Article 9 - Utilisation des données</h2>
              <p>
                Les données personnelles collectées auprès des utilisateurs ont pour objectif la mise à disposition des services de la Plateforme, leur amélioration et le maintien d'un environnement sécurisé. La base légale des traitements est l'exécution du contrat entre l'utilisateur et la Plateforme. Plus précisément, les utilisations sont les suivantes :
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>accès et utilisation de la Plateforme par l'utilisateur ;</li>
                <li>gestion du fonctionnement et optimisation de la Plateforme ;</li>
                <li>mise en œuvre d'une assistance utilisateurs ;</li>
                <li>vérification, identification et authentification des données transmises par l'utilisateur ;</li>
                <li>personnalisation des services en affichant des publicités en fonction de l'historique de navigation de l'utilisateur, selon ses préférences ;</li>
                <li>prévention et détection des fraudes, malwares (malicious softwares ou logiciels malveillants) et gestion des incidents de sécurité ;</li>
                <li>gestion des éventuels litiges avec les utilisateurs ;</li>
                <li>envoi d'informations commerciales et publicitaires, en fonction des préférences de l'utilisateur.</li>
              </ul>
            </section>

            {/* Article 10 */}
            <section>
              <h2 className="text-2xl mb-4">Article 10 - Politique de conservation des données</h2>
              <p>
                La Plateforme conserve vos données pour la durée nécessaire pour vous fournir ses services ou son assistance.
              </p>
              <p className="mt-4">
                Dans la mesure raisonnablement nécessaire ou requise pour satisfaire aux obligations légales ou réglementaires, régler des litiges, empêcher les fraudes et abus ou appliquer nos modalités et conditions, nous pouvons également conserver certaines de vos informations si nécessaire, même après que vous ayez fermé votre compte ou que nous n'ayons plus besoin pour vous fournir nos services.
              </p>
            </section>

            {/* Article 11 */}
            <section>
              <h2 className="text-2xl mb-4">Article 11 - Partage des données personnelles avec des tiers</h2>
              <p>
                Les données personnelles peuvent être partagées avec des sociétés tierces exclusivement dans l'Union européenne, dans les cas suivants :
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>lorsque l'utilisateur publie, dans les zones de commentaires libres de la Plateforme, des informations accessibles au public ;</li>
                <li>quand l'utilisateur autorise le site web d'un tiers à accéder à ses données ;</li>
                <li>quand la Plateforme recourt aux services de prestataires pour fournir l'assistance utilisateurs, la publicité et les services de paiement. Ces prestataires disposent d'un accès limité aux données de l'utilisateur, dans le cadre de l'exécution de ces prestations, et ont l'obligation contractuelle de les utiliser en conformité avec les dispositions de la réglementation applicable en matière protection des données à caractère personnel ;</li>
                <li>si la loi l'exige, la Plateforme peut effectuer la transmission de données pour donner suite aux réclamations présentées contre la Plateforme et se conformer aux procédures administratives et judiciaires.</li>
              </ul>
            </section>

            {/* Article 12 */}
            <section>
              <h2 className="text-2xl mb-4">Article 12 - Offres commerciales</h2>
              <p>
                Vous êtes susceptible de recevoir des offres commerciales de l'éditeur. Si vous ne le souhaitez pas, veuillez nous contacter : <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a>.
              </p>
              <p className="mt-4">
                Vos données sont susceptibles d'être utilisées par les partenaires de l'éditeur à des fins de prospection commerciale, si vous ne le souhaitez pas, veuillez nous contacter : <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a>.
              </p>
              <p className="mt-4">
                Si, lors de la consultation du site, vous accédez à des données à caractère personnel, vous devez vous abstenir de toute collecte, de toute utilisation non autorisée et de tout acte pouvant constituer une atteinte à la vie privée ou à la réputation des personnes. L'éditeur décline toute responsabilité à cet égard.
              </p>
              <p className="mt-4">
                Les données sont conservées et utilisées pour une durée conforme à la législation en vigueur.
              </p>
            </section>

            {/* Article 13 */}
            <section>
              <h2 className="text-2xl mb-4">Article 13 - Cookies</h2>
              
              <h3 className="text-xl mb-3 mt-6">Qu'est-ce qu'un « cookie » ?</h3>
              <p>
                Un « Cookie » ou traceur est un fichier électronique déposé sur un terminal (ordinateur, tablette, smartphone,…) et lu par exemple lors de la consultation d'un site internet, de la lecture d'un courrier électronique, de l'installation ou de l'utilisation d'un logiciel ou d'une application mobile et ce, quel que soit le type de terminal utilisé (source : <a href="https://www.cnil.fr/fr/cookies-traceurs-que-dit-la-loi" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">https://www.cnil.fr/fr/cookies-traceurs-que-dit-la-loi</a>).
              </p>
              <p className="mt-4">
                En naviguant sur ce site, des « cookies » émanant de la société responsable du site concerné et/ou des sociétés tiers pourront être déposés sur votre terminal.
              </p>
              <p className="mt-4">
                Lors de la première navigation sur ce site, une bannière explicative sur l'utilisation des « cookies » apparaîtra. Dès lors, en poursuivant la navigation, le client et/ou prospect sera réputé informé et avoir accepté l'utilisation desdits « cookies ». Le consentement donné sera valable pour une période de treize (13) mois. L'utilisateur a la possibilité de désactiver les cookies à partir des paramètres de son navigateur.
              </p>
              <p className="mt-4">
                Toutes les informations collectées ne seront utilisées que pour suivre le volume, le type et la configuration du trafic utilisant ce site, pour en développer la conception et l'agencement et à d'autres fins administratives et de planification et plus généralement pour améliorer le service que nous vous offrons.
              </p>

              <h3 className="text-xl mb-3 mt-6">Les cookies suivants sont présents sur ce site :</h3>
              
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Cookies Google :</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Google analytics : permet de mesurer l'audience du site ;</li>
                  <li>Google tag manager : facilite l'implémentation des tags sur les pages et permet de gérer les balises Google ;</li>
                  <li>Google Adsense : régie publicitaire de Google utilisant les sites web ou les vidéos YouTube comme support pour ses annonces ;</li>
                  <li>Google Dynamic Remarketing : permet de vous proposer de la publicité dynamique en fonction des précédentes recherches ;</li>
                  <li>Google Adwords Conversion : outil de suivi des campagnes publicitaires adwords ;</li>
                  <li>DoubleClick : cookies publicitaires de Google pour diffuser des bannières.</li>
                </ul>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold mb-2">Cookies Facebook :</h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Facebook connect : permet de s'identifier à l'aide de son compte Facebook ;</li>
                  <li>Facebook social plugins : permet de liker, partager, commenter du contenu avec un compte Facebook ;</li>
                  <li>Facebook Custom Audience : permet d'intérargir avec l'audience sur Facebook.</li>
                </ul>
              </div>

              <p className="mt-4">
                La durée de vie de ces cookies est de treize mois.
              </p>

              <p className="mt-4">
                Pour plus d'informations sur l'utilisation, la gestion et la suppression des « cookies », pour tout type de navigateur, nous vous invitons à consulter le lien suivant : <a href="https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser</a>.
              </p>
            </section>

            {/* Article 14 */}
            <section>
              <h2 className="text-2xl mb-4">Article 14 - Photographies et représentations des produits</h2>
              <p>
                Les photographies de produits, accompagnant leur description, ne sont pas contractuelles et n'engagent pas l'éditeur.
              </p>
            </section>

            {/* Article 15 */}
            <section>
              <h2 className="text-2xl mb-4">Article 15 - Loi applicable</h2>
              <p>
                Les présentes conditions d'utilisation du site sont régies par la loi française et soumises à la compétence des tribunaux du siège social de l'éditeur, sous réserve d'une attribution de compétence spécifique découlant d'un texte de loi ou réglementaire particulier.
              </p>
            </section>

            {/* Article 16 */}
            <section>
              <h2 className="text-2xl mb-4">Article 16 - Contactez-nous</h2>
              <p>
                Pour toute question, information sur les produits présentés sur le site, ou concernant le site lui-même, vous pouvez nous contacter :
              </p>
              <div className="mt-4 space-y-2">
                <p>Par email : <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a></p>
                <p>Par courrier : Soon Agency, Immeuble Jazz, 26 avenue Hergé, 77700 Chessy - Val d'Europe</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}