import type { Metadata } from 'next';
import Link from 'next/link';
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant';

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente - Murasaki 紫',
  description: 'Conditions générales de vente et d\'utilisation du restaurant Murasaki à Paris.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function CGVPage() {
  const lastUpdate = "8 décembre 2025";

  return (
    <main className="min-h-screen bg-washi">
      <div className="container mx-auto px-4 py-20 max-w-4xl">
        <div className="bg-white rounded-lg shadow-zen p-8 md:p-12">
          <h1 className="font-noto-serif text-4xl text-sumi mb-2">
            Conditions Générales de Vente
          </h1>
          <p className="text-sumi/60 mb-8">Dernière mise à jour : {lastUpdate}</p>

          <div className="prose prose-lg max-w-none text-sumi/80 space-y-8">
            {/* Article 1 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">1. Champ d'application</h2>
              <p>
                Les présentes Conditions Générales de Vente (CGV) s'appliquent à tous les services proposés par le restaurant
                <strong> {RESTAURANT_INFO.name.fr}</strong>, situé au {RESTAURANT_INFO.contact.address.street},{' '}
                {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city},
                SIRET : {RESTAURANT_INFO.legal.siret}.
              </p>
              <p>
                Toute réservation ou commande implique l'acceptation sans réserve des présentes CGV par le client.
              </p>
            </section>

            {/* Article 2 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">2. Réservations</h2>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">2.1 Modalités de réservation</h3>
              <p>
                Les réservations peuvent être effectuées :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>En ligne via notre formulaire de réservation sur <Link href={ROUTES.reservation} className="text-shinku hover:text-kin underline">www.murasaki-paris.fr/reservation</Link></li>
                <li>Par téléphone au {RESTAURANT_INFO.contact.phone}</li>
                <li>Par email à {RESTAURANT_INFO.contact.email}</li>
              </ul>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">2.2 Délai de réservation</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Réservation standard : minimum {RESTAURANT_INFO.reservations.advanceNotice.regular}h à l'avance</li>
                <li>Menu Omakase : minimum {RESTAURANT_INFO.reservations.advanceNotice.omakase}h à l'avance</li>
              </ul>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">2.3 Confirmation</h3>
              <p>
                Toute réservation fera l'objet d'une confirmation par email ou SMS. La réservation n'est définitive qu'après
                réception de cette confirmation.
              </p>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">2.4 Nombre de convives</h3>
              <p>
                Le nombre maximum de convives par réservation est de {RESTAURANT_INFO.reservations.maxPartySize} personnes.
                Pour les groupes plus importants ou événements privés, merci de nous contacter directement.
              </p>
            </section>

            {/* Article 3 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">3. Annulation et modification</h2>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">3.1 Par le client</h3>
              <p>
                Toute annulation ou modification de réservation doit être effectuée au minimum{' '}
                {RESTAURANT_INFO.reservations.cancellationPolicy.free}h avant la date et l'heure prévues.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong>Annulation gratuite :</strong> Plus de {RESTAURANT_INFO.reservations.cancellationPolicy.free}h avant la réservation
                </li>
                <li>
                  <strong>Annulation tardive :</strong> Moins de {RESTAURANT_INFO.reservations.cancellationPolicy.free}h avant,
                  des frais de {RESTAURANT_INFO.reservations.cancellationPolicy.deposit}€ par personne pourront être facturés
                  pour les menus Omakase
                </li>
                <li>
                  <strong>No-show :</strong> En cas d'absence sans annulation, l'intégralité du menu réservé pourra être facturée
                </li>
              </ul>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">3.2 Par le restaurant</h3>
              <p>
                Le restaurant se réserve le droit d'annuler une réservation en cas de force majeure ou de circonstances
                exceptionnelles. Le client en sera informé dans les meilleurs délais et aucun frais ne lui sera facturé.
              </p>
            </section>

            {/* Article 4 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">4. Retard</h2>
              <p>
                En cas de retard de plus de 15 minutes, le restaurant se réserve le droit de disposer de la table réservée.
                Nous vous invitons à nous prévenir au plus vite en cas de retard prévisible.
              </p>
              <p>
                Une table ne peut être garantie au-delà de 15 minutes après l'heure de réservation sans notification préalable.
              </p>
            </section>

            {/* Article 5 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">5. Tarifs et paiement</h2>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">5.1 Tarification</h3>
              <p>
                Les prix affichés sur notre carte et notre site internet sont exprimés en euros TTC (TVA 10% pour la restauration).
                Ils sont susceptibles d'être modifiés à tout moment mais seront facturés sur la base des tarifs en vigueur
                au moment de la commande.
              </p>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">5.2 Moyens de paiement acceptés</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Espèces</li>
                <li>Carte bancaire (CB, Visa, Mastercard, American Express)</li>
                <li>Tickets restaurant (déjeuner uniquement, dans la limite légale)</li>
                <li>Chèques vacances</li>
              </ul>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">5.3 Facturation</h3>
              <p>
                Le règlement s'effectue à la fin du repas. Une facture acquittée sera remise sur demande.
              </p>
            </section>

            {/* Article 6 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">6. Menus Omakase</h2>
              <p>
                Les menus Omakase ("je vous laisse choisir") sont composés quotidiennement par le chef selon les arrivages
                et les saisons. Ils ne peuvent être personnalisés, à l'exception des restrictions alimentaires et allergies
                signalées lors de la réservation.
              </p>
              <p>
                Pour garantir la qualité de l'expérience, les menus Omakase doivent être commandés par l'ensemble des convives
                d'une même table (minimum 2 personnes).
              </p>
            </section>

            {/* Article 7 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">7. Allergies et régimes alimentaires</h2>
              <p>
                Il est impératif de signaler toute allergie, intolérance ou régime alimentaire spécifique lors de la réservation.
                Nous nous efforçons de nous adapter dans la mesure du possible, mais ne pouvons garantir l'absence totale
                de traces allergènes dans nos préparations.
              </p>
              <p>
                Pour les allergies sévères, nous recommandons de contacter directement le restaurant avant toute réservation.
              </p>
              <p>
                Consultez notre page <Link href={ROUTES.menu} className="text-shinku hover:text-kin underline">carte</Link> pour
                les informations détaillées sur les allergènes de chaque plat.
              </p>
            </section>

            {/* Article 8 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">8. Service et comportement</h2>
              <p>
                Le restaurant se réserve le droit de refuser l'accès ou de demander le départ de tout client dont le comportement
                serait jugé inapproprié, perturbateur ou irrespectueux envers le personnel ou les autres clients.
              </p>
              <p>
                Tenue correcte exigée. Nous recommandons une tenue élégante décontractée (smart casual).
              </p>
            </section>

            {/* Article 9 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">9. Boissons alcoolisées</h2>
              <p>
                Le restaurant dispose d'une {RESTAURANT_INFO.legal.licenseName} ({RESTAURANT_INFO.legal.licenseNumber}).
                L'abus d'alcool est dangereux pour la santé, à consommer avec modération.
              </p>
              <p>
                La vente d'alcool est interdite aux mineurs de moins de 18 ans. Une pièce d'identité pourra être demandée.
              </p>
            </section>

            {/* Article 10 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">10. Responsabilité</h2>
              <p>
                Le restaurant décline toute responsabilité en cas de :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Perte, vol ou dégradation d'objets personnels dans l'enceinte du restaurant</li>
                <li>Accident survenu à l'extérieur de l'établissement</li>
                <li>Dommages résultant d'une mauvaise utilisation des installations mises à disposition</li>
              </ul>
            </section>

            {/* Article 11 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">11. Données personnelles</h2>
              <p>
                Les données personnelles collectées lors des réservations sont traitées conformément au RGPD et à notre{' '}
                <Link href={ROUTES.privacy} className="text-shinku hover:text-kin underline">
                  Politique de Confidentialité
                </Link>.
              </p>
              <p>
                Elles sont utilisées uniquement pour la gestion des réservations et peuvent être supprimées sur simple demande.
              </p>
            </section>

            {/* Article 12 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">12. Photographie et réseaux sociaux</h2>
              <p>
                Les clients sont autorisés à prendre des photos de leurs plats pour un usage personnel ou sur les réseaux sociaux,
                à condition de ne pas utiliser de flash ni de perturber le service ou les autres clients.
              </p>
              <p>
                Nous apprécions que vous mentionniez notre restaurant (@murasaki_paris) dans vos publications.
              </p>
              <p>
                Les photographies ou vidéos incluant d'autres clients ou le personnel nécessitent leur consentement préalable.
              </p>
            </section>

            {/* Article 13 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">13. Litiges et réclamations</h2>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">13.1 Médiation</h3>
              <p>
                En cas de litige, le client peut contacter notre service client à l'adresse {RESTAURANT_INFO.contact.email}.
                Nous nous engageons à traiter toute réclamation dans les meilleurs délais.
              </p>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">13.2 Droit applicable</h3>
              <p>
                Les présentes CGV sont soumises au droit français. En cas de litige non résolu à l'amiable, les tribunaux
                français seront seuls compétents.
              </p>

              <h3 className="font-noto-serif text-xl text-sumi mb-3 mt-6">13.3 Médiation de la consommation</h3>
              <p>
                Conformément à l'article L.616-1 du Code de la consommation, en cas de litige le client peut recourir gratuitement
                au service de médiation :
              </p>
              <div className="bg-washi p-4 rounded-lg mt-4">
                <p className="mb-0">
                  <strong>Centre de Médiation et d'Arbitrage de Paris (CMAP)</strong><br />
                  39 avenue Franklin D. Roosevelt, 75008 Paris<br />
                  <a href="https://www.cmap.fr" className="text-shinku hover:text-kin underline" target="_blank" rel="noopener noreferrer">
                    www.cmap.fr
                  </a>
                </p>
              </div>
            </section>

            {/* Article 14 */}
            <section>
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">14. Modification des CGV</h2>
              <p>
                Le restaurant se réserve le droit de modifier les présentes CGV à tout moment. Les nouvelles conditions
                seront applicables dès leur mise en ligne sur le site internet.
              </p>
              <p>
                Il est conseillé de consulter régulièrement cette page pour prendre connaissance des éventuelles modifications.
              </p>
            </section>

            {/* Contact */}
            <section className="bg-kin/10 p-6 rounded-lg mt-12">
              <h2 className="font-noto-serif text-2xl text-sumi mb-4">Contact</h2>
              <p className="mb-2">
                <strong>Restaurant {RESTAURANT_INFO.name.fr}</strong>
              </p>
              <p>
                {RESTAURANT_INFO.contact.address.street}<br />
                {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}<br />
                {RESTAURANT_INFO.contact.address.country}
              </p>
              <p className="mt-4">
                Téléphone : {RESTAURANT_INFO.contact.phone}<br />
                Email : {RESTAURANT_INFO.contact.email}
              </p>
              <p className="mt-4 text-sm">
                SIRET : {RESTAURANT_INFO.legal.siret}<br />
                TVA : {RESTAURANT_INFO.legal.tva}<br />
                {RESTAURANT_INFO.legal.licenseName}
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-sumi/10 text-center">
            <p className="text-sumi/60 text-sm mb-6">
              Pour toute question concernant ces conditions générales, n'hésitez pas à nous contacter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={ROUTES.contact} className="btn-secondary inline-block">
                Nous contacter
              </Link>
              <Link href={ROUTES.reservation} className="btn-primary inline-block">
                Réserver une table
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
