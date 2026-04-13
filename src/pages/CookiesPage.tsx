import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Politique des Cookies | Soon Agency"
        description="Informations sur l'utilisation des cookies sur le site de l'agence Soon."
      />
      <Header />
      
      <main className="pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl mb-8">
            Politique de Cookies
          </h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl mb-4">1. Qu'est-ce qu'un cookie ?</h2>
              <p className="mb-4">
                Un « Cookie » ou traceur est un fichier électronique déposé sur un terminal (ordinateur, tablette, smartphone,…) et lu par exemple lors de la consultation d'un site internet, de la lecture d'un courrier électronique, de l'installation ou de l'utilisation d'un logiciel ou d'une application mobile et ce, quel que soit le type de terminal utilisé.
              </p>
              <p>
                En naviguant sur le site SoonAgency, des « cookies » émanant de la société responsable du site concerné et/ou des sociétés tiers pourront être déposés sur votre terminal.
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">2. Finalité des cookies utilisés</h2>
              <p className="mb-4">
                Les cookies que nous émettons sont utilisés aux fins décrites ci-dessous, sous réserve de vos choix qui résultent des paramètres de votre logiciel de navigation utilisé lors de votre visite de notre site.
              </p>
              <p className="mb-4">
                Les cookies nous permettent de :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Faciliter votre navigation sur notre site et adapter la présentation de notre site aux préférences d'affichage de votre terminal (langue utilisée, résolution d'affichage, système d'exploitation utilisé, etc.) ;</li>
                <li>Mémoriser des informations relatives à un formulaire que vous avez rempli sur notre site (inscription ou accès à votre compte) ou à des produits, services ou informations que vous avez choisis sur notre site ;</li>
                <li>Établir des statistiques et volumes de fréquentation et d'utilisation des divers éléments composant notre site (rubriques et contenus visités, parcours), nous permettant d'améliorer l'intérêt et l'ergonomie de nos services.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">3. Liste des cookies utilisés</h2>
              
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3">3.1 Cookies Google</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Google Analytics :</strong> permet de mesurer l'audience du site.</li>
                  <li><strong>Google Tag Manager :</strong> facilite l'implémentation des tags sur les pages et permet de gérer les balises Google.</li>
                  <li><strong>Google Adsense :</strong> régie publicitaire de Google utilisant les sites web ou les vidéos YouTube comme support pour ses annonces.</li>
                  <li><strong>Google Dynamic Remarketing :</strong> permet de vous proposer de la publicité dynamique en fonction des précédentes recherches.</li>
                  <li><strong>Google Adwords Conversion :</strong> outil de suivi des campagnes publicitaires Adwords.</li>
                  <li><strong>DoubleClick :</strong> cookies publicitaires de Google pour diffuser des bannières.</li>
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-3">3.2 Cookies Réseaux Sociaux</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Facebook Connect :</strong> permet de s'identifier à l'aide de son compte Facebook.</li>
                  <li><strong>Facebook Social Plugins :</strong> permet de liker, partager, commenter du contenu avec un compte Facebook.</li>
                  <li><strong>Facebook Custom Audience :</strong> permet d'interagir avec l'audience sur Facebook.</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl mb-4">4. Durée de conservation</h2>
              <p>
                Les cookies ont une durée de vie limitée à treize (13) mois après leur premier dépôt dans l'équipement terminal de l'utilisateur (faisant suite à l'expression du consentement).
              </p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">5. Gestion des cookies</h2>
              <p className="mb-4">
                Vous pouvez à tout moment choisir de désactiver ces cookies. Votre navigateur peut également être paramétré pour vous signaler les cookies qui sont déposés dans votre ordinateur et vous demander de les accepter ou non.
              </p>
              <p className="mb-4">
                Vous pouvez accepter ou refuser les cookies au cas par cas ou bien les refuser systématiquement une fois pour toutes.
              </p>
              <p className="mb-4">
                Pour la gestion des cookies et de vos choix, la configuration de chaque navigateur est différente. Elle est décrite dans le menu d'aide de votre navigateur, qui vous permettra de savoir de quelle manière modifier vos souhaits en matière de cookies :
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Pour Internet Explorer™ : <a href="https://support.microsoft.com/fr-fr/help/17442/windows-internet-explorer-delete-manage-cookies" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">Lien d'aide</a></li>
                <li>Pour Safari™ : <a href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">Lien d'aide</a></li>
                <li>Pour Chrome™ : <a href="https://support.google.com/chrome/answer/95647?hl=fr&hlrm=en" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">Lien d'aide</a></li>
                <li>Pour Firefox™ : <a href="https://support.mozilla.org/fr/kb/activer-desactiver-cookies-preferences" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">Lien d'aide</a></li>
                <li>Pour Opera™ : <a href="https://help.opera.com/en/latest/web-preferences/#cookies" target="_blank" rel="noopener noreferrer" className="text-[#e26f57] hover:underline">Lien d'aide</a></li>
              </ul>
            </section>

            <section className="border-t pt-8 mt-12">
              <h2 className="text-2xl mb-4">Contact</h2>
              <p>
                Pour toute question relative à notre politique de cookies, vous pouvez nous contacter à : <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}