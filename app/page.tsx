import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import MenuItem from '@/components/MenuItem'
import Link from 'next/link'
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant'
import { IMAGES } from '@/lib/images'

export default function Home() {
  // Exemples de plats signatures (à adapter selon votre menu réel)
  const signatureDishes = [
    {
      nameFR: "Toro Nigiri",
      nameJP: "Toro Nigiri",
      nameKanji: "トロ握り",
      description: "Nigiri de thon gras fondant, riz vinaigré, wasabi frais.",
      price: 8.50,
      image: IMAGES.menu.toroNigiri,
      allergenIds: ["fish", "gluten", "soy"],
      origin: "Thon rouge - Méditerranée",
      isFrozen: true,
      isHomemade: true,
    },
    {
      nameFR: "Chawanmushi aux Shiitake",
      nameJP: "Chawanmushi",
      nameKanji: "茶碗蒸し",
      description: "Flan savoureux aux œufs, champignons shiitake, ginkgo, bouillon dashi.",
      price: 12.00,
      image: IMAGES.menu.chawanmushi,
      allergenIds: ["eggs", "fish", "soy"],
      isHomemade: true,
    },
    {
      nameFR: "Tempura de Légumes",
      nameJP: "Yasai Tempura",
      nameKanji: "野菜天ぷら",
      description: "Assortiment de légumes de saison en beignet léger, sauce tentsuyu.",
      price: 14.00,
      image: IMAGES.menu.tempura,
      allergenIds: ["gluten", "eggs", "soy"],
      isHomemade: true,
      isVegetarian: true,
    },
  ]

  const testimonials = [
    {
      name: "Sophie M.",
      rating: 5,
      comment: "Une expérience culinaire exceptionnelle. L'omakase était sublime, chaque plat une œuvre d'art. Le chef Takeshi est un véritable maître.",
      date: "Novembre 2024"
    },
    {
      name: "Jean-Pierre L.",
      rating: 5,
      comment: "Authenticité et raffinement. On se croirait à Tokyo. Le service est impeccable et les produits d'une fraîcheur remarquable.",
      date: "Octobre 2024"
    },
    {
      name: "Marie D.",
      rating: 5,
      comment: "La meilleure expérience kaiseki à Paris. Le menu change selon les saisons, chaque visite est unique. Un voyage culinaire mémorable.",
      date: "Septembre 2024"
    }
  ]

  return (
    <>
      <Header />

      <main>
        {/* Section Hero */}
        <Hero />

        {/* Section Notre Histoire / 私たちについて */}
        <section className="section-spacing bg-washi">
          <div className="container-zen">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              {/* Texte (3/5) */}
              <div className="lg:col-span-3">
                <div className="mb-4">
                  <span className="text-sm uppercase tracking-widest text-ishi">
                    Notre Histoire
                  </span>
                  <h2 className="mt-2 text-sumi">
                    L&apos;Art du Kaiseki<br />
                    <span className="text-3xl text-kin font-noto-sans">懐石の芸術</span>
                  </h2>
                </div>
                <div className="divider-zen ml-0" />
                <div className="space-y-4 text-sumi/80 leading-relaxed">
                  <p>
                    Fondé en 2018 par le chef <strong>Takeshi Yamamoto</strong>, Murasaki incarne l&apos;alliance entre la tradition culinaire japonaise et l&apos;excellence des produits français.
                  </p>
                  <p>
                    Formé pendant 15 ans à Tokyo dans des établissements étoilés, le chef Takeshi a souhaité apporter à Paris l&apos;authenticité de la cuisine <strong>Edomae</strong> (江戸前) – cette tradition de sushi née à Tokyo il y a plus de 200 ans.
                  </p>
                  <p className="text-base font-medium text-sumi">
                    Notre philosophie : <span className="font-noto-sans text-kin">こだわり</span> (Kodawari)
                  </p>
                  <p>
                    Le <strong>kodawari</strong> représente l&apos;attachement obsessionnel à la perfection dans les moindres détails. Chez Murasaki, cela se traduit par une sélection rigoureuse des ingrédients, un respect absolu de la saisonnalité (<span className="font-noto-sans">旬</span> - shun), et une présentation qui célèbre la beauté naturelle de chaque élément.
                  </p>
                </div>
                <div className="mt-8">
                  <Link href={ROUTES.about} className="btn-primary">
                    Découvrir notre histoire
                  </Link>
                </div>
              </div>

              {/* Image (2/5) */}
              <div className="lg:col-span-2">
                <div className="relative h-96 lg:h-full min-h-[400px] shadow-zen overflow-hidden">
                  <img
                    src={IMAGES.ambiance.chefAtWork}
                    alt="Chef Takeshi Yamamoto"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Nos Spécialités / おすすめ料理 */}
        <section className="section-spacing bg-white">
          <div className="container-zen">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-widest text-ishi">
                Découvrez
              </span>
              <h2 className="mt-2 text-sumi">
                Nos Spécialités<br />
                <span className="text-3xl text-kin font-noto-sans">おすすめ料理</span>
              </h2>
              <div className="divider-zen" />
              <p className="text-sumi/70 max-w-2xl mx-auto leading-relaxed">
                Une sélection de nos créations signature, préparées avec des produits de saison d&apos;exception.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {signatureDishes.map((dish, index) => (
                <MenuItem key={index} {...dish} />
              ))}
            </div>

            <div className="text-center">
              <Link href={ROUTES.menu} className="btn-primary">
                Voir la carte complète
              </Link>
            </div>
          </div>
        </section>

        {/* Section Omakase (Menu dégustation chef) */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-washi mb-4">
                Menu Omakase<br />
                <span className="text-4xl text-kin font-noto-sans">おまかせ</span>
              </h2>
              <div className="divider-zen bg-washi/30" />
              <p className="text-xl text-washi/90 mb-6 leading-relaxed">
                &quot;Je m&apos;en remets à vous&quot;
              </p>
              <p className="text-washi/80 mb-8 leading-relaxed max-w-2xl mx-auto">
                Laissez-vous guider par notre chef Takeshi dans un voyage culinaire unique. Le menu Omakase est composé selon le marché du jour et les inspirations du chef, mettant en valeur les produits de saison à leur apogée.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
                <div className="border border-washi/20 p-8">
                  <div className="text-5xl font-light text-kin mb-4">5</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-4">65€</div>
                  <p className="text-sm text-washi/60">
                    Découverte de la cuisine kaiseki
                  </p>
                </div>
                <div className="border-2 border-kin p-8 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-kin text-sumi px-4 py-1 text-xs uppercase tracking-wider">
                    Populaire
                  </div>
                  <div className="text-5xl font-light text-kin mb-4">7</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-4">85€</div>
                  <p className="text-sm text-washi/60">
                    Expérience kaiseki complète
                  </p>
                </div>
                <div className="border border-washi/20 p-8">
                  <div className="text-5xl font-light text-kin mb-4">9</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-4">120€</div>
                  <p className="text-sm text-washi/60">
                    Voyage gastronomique ultime
                  </p>
                </div>
              </div>

              <p className="text-sm text-washi/60 mb-8">
                Accord saké disponible : +25€ / +35€ / +50€<br />
                Réservation obligatoire 48h à l&apos;avance
              </p>

              <Link href={ROUTES.reservation} className="btn-accent">
                Réserver un Omakase
              </Link>
            </div>
          </div>
        </section>

        {/* Section Avis / お客様の声 */}
        <section className="section-spacing bg-washi">
          <div className="container-zen">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-widest text-ishi">
                Témoignages
              </span>
              <h2 className="mt-2 text-sumi">
                Avis de nos clients<br />
                <span className="text-3xl text-kin font-noto-sans">お客様の声</span>
              </h2>
              <div className="divider-zen" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-8 shadow-zen">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-kin text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-sumi/80 italic mb-6 leading-relaxed">
                    &quot;{testimonial.comment}&quot;
                  </p>
                  <div className="border-t border-ishi/20 pt-4">
                    <p className="font-medium text-sumi">{testimonial.name}</p>
                    <p className="text-sm text-ishi">{testimonial.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section Réservation */}
        <section className="section-spacing bg-white">
          <div className="container-zen">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-sumi mb-4">
                Réservez votre table<br />
                <span className="text-3xl text-kin font-noto-sans">予約する</span>
              </h2>
              <div className="divider-zen" />
              <p className="text-sumi/80 mb-8 leading-relaxed">
                Réservation fortement recommandée, en particulier pour les menus Omakase et les week-ends.
                Nous acceptons les réservations jusqu&apos;à 2 mois à l&apos;avance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={ROUTES.reservation} className="btn-accent">
                  Réserver en ligne
                </Link>
                <a href={`tel:${RESTAURANT_INFO.contact.phone}`} className="btn-secondary">
                  Appeler : {RESTAURANT_INFO.contact.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section Accès / アクセス */}
        <section className="section-spacing bg-ishi/10">
          <div className="container-zen">
            <div className="text-center mb-12">
              <h2 className="text-sumi mb-2">
                Comment nous trouver<br />
                <span className="text-3xl text-kin font-noto-sans">アクセス</span>
              </h2>
              <div className="divider-zen" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Carte Google Maps */}
              <div className="h-96 shadow-zen rounded-lg overflow-hidden">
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

              {/* Informations pratiques */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-noto-serif text-sumi mb-3">📍 Adresse</h3>
                  <p className="text-sumi/80">
                    {RESTAURANT_INFO.contact.address.street}<br />
                    {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-noto-serif text-sumi mb-3">🚇 Transports</h3>
                  <ul className="space-y-2 text-sumi/80">
                    <li>• Métro : Opéra (lignes 3, 7, 8) - 3 min à pied</li>
                    <li>• RER : Auber (ligne A) - 5 min à pied</li>
                    <li>• Bus : lignes 21, 27, 29, 95</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-noto-serif text-sumi mb-3">🕐 Horaires</h3>
                  <div className="space-y-2 text-sumi/80">
                    <p>
                      <strong>Déjeuner :</strong> {RESTAURANT_INFO.hours.lunch.days}<br />
                      {RESTAURANT_INFO.hours.lunch.hours}
                    </p>
                    <p>
                      <strong>Dîner :</strong> {RESTAURANT_INFO.hours.dinner.days}<br />
                      {RESTAURANT_INFO.hours.dinner.hours}
                    </p>
                    <p className="text-shinku">
                      Fermé : {RESTAURANT_INFO.hours.closed}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-noto-serif text-sumi mb-3">🅿️ Parking</h3>
                  <p className="text-sumi/80">
                    Parking public à proximité :<br />
                    Place Vendôme (5 min à pied)
                  </p>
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
