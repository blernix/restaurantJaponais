import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ReservationForm from '@/components/ReservationForm'
import { RESTAURANT_INFO } from '@/lib/constants/restaurant'

export const metadata = {
  title: 'Réservation - Murasaki 紫 | Restaurant Kaiseki Paris',
  description: 'Réservez votre table au restaurant Murasaki. Menu kaiseki et omakase disponibles.',
}

export default function ReservationPage() {
  return (
    <>
      <Header />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen text-center">
            <h1 className="mb-4">
              Réserver une table<br />
              <span className="text-5xl text-kin font-noto-sans">予約する</span>
            </h1>
            <div className="divider-zen bg-washi/30" />
            <p className="text-xl text-washi/80 max-w-3xl mx-auto leading-relaxed">
              Réservez votre expérience gastronomique kaiseki au cœur de Paris
            </p>
          </div>
        </section>

        {/* Informations importantes */}
        <section className="section-spacing bg-washi">
          <div className="container-zen max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 shadow-zen text-center">
                <div className="text-4xl mb-3">⏰</div>
                <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                  Délai de réservation
                </h3>
                <p className="text-sm text-sumi/70">
                  Minimum 24h à l&apos;avance<br />
                  48h pour les menus Omakase
                </p>
              </div>

              <div className="bg-white p-6 shadow-zen text-center">
                <div className="text-4xl mb-3">👥</div>
                <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                  Groupes
                </h3>
                <p className="text-sm text-sumi/70">
                  Jusqu&apos;à 8 personnes en ligne<br />
                  Pour plus, contactez-nous
                </p>
              </div>

              <div className="bg-white p-6 shadow-zen text-center">
                <div className="text-4xl mb-3">📞</div>
                <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                  Contact direct
                </h3>
                <p className="text-sm text-sumi/70">
                  <a
                    href={`tel:${RESTAURANT_INFO.contact.phone}`}
                    className="text-kin hover:underline"
                  >
                    {RESTAURANT_INFO.contact.phone}
                  </a>
                  <br />
                  Mardi - Samedi, 10h-18h
                </p>
              </div>
            </div>

            {/* Politique d'annulation */}
            <div className="bg-kin/10 border-l-4 border-kin p-6 mb-12">
              <h3 className="font-noto-serif text-lg mb-3 text-sumi">
                Politique d&apos;annulation
              </h3>
              <ul className="text-sm text-sumi/80 space-y-2">
                <li>
                  <strong>Annulation gratuite</strong> jusqu&apos;à 24h avant la réservation
                </li>
                <li>
                  Pour les <strong>menus Omakase</strong> ou groupes &gt;8 personnes : annulation gratuite jusqu&apos;à <strong>48h avant</strong>
                </li>
                <li>
                  En cas d&apos;annulation tardive ou no-show : caution de <strong>30€/personne</strong> conservée
                </li>
                <li>
                  Modification de réservation : contactez-nous par téléphone ou email
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Formulaire de réservation */}
        <section className="section-spacing bg-white">
          <div className="container-zen max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="text-sumi mb-2">
                Formulaire de réservation
              </h2>
              <div className="divider-zen" />
              <p className="text-sumi/70">
                Remplissez le formulaire ci-dessous. Nous vous confirmerons votre réservation par email sous 24h.
              </p>
            </div>

            <div className="bg-washi p-8 md:p-12 shadow-zen">
              <ReservationForm />
            </div>
          </div>
        </section>

        {/* Note importante */}
        <section className="bg-ishi/10 py-12">
          <div className="container-zen max-w-3xl text-center">
            <h3 className="font-noto-serif text-xl mb-4 text-sumi">
              Besoin d&apos;aide ?
            </h3>
            <p className="text-sumi/80 mb-6 leading-relaxed">
              Pour toute question concernant votre réservation, allergies spécifiques,
              groupes importants ou événements privés, notre équipe se tient à votre disposition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${RESTAURANT_INFO.contact.phone}`}
                className="btn-primary"
              >
                📞 Appeler
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.contact.email}`}
                className="btn-secondary"
              >
                ✉️ Email
              </a>
            </div>
          </div>
        </section>

        {/* Horaires et localisation */}
        <section className="section-spacing bg-washi">
          <div className="container-zen max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-noto-serif text-sumi mb-6">
                  Horaires d&apos;ouverture
                </h3>
                <div className="space-y-4 text-sumi/80">
                  <div className="flex justify-between border-b border-ishi/20 pb-3">
                    <span className="font-medium">Déjeuner</span>
                    <span>{RESTAURANT_INFO.hours.lunch.hours}</span>
                  </div>
                  <div className="flex justify-between border-b border-ishi/20 pb-3">
                    <span className="font-medium">Dîner</span>
                    <span>{RESTAURANT_INFO.hours.dinner.hours}</span>
                  </div>
                  <div className="flex justify-between pb-3">
                    <span className="font-medium">Jours</span>
                    <span>{RESTAURANT_INFO.hours.lunch.days}</span>
                  </div>
                  <div className="bg-shinku/10 p-4 border-l-4 border-shinku">
                    <span className="text-sm font-medium text-shinku">
                      Fermé : {RESTAURANT_INFO.hours.closed}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-noto-serif text-sumi mb-6">
                  Comment nous trouver
                </h3>
                <div className="space-y-3 text-sumi/80">
                  <div>
                    <p className="font-medium text-sumi mb-1">📍 Adresse</p>
                    <p>
                      {RESTAURANT_INFO.contact.address.street}<br />
                      {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi mb-1">🚇 Métro</p>
                    <p>Opéra (lignes 3, 7, 8) - 3 min à pied</p>
                  </div>
                  <div>
                    <p className="font-medium text-sumi mb-1">🅿️ Parking</p>
                    <p>Parking Place Vendôme (5 min à pied)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
