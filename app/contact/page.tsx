import type { Metadata } from 'next';
import Link from 'next/link';
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant';

export const metadata: Metadata = {
  title: 'Contact - Murasaki 紫 | Nous Contacter',
  description: 'Contactez Murasaki pour toute question ou demande spéciale. Téléphone, email, adresse et horaires d\'ouverture.',
  openGraph: {
    title: 'Contact - Murasaki 紫',
    description: 'Contactez notre restaurant kaiseki à Paris',
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-washi">
      {/* Hero Section */}
      <section className="relative py-20 bg-sumi text-washi">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-noto-serif text-4xl md:text-6xl mb-4">
            Nous Contacter
            <span className="block text-2xl md:text-3xl mt-2 text-kin">お問い合わせ</span>
          </h1>
          <p className="text-washi/80 text-lg md:text-xl max-w-2xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos questions
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="font-noto-serif text-3xl text-sumi mb-8">
              Informations
              <span className="block text-xl mt-2 text-kin">情報</span>
            </h2>

            {/* Address */}
            <div className="mb-8 bg-white p-6 rounded-lg shadow-zen">
              <div className="flex items-start mb-4">
                <div className="text-2xl mr-4 text-kin">📍</div>
                <div>
                  <h3 className="font-noto-serif text-xl text-sumi mb-2">Adresse</h3>
                  <p className="text-sumi/70">
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}<br />
                    {RESTAURANT_INFO.contact.address.country}
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-8 bg-white p-6 rounded-lg shadow-zen">
              <div className="flex items-start mb-4">
                <div className="text-2xl mr-4 text-kin">📞</div>
                <div>
                  <h3 className="font-noto-serif text-xl text-sumi mb-2">Téléphone</h3>
                  <a
                    href={`tel:${RESTAURANT_INFO.contact.phone.replace(/\s/g, '')}`}
                    className="text-lg text-shinku hover:text-kin transition-colors"
                  >
                    {RESTAURANT_INFO.contact.phone}
                  </a>
                  <p className="text-sm text-sumi/60 mt-2">
                    Pour les réservations, merci d'utiliser notre{' '}
                    <Link href={ROUTES.reservation} className="text-shinku hover:text-kin underline">
                      formulaire en ligne
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="mb-8 bg-white p-6 rounded-lg shadow-zen">
              <div className="flex items-start mb-4">
                <div className="text-2xl mr-4 text-kin">✉️</div>
                <div>
                  <h3 className="font-noto-serif text-xl text-sumi mb-2">Email</h3>
                  <a
                    href={`mailto:${RESTAURANT_INFO.contact.email}`}
                    className="text-lg text-shinku hover:text-kin transition-colors break-all"
                  >
                    {RESTAURANT_INFO.contact.email}
                  </a>
                  <p className="text-sm text-sumi/60 mt-2">
                    Réponse sous 24h ouvrées
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mb-8 bg-white p-6 rounded-lg shadow-zen">
              <div className="flex items-start mb-4">
                <div className="text-2xl mr-4 text-kin">🕐</div>
                <div className="w-full">
                  <h3 className="font-noto-serif text-xl text-sumi mb-4">Horaires d'ouverture</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-sumi/10 pb-2">
                      <span className="text-sumi/70">Déjeuner</span>
                      <div className="text-right">
                        <div className="text-sumi">{RESTAURANT_INFO.hours.lunch.hours}</div>
                        <div className="text-sm text-sumi/60">{RESTAURANT_INFO.hours.lunch.days}</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center border-b border-sumi/10 pb-2">
                      <span className="text-sumi/70">Dîner</span>
                      <div className="text-right">
                        <div className="text-sumi">{RESTAURANT_INFO.hours.dinner.hours}</div>
                        <div className="text-sm text-sumi/60">{RESTAURANT_INFO.hours.dinner.days}</div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sumi/70">Fermé</span>
                      <div className="text-sumi">{RESTAURANT_INFO.hours.closed}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white p-6 rounded-lg shadow-zen">
              <h3 className="font-noto-serif text-xl text-sumi mb-4">Suivez-nous</h3>
              <div className="flex gap-4">
                <a
                  href={RESTAURANT_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sumi hover:text-kin transition-colors"
                  aria-label="Instagram"
                >
                  <span className="text-2xl">📷</span>
                  <span>Instagram</span>
                </a>
                <a
                  href={RESTAURANT_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sumi hover:text-kin transition-colors"
                  aria-label="Facebook"
                >
                  <span className="text-2xl">👍</span>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-noto-serif text-3xl text-sumi mb-8">
              Envoyez-nous un message
              <span className="block text-xl mt-2 text-kin">メッセージを送る</span>
            </h2>

            <form className="bg-white p-8 rounded-lg shadow-zen">
              <div className="mb-6">
                <label htmlFor="name" className="block text-sumi font-medium mb-2">
                  Nom complet <span className="text-shinku">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-ishi/30 rounded-md focus:outline-none focus:border-kin focus:ring-2 focus:ring-kin/20 transition-all"
                  placeholder="Votre nom"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sumi font-medium mb-2">
                  Email <span className="text-shinku">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-ishi/30 rounded-md focus:outline-none focus:border-kin focus:ring-2 focus:ring-kin/20 transition-all"
                  placeholder="votre@email.fr"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="phone" className="block text-sumi font-medium mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-ishi/30 rounded-md focus:outline-none focus:border-kin focus:ring-2 focus:ring-kin/20 transition-all"
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-sumi font-medium mb-2">
                  Sujet <span className="text-shinku">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 border border-ishi/30 rounded-md focus:outline-none focus:border-kin focus:ring-2 focus:ring-kin/20 transition-all"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="reservation">Question sur une réservation</option>
                  <option value="event">Événement privé</option>
                  <option value="menu">Question sur le menu</option>
                  <option value="allergen">Allergies / Régimes spéciaux</option>
                  <option value="partnership">Partenariat</option>
                  <option value="other">Autre demande</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sumi font-medium mb-2">
                  Message <span className="text-shinku">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-ishi/30 rounded-md focus:outline-none focus:border-kin focus:ring-2 focus:ring-kin/20 transition-all resize-none"
                  placeholder="Votre message..."
                />
              </div>

              <div className="mb-6">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 w-4 h-4 text-kin border-ishi/30 rounded focus:ring-kin"
                  />
                  <span className="text-sm text-sumi/70">
                    J'accepte que mes données soient utilisées pour répondre à ma demande.
                    Consultez notre{' '}
                    <Link href={ROUTES.privacy} className="text-shinku hover:text-kin underline">
                      politique de confidentialité
                    </Link>.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="btn-primary w-full"
              >
                Envoyer le message
              </button>

              <p className="text-sm text-sumi/60 mt-4 text-center">
                Pour les réservations, utilisez notre{' '}
                <Link href={ROUTES.reservation} className="text-shinku hover:text-kin underline">
                  formulaire dédié
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h2 className="font-noto-serif text-3xl text-sumi mb-8 text-center">
            Comment nous trouver
            <span className="block text-xl mt-2 text-kin">アクセス</span>
          </h2>

          <div className="bg-white p-8 rounded-lg shadow-zen">
            <div className="aspect-video rounded-lg overflow-hidden mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2919682087994!2d2.3294!3d48.8692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3b8b9c6915%3A0x9b8a9f6f6f6f6f6f!2s15%20Rue%20de%20la%20Paix%2C%2075002%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation du restaurant Murasaki"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-washi rounded-lg">
                <div className="text-3xl mb-2">🚇</div>
                <h3 className="font-noto-serif text-lg text-sumi mb-2">Métro</h3>
                <p className="text-sm text-sumi/70">Ligne 3, 7, 8<br />Station Opéra</p>
              </div>
              <div className="p-4 bg-washi rounded-lg">
                <div className="text-3xl mb-2">🅿️</div>
                <h3 className="font-noto-serif text-lg text-sumi mb-2">Parking</h3>
                <p className="text-sm text-sumi/70">Parking Vendôme<br />À 200m du restaurant</p>
              </div>
              <div className="p-4 bg-washi rounded-lg">
                <div className="text-3xl mb-2">🚶</div>
                <h3 className="font-noto-serif text-lg text-sumi mb-2">Accès</h3>
                <p className="text-sm text-sumi/70">Restaurant accessible<br />PMR (rez-de-chaussée)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
