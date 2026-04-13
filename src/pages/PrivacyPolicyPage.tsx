import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Link } from 'react-router';
import { SEO } from '../components/SEO';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <SEO 
        title="Politique de Confidentialité | Soon Agency"
        description="Politique de confidentialité de Soon Agency. Découvrez comment nous traitons et protégeons vos données personnelles."
      />
      <Header />
      
      <main className="pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Titre principal */}
          <h1 className="text-4xl md:text-5xl mb-8">
            Politique de confidentialité
          </h1>

          {/* Contenu */}
          <div className="space-y-12">
            {/* 1. Introduction */}
            <section>
              <h2 className="text-2xl mb-4">1. Introduction</h2>
              <p>
                Bienvenue sur le site SoonAgency. La protection de vos données personnelles est une priorité pour nous. Cette politique de confidentialité explique quelles informations nous collectons, comment elles sont utilisées, et vos droits en matière de données personnelles.
              </p>
              <p className="mt-4">
                En utilisant notre site, vous acceptez cette politique et le traitement de vos données conformément à la loi RGPD (Règlement Général sur la Protection des Données).
              </p>
            </section>

            {/* 2. Données collectées */}
            <section>
              <h2 className="text-2xl mb-4">2. Données collectées</h2>
              <p>Nous pouvons collecter les types de données suivants :</p>
              
              <div className="mt-4 space-y-3">
                <p>
                  <strong>Données personnelles :</strong> nom, prénom, adresse email, numéro de téléphone, informations envoyées via formulaires de contact.
                </p>
                <p>
                  <strong>Données techniques :</strong> adresse IP, type de navigateur, pages visitées, durée de la visite, cookies et technologies similaires.
                </p>
              </div>

              <h3 className="text-xl mb-3 mt-6">2.1 Données via formulaires</h3>
              <p>
                Lorsque vous remplissez un formulaire (contact, devis, newsletter), vos informations sont collectées uniquement pour traiter votre demande.
              </p>
            </section>

            {/* 3. Utilisation des données */}
            <section>
              <h2 className="text-2xl mb-4">3. Utilisation des données</h2>
              <p>Vos données sont utilisées pour :</p>
              
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Répondre à vos demandes via formulaire ou email.</li>
                <li>Vous envoyer des newsletters ou communications marketing (si vous y avez consenti).</li>
                <li>Analyser l'utilisation du site pour améliorer nos services et l'expérience utilisateur.</li>
              </ul>

              <p className="mt-4">
                Nous ne vendons ni ne partageons vos données personnelles avec des tiers à des fins commerciales.
              </p>
            </section>

            {/* 4. Cookies (Renvoi vers la page dédiée) */}
            <section>
              <h2 className="text-2xl mb-4">4. Cookies</h2>
              <p>
                Pour en savoir plus sur notre utilisation des cookies et traceurs, nous vous invitons à consulter notre page dédiée : <Link to="/cookies" className="text-[#e26f57] hover:underline font-medium">Politique de Cookies</Link>.
              </p>
            </section>

            {/* 5. Partage des données */}
            <section>
              <h2 className="text-2xl mb-4">5. Partage des données</h2>
              <p>Nous pouvons partager vos données avec :</p>
              
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Nos prestataires de services techniques (hébergement, email, analytics).</li>
                <li>Les autorités légales si la loi l'exige.</li>
              </ul>
            </section>

            {/* 6. Durée de conservation */}
            <section>
              <h2 className="text-2xl mb-4">6. Durée de conservation</h2>
              <p>
                Vos données personnelles sont conservées uniquement le temps nécessaire pour atteindre les objectifs mentionnés ci-dessus, sauf obligation légale de conservation plus longue.
              </p>
            </section>

            {/* 7. Vos droits */}
            <section>
              <h2 className="text-2xl mb-4">7. Vos droits</h2>
              <p>Conformément au RGPD, vous avez le droit de :</p>
              
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Accéder à vos données personnelles.</li>
                <li>Demander la rectification ou la suppression de vos données.</li>
                <li>Vous opposer au traitement de vos données ou demander leur limitation.</li>
                <li>Retirer votre consentement à tout moment pour les newsletters.</li>
              </ul>

              <p className="mt-4">
                Pour exercer vos droits, contactez-nous à : <a href="mailto:contact@soon-agency.com" className="text-[#e26f57] hover:underline">contact@soon-agency.com</a>.
              </p>
            </section>

            {/* 8. Sécurité */}
            <section>
              <h2 className="text-2xl mb-4">8. Sécurité</h2>
              <p>
                Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données contre toute perte, accès non autorisé ou divulgation.
              </p>
            </section>

            {/* 9. Modifications */}
            <section>
              <h2 className="text-2xl mb-4">9. Modifications</h2>
              <p>
                Cette politique peut être mise à jour périodiquement. Nous vous encourageons à la consulter régulièrement pour rester informé.
              </p>
            </section>

            {/* Contact final */}
            <section className="border-t pt-8 mt-12">
              <h2 className="text-2xl mb-4">Contact</h2>
              <p>
                Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter :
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