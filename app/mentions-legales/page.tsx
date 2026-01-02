import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { RESTAURANT_INFO } from '@/lib/constants/restaurant'

export const metadata = {
  title: 'Mentions Légales - Murasaki 紫',
  description: 'Mentions légales du restaurant Murasaki',
}

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />

      <main className="pt-24">
        <section className="section-spacing bg-washi">
          <div className="container-zen max-w-4xl">
            <h1 className="text-sumi mb-8">Mentions Légales</h1>
            <div className="divider-zen ml-0 mb-12" />

            <div className="prose prose-lg max-w-none text-sumi/80 space-y-8">
              {/* 1. Éditeur du site */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">1. Éditeur du site</h2>
                <p>
                  Le site web <strong>murasaki-paris.fr</strong> est édité par :
                </p>
                <div className="bg-ishi/5 p-6 my-4 border-l-4 border-kin">
                  <p className="mb-2">
                    <strong>{RESTAURANT_INFO.name.fr}</strong>
                  </p>
                  <p>
                    Forme juridique : SARL au capital de 10 000€<br />
                    SIRET : {RESTAURANT_INFO.legal.siret}<br />
                    TVA Intracommunautaire : {RESTAURANT_INFO.legal.tva}
                  </p>
                  <p className="mt-4">
                    <strong>Siège social :</strong><br />
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
                  </p>
                  <p className="mt-4">
                    <strong>Contact :</strong><br />
                    Téléphone : {RESTAURANT_INFO.contact.phone}<br />
                    Email : {RESTAURANT_INFO.contact.email}
                  </p>
                  <p className="mt-4">
                    <strong>Directeur de publication :</strong> Takeshi Yamamoto
                  </p>
                </div>
              </div>

              {/* 2. Hébergement */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">2. Hébergement du site</h2>
                <div className="bg-ishi/5 p-6 my-4 border-l-4 border-kin">
                  <p>
                    Le site est hébergé par :<br />
                    <strong>[Nom de l&apos;hébergeur]</strong><br />
                    [Adresse de l&apos;hébergeur]<br />
                    [Téléphone de l&apos;hébergeur]
                  </p>
                </div>
              </div>

              {/* 3. Licence de débit de boissons */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  3. Licence de débit de boissons
                </h2>
                <div className="bg-ishi/5 p-6 my-4 border-l-4 border-kin">
                  <p>
                    <strong>{RESTAURANT_INFO.legal.licenseName}</strong><br />
                    Numéro de licence : {RESTAURANT_INFO.legal.licenseNumber}
                  </p>
                  <p className="mt-4 text-sm text-shinku">
                    ⚠️ L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.
                  </p>
                </div>
              </div>

              {/* 4. Propriété intellectuelle */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  4. Propriété intellectuelle
                </h2>
                <p>
                  L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes, etc.)
                  est la propriété exclusive de <strong>{RESTAURANT_INFO.name.fr}</strong> ou de ses
                  partenaires et est protégé par les lois françaises et internationales relatives à la
                  propriété intellectuelle.
                </p>
                <p>
                  Toute reproduction, représentation, modification, publication, adaptation de tout ou
                  partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite,
                  sauf autorisation écrite préalable de <strong>{RESTAURANT_INFO.name.fr}</strong>.
                </p>
              </div>

              {/* 5. Données personnelles */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  5. Données personnelles
                </h2>
                <p>
                  Les données personnelles collectées sur ce site font l&apos;objet d&apos;un traitement
                  informatique destiné à gérer les réservations et la relation client.
                </p>
                <p>
                  Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
                  Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification,
                  de suppression et d&apos;opposition aux données vous concernant.
                </p>
                <p>
                  Pour exercer ces droits ou pour toute question sur le traitement de vos données,
                  contactez-nous à :{' '}
                  <a href={`mailto:${RESTAURANT_INFO.contact.email}`} className="text-kin hover:underline">
                    {RESTAURANT_INFO.contact.email}
                  </a>
                </p>
                <p>
                  Pour en savoir plus, consultez notre{' '}
                  <a href="/politique-confidentialite" className="text-kin hover:underline">
                    Politique de confidentialité
                  </a>.
                </p>
              </div>

              {/* 6. Cookies */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">6. Cookies</h2>
                <p>
                  Ce site peut utiliser des cookies pour améliorer l&apos;expérience utilisateur et
                  analyser le trafic. Vous pouvez à tout moment désactiver les cookies depuis les
                  paramètres de votre navigateur.
                </p>
                <p>
                  Les cookies utilisés :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Cookies techniques nécessaires au fonctionnement du site</li>
                  <li>Cookies d&apos;analyse (Google Analytics) pour mesurer l&apos;audience</li>
                </ul>
              </div>

              {/* 7. Responsabilité */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">7. Responsabilité</h2>
                <p>
                  <strong>{RESTAURANT_INFO.name.fr}</strong> s&apos;efforce d&apos;assurer l&apos;exactitude
                  et la mise à jour des informations diffusées sur ce site. Toutefois, nous ne pouvons
                  garantir l&apos;exactitude, la précision ou l&apos;exhaustivité des informations mises
                  à disposition sur ce site.
                </p>
                <p>
                  En conséquence, nous déclinons toute responsabilité pour toute imprécision, inexactitude
                  ou omission portant sur des informations disponibles sur ce site.
                </p>
              </div>

              {/* 8. Liens hypertextes */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">8. Liens hypertextes</h2>
                <p>
                  Ce site peut contenir des liens vers d&apos;autres sites internet.
                  <strong> {RESTAURANT_INFO.name.fr}</strong> n&apos;exerce aucun contrôle sur ces sites
                  et décline toute responsabilité quant à leur contenu.
                </p>
              </div>

              {/* 9. Loi applicable */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">9. Loi applicable</h2>
                <p>
                  Les présentes mentions légales sont régies par le droit français. En cas de litige,
                  les tribunaux français seront seuls compétents.
                </p>
              </div>

              {/* 10. Informations réglementaires restaurant */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  10. Informations réglementaires spécifiques restaurant
                </h2>
                <div className="bg-kin/10 p-6 my-4 border-l-4 border-kin">
                  <h3 className="font-medium text-sumi mb-3">Affichage des prix</h3>
                  <p className="text-sm">
                    Tous les prix sont affichés TTC (Toutes Taxes Comprises) en euros.
                  </p>

                  <h3 className="font-medium text-sumi mb-3 mt-6">Allergènes</h3>
                  <p className="text-sm">
                    Conformément au règlement européen n°1169/2011, les 14 allergènes majeurs
                    sont indiqués sur notre carte. La liste complète est disponible sur demande
                    auprès de notre personnel.
                  </p>

                  <h3 className="font-medium text-sumi mb-3 mt-6">Origine des viandes et poissons</h3>
                  <p className="text-sm">
                    L&apos;origine des viandes et poissons est indiquée sur la carte conformément
                    à la réglementation en vigueur.
                  </p>

                  <h3 className="font-medium text-sumi mb-3 mt-6">Produits surgelés</h3>
                  <p className="text-sm">
                    Les produits préalablement congelés sont signalés par le symbole ❄️.
                  </p>

                  <h3 className="font-medium text-sumi mb-3 mt-6">Interdiction de fumer</h3>
                  <p className="text-sm">
                    Conformément au décret n°2006-1386, il est interdit de fumer dans l&apos;établissement.
                  </p>
                </div>
              </div>

              {/* Date de mise à jour */}
              <div className="text-sm text-sumi/60 border-t border-ishi/20 pt-6 mt-12">
                <p>Dernière mise à jour : Décembre 2024</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
