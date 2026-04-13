import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';

export default function CGVPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Conditions Générales de Vente | Soon Agency"
        description="Conditions Générales de Vente (CGV) de l'agence Soon."
      />
      <Header />
      
      <main className="pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl mb-12">
            Conditions Générales de Vente
          </h1>

          <div className="space-y-16">
            {/* PARTIE 1 : CGV */}
            <section>
              <h2 className="text-3xl font-bold mb-8 text-[#e26f57]">Conditions Générales de Vente (CGV)</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-3">1. Objet</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre SoonAgency et tout client qui commande nos prestations de services, incluant création de sites web, design graphique, développement web et services associés.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">2. Services proposés</h3>
                  <p className="text-gray-700 leading-relaxed mb-2">SoonAgency propose :</p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Conception et intégration de sites web</li>
                    <li>Développement front-end et full stack</li>
                    <li>Création graphique et identité visuelle</li>
                    <li>Maintenance, hébergement et support technique</li>
                  </ul>
                  <p className="text-gray-700 leading-relaxed mt-2">
                    Chaque prestation fait l’objet d’un devis détaillé accepté par le client avant toute réalisation.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">3. Commande et acceptation</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Toute commande doit être confirmée par email ou signature du devis.</li>
                    <li>L’acceptation de la commande vaut acceptation des présentes CGV.</li>
                    <li>Les devis sont valables 30 jours à compter de leur émission.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">4. Tarifs et modalités de paiement</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Les prix sont indiqués en euros (€) hors taxes.</li>
                    <li>Le paiement se fait selon les modalités du devis : acompte à la commande, solde à la livraison.</li>
                    <li>En cas de retard de paiement, des pénalités peuvent être appliquées conformément à la loi française.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">5. Délais de livraison</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Les délais sont donnés à titre indicatif.</li>
                    <li>Des ajustements peuvent intervenir en cas de modification du périmètre du projet par le client ou d’imprévus techniques.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">6. Propriété intellectuelle</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Les créations restent la propriété de SoonAgency jusqu’au paiement complet.</li>
                    <li>Après règlement, les droits d’usage sont transférés au client selon les termes du devis.</li>
                    <li>Toute reproduction non autorisée est interdite.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">7. Responsabilité</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>SoonAgency s’engage à fournir les prestations conformément aux règles de l’art.</li>
                    <li>La responsabilité de SoonAgency ne saurait être engagée en cas de dommages indirects ou perte de données.</li>
                    <li>Le client est responsable des contenus qu’il fournit (textes, images, logos…).</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">8. Résiliation</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>En cas de manquement grave par l’une des parties, le contrat peut être résilié après mise en demeure restée sans effet.</li>
                    <li>Les prestations déjà réalisées restent dues.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">9. Litiges</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Tout litige sera soumis au droit français.</li>
                    <li>Les parties tenteront une résolution amiable avant toute action judiciaire.</li>
                  </ul>
                </div>
              </div>
            </section>

            <div className="w-full h-px bg-gray-200" />

            {/* PARTIE 2 : CGU */}
            <section>
              <h2 className="text-3xl font-bold mb-8 text-[#e26f57]">Conditions Générales d’Utilisation (CGU)</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-3">1. Objet</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Les présentes CGU régissent l’accès et l’utilisation du site SoonAgency.com (ci-après “le Site”).
                    En utilisant le Site, vous acceptez ces conditions.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">2. Accès au site</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>L’accès au site est libre et gratuit.</li>
                    <li>SoonAgency ne garantit pas un accès permanent et sans interruption.</li>
                    <li>Le site peut être temporairement indisponible pour maintenance ou mises à jour.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">3. Propriété intellectuelle</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Tous les contenus du site (textes, images, vidéos, logos, codes source) sont la propriété de SoonAgency ou de ses partenaires.</li>
                    <li>Toute reproduction, modification ou diffusion sans autorisation est interdite.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">4. Utilisation du site</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>L’utilisateur s’engage à ne pas utiliser le site à des fins illégales ou frauduleuses.</li>
                    <li>Il est interdit de télécharger ou diffuser des virus, contenus illicites ou nuisibles.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">5. Données personnelles</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Les données collectées via le site sont traitées conformément à notre Politique de confidentialité et au RGPD.</li>
                    <li>L’utilisateur peut exercer ses droits d’accès, de modification ou de suppression des données.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">6. Cookies</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>Le site utilise des cookies pour améliorer l’expérience utilisateur et analyser le trafic.</li>
                    <li>L’utilisateur peut gérer ses préférences via le bandeau d’information sur les cookies.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">7. Responsabilité</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>SoonAgency ne peut être tenu responsable des dommages directs ou indirects liés à l’utilisation du site.</li>
                    <li>Le site peut contenir des liens vers des sites externes ; SoonAgency n’est pas responsable de leur contenu.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">8. Modification des CGU</h3>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>SoonAgency se réserve le droit de modifier les CGU à tout moment.</li>
                    <li>Les utilisateurs sont invités à consulter régulièrement cette page.</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}