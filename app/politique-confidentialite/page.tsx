import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { RESTAURANT_INFO } from '@/lib/constants/restaurant'

export const metadata = {
  title: 'Politique de Confidentialité - Murasaki 紫',
  description: 'Politique de confidentialité et protection des données personnelles',
}

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <Header />

      <main className="pt-24">
        <section className="section-spacing bg-washi">
          <div className="container-zen max-w-4xl">
            <h1 className="text-sumi mb-8">Politique de Confidentialité</h1>
            <div className="divider-zen ml-0 mb-12" />

            <div className="prose prose-lg max-w-none text-sumi/80 space-y-8">
              {/* Introduction */}
              <div className="bg-kin/10 p-6 border-l-4 border-kin">
                <p>
                  <strong>{RESTAURANT_INFO.name.fr}</strong> accorde une grande importance à la
                  protection de vos données personnelles. Cette politique de confidentialité vous
                  informe de la manière dont nous collectons, utilisons et protégeons vos données
                  conformément au Règlement Général sur la Protection des Données (RGPD).
                </p>
              </div>

              {/* 1. Responsable du traitement */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  1. Responsable du traitement des données
                </h2>
                <p>
                  Le responsable du traitement de vos données personnelles est :
                </p>
                <div className="bg-ishi/5 p-6 my-4">
                  <p>
                    <strong>{RESTAURANT_INFO.name.fr}</strong><br />
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}<br />
                    Email : <a href={`mailto:${RESTAURANT_INFO.contact.email}`} className="text-kin hover:underline">
                      {RESTAURANT_INFO.contact.email}
                    </a><br />
                    Téléphone : {RESTAURANT_INFO.contact.phone}
                  </p>
                </div>
              </div>

              {/* 2. Données collectées */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  2. Données personnelles collectées
                </h2>
                <p>
                  Nous collectons les données personnelles suivantes lors de votre réservation :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Identité :</strong> Nom, prénom</li>
                  <li><strong>Coordonnées :</strong> Email, numéro de téléphone</li>
                  <li><strong>Réservation :</strong> Date, heure, nombre de personnes, type de table</li>
                  <li><strong>Préférences alimentaires :</strong> Allergies, restrictions alimentaires (optionnel)</li>
                  <li><strong>Préférences :</strong> Occasion spéciale, préférences saké (optionnel)</li>
                  <li><strong>Commentaires :</strong> Demandes particulières (optionnel)</li>
                </ul>

                <p className="mt-4">
                  <strong>Données de navigation :</strong> Lors de votre visite sur notre site,
                  nous collectons automatiquement certaines informations techniques (adresse IP,
                  navigateur, pages visitées) via des cookies.
                </p>
              </div>

              {/* 3. Finalités du traitement */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  3. Finalités du traitement
                </h2>
                <p>Vos données personnelles sont collectées pour les finalités suivantes :</p>
                <div className="bg-ishi/5 p-6 my-4 space-y-3">
                  <div>
                    <p className="font-medium text-sumi">Gestion des réservations</p>
                    <p className="text-sm">
                      Base légale : Exécution du contrat<br />
                      Traitement de votre demande de réservation, confirmation, rappels
                    </p>
                  </div>
                  <div className="border-t border-ishi/20 pt-3">
                    <p className="font-medium text-sumi">Relation client</p>
                    <p className="text-sm">
                      Base légale : Intérêt légitime<br />
                      Répondre à vos demandes, améliorer notre service
                    </p>
                  </div>
                  <div className="border-t border-ishi/20 pt-3">
                    <p className="font-medium text-sumi">Respect des obligations alimentaires</p>
                    <p className="text-sm">
                      Base légale : Obligation légale<br />
                      Prise en compte des allergies et restrictions pour votre sécurité
                    </p>
                  </div>
                  <div className="border-t border-ishi/20 pt-3">
                    <p className="font-medium text-sumi">Marketing (avec consentement)</p>
                    <p className="text-sm">
                      Base légale : Consentement<br />
                      Envoi de notre newsletter, offres spéciales (uniquement si vous y consentez)
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Durée de conservation */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  4. Durée de conservation des données
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Données de réservation :</strong> 3 ans à compter de la dernière interaction
                  </li>
                  <li>
                    <strong>Données comptables :</strong> 10 ans (obligation légale)
                  </li>
                  <li>
                    <strong>Cookies :</strong> 13 mois maximum
                  </li>
                  <li>
                    <strong>Données marketing :</strong> 3 ans à compter du dernier contact ou jusqu&apos;au retrait du consentement
                  </li>
                </ul>
              </div>

              {/* 5. Destinataires des données */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  5. Destinataires des données
                </h2>
                <p>
                  Vos données personnelles sont destinées aux services internes de{' '}
                  <strong>{RESTAURANT_INFO.name.fr}</strong> en charge de la gestion des réservations
                  et de la relation client.
                </p>
                <p className="mt-4">
                  Nous pouvons également transmettre vos données à :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Notre prestataire de gestion de réservations (Directus)</li>
                  <li>Notre prestataire d&apos;emailing (si vous avez consenti au marketing)</li>
                  <li>Notre hébergeur web</li>
                </ul>
                <p className="mt-4">
                  <strong>Nous ne vendons ni ne louons vos données personnelles à des tiers.</strong>
                </p>
              </div>

              {/* 6. Transfert hors UE */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  6. Transfert de données hors de l&apos;Union Européenne
                </h2>
                <p>
                  Vos données personnelles sont hébergées et traitées au sein de l&apos;Union Européenne.
                  Aucun transfert hors UE n&apos;est effectué sans garanties appropriées conformément
                  au RGPD.
                </p>
              </div>

              {/* 7. Sécurité */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  7. Sécurité des données
                </h2>
                <p>
                  Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées
                  pour assurer la sécurité de vos données personnelles et empêcher leur déformation,
                  endommagement ou accès par des tiers non autorisés :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Protocole HTTPS pour sécuriser les échanges</li>
                  <li>Accès limité aux données aux seules personnes habilitées</li>
                  <li>Sauvegardes régulières</li>
                  <li>Hébergement sécurisé</li>
                </ul>
              </div>

              {/* 8. Vos droits */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  8. Vos droits sur vos données personnelles
                </h2>
                <p>
                  Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :
                </p>
                <div className="bg-kin/10 p-6 my-4 space-y-3">
                  <div>
                    <p className="font-medium text-sumi">✓ Droit d&apos;accès</p>
                    <p className="text-sm">
                      Obtenir une copie de vos données personnelles
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit de rectification</p>
                    <p className="text-sm">
                      Corriger des données inexactes ou incomplètes
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;)</p>
                    <p className="text-sm">
                      Demander la suppression de vos données (sous réserve des obligations légales)
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit à la limitation du traitement</p>
                    <p className="text-sm">
                      Limiter l&apos;utilisation de vos données dans certaines situations
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit à la portabilité</p>
                    <p className="text-sm">
                      Récupérer vos données dans un format structuré
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit d&apos;opposition</p>
                    <p className="text-sm">
                      S&apos;opposer au traitement de vos données pour des raisons légitimes
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi">✓ Droit de retirer votre consentement</p>
                    <p className="text-sm">
                      Pour les traitements basés sur le consentement (marketing)
                    </p>
                  </div>
                </div>

                <p className="mt-6">
                  <strong>Pour exercer vos droits :</strong>
                </p>
                <div className="bg-ishi/5 p-6 my-4">
                  <p>
                    Envoyez-nous un email à :{' '}
                    <a href={`mailto:${RESTAURANT_INFO.contact.email}`} className="text-kin hover:underline">
                      {RESTAURANT_INFO.contact.email}
                    </a>
                  </p>
                  <p className="mt-2">
                    Ou un courrier postal à :<br />
                    {RESTAURANT_INFO.name.fr}<br />
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
                  </p>
                  <p className="mt-4 text-sm">
                    Nous vous répondrons dans un délai d&apos;un mois maximum. Une pièce d&apos;identité
                    pourra vous être demandée pour vérifier votre identité.
                  </p>
                </div>
              </div>

              {/* 9. Réclamation */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  9. Droit de réclamation auprès de la CNIL
                </h2>
                <p>
                  Si vous estimez que vos droits ne sont pas respectés, vous avez le droit d&apos;introduire
                  une réclamation auprès de la Commission Nationale de l&apos;Informatique et des Libertés (CNIL) :
                </p>
                <div className="bg-ishi/5 p-6 my-4">
                  <p>
                    <strong>CNIL</strong><br />
                    3 Place de Fontenoy<br />
                    TSA 80715<br />
                    75334 PARIS CEDEX 07<br />
                    <br />
                    Site web :{' '}
                    <a
                      href="https://www.cnil.fr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-kin hover:underline"
                    >
                      www.cnil.fr
                    </a>
                  </p>
                </div>
              </div>

              {/* 10. Cookies */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  10. Politique de cookies
                </h2>
                <p>
                  Notre site utilise des cookies pour améliorer votre expérience de navigation.
                </p>
                <p className="mt-4">
                  <strong>Types de cookies utilisés :</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Cookies strictement nécessaires :</strong> Essentiels au fonctionnement
                    du site (pas de consentement requis)
                  </li>
                  <li>
                    <strong>Cookies analytiques :</strong> Mesure d&apos;audience (Google Analytics)
                    - nécessitent votre consentement
                  </li>
                </ul>
                <p className="mt-4">
                  Vous pouvez à tout moment désactiver les cookies depuis les paramètres de votre navigateur.
                  La désactivation des cookies peut affecter le bon fonctionnement du site.
                </p>
              </div>

              {/* 11. Modifications */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  11. Modifications de la politique de confidentialité
                </h2>
                <p>
                  Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment.
                  Toute modification sera publiée sur cette page avec une nouvelle date de mise à jour.
                </p>
                <p className="mt-4">
                  Nous vous encourageons à consulter régulièrement cette page pour prendre connaissance
                  des éventuelles modifications.
                </p>
              </div>

              {/* 12. Contact */}
              <div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  12. Nous contacter
                </h2>
                <p>
                  Pour toute question concernant cette politique de confidentialité ou le traitement
                  de vos données personnelles, contactez-nous :
                </p>
                <div className="bg-kin/10 p-6 my-4 border-l-4 border-kin">
                  <p>
                    📧 Email :{' '}
                    <a href={`mailto:${RESTAURANT_INFO.contact.email}`} className="text-kin hover:underline">
                      {RESTAURANT_INFO.contact.email}
                    </a>
                  </p>
                  <p className="mt-2">
                    📞 Téléphone : {RESTAURANT_INFO.contact.phone}
                  </p>
                  <p className="mt-2">
                    📍 Adresse :<br />
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
                  </p>
                </div>
              </div>

              {/* Date de mise à jour */}
              <div className="text-sm text-sumi/60 border-t border-ishi/20 pt-6 mt-12">
                <p>
                  <strong>Dernière mise à jour :</strong> Décembre 2024
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
