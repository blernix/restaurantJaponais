import Link from 'next/link'
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-sumi text-washi">
      <div className="container-zen py-ma-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Colonne 1 : Informations restaurant */}
          <div>
            <h3 className="text-2xl font-noto-serif mb-6 flex flex-col">
              <span>{RESTAURANT_INFO.name.fr}</span>
              <span className="text-xl text-kin">{RESTAURANT_INFO.name.kanji}</span>
            </h3>
            <p className="text-washi/80 mb-6 font-light">
              {RESTAURANT_INFO.baseline.fr}
            </p>
            <div className="space-y-2 text-sm text-washi/70">
              <p>{RESTAURANT_INFO.contact.address.street}</p>
              <p>
                {RESTAURANT_INFO.contact.address.zipCode} {RESTAURANT_INFO.contact.address.city}
              </p>
              <p className="pt-2">
                <a
                  href={`tel:${RESTAURANT_INFO.contact.phone}`}
                  className="hover:text-kin transition-colors"
                >
                  {RESTAURANT_INFO.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${RESTAURANT_INFO.contact.email}`}
                  className="hover:text-kin transition-colors"
                >
                  {RESTAURANT_INFO.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Colonne 2 : Horaires & Navigation */}
          <div>
            <h4 className="text-lg font-noto-serif mb-6 text-kin">Horaires</h4>
            <div className="space-y-3 text-sm text-washi/80 mb-8">
              <div>
                <p className="font-medium text-washi">Déjeuner</p>
                <p>{RESTAURANT_INFO.hours.lunch.days}</p>
                <p>{RESTAURANT_INFO.hours.lunch.hours}</p>
              </div>
              <div>
                <p className="font-medium text-washi">Dîner</p>
                <p>{RESTAURANT_INFO.hours.dinner.days}</p>
                <p>{RESTAURANT_INFO.hours.dinner.hours}</p>
              </div>
              <div>
                <p className="text-shinku">Fermé : {RESTAURANT_INFO.hours.closed}</p>
              </div>
            </div>

            <h4 className="text-lg font-noto-serif mb-4 text-kin">Navigation</h4>
            <nav className="space-y-2 text-sm">
              <Link
                href={ROUTES.home}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Accueil
              </Link>
              <Link
                href={ROUTES.menu}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Carte
              </Link>
              <Link
                href={ROUTES.about}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                À propos
              </Link>
              <Link
                href={ROUTES.reservation}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Réservation
              </Link>
              <Link
                href={ROUTES.glossary}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Glossaire
              </Link>
            </nav>
          </div>

          {/* Colonne 3 : Légal & Réseaux sociaux */}
          <div>
            <h4 className="text-lg font-noto-serif mb-6 text-kin">Suivez-nous</h4>
            <div className="flex space-x-4 mb-8">
              <a
                href={RESTAURANT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-washi/30 hover:border-kin hover:text-kin transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={RESTAURANT_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-washi/30 hover:border-kin hover:text-kin transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>

            <h4 className="text-lg font-noto-serif mb-4 text-kin">Informations légales</h4>
            <nav className="space-y-2 text-sm mb-6">
              <Link
                href={ROUTES.legal}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Mentions légales
              </Link>
              <Link
                href={ROUTES.privacy}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                Politique de confidentialité
              </Link>
              <Link
                href={ROUTES.cgv}
                className="block text-washi/80 hover:text-kin transition-colors"
              >
                CGV
              </Link>
            </nav>

            <div className="text-xs text-washi/60 space-y-1">
              <p>SIRET : {RESTAURANT_INFO.legal.siret}</p>
              <p>{RESTAURANT_INFO.legal.licenseName}</p>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-washi/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-washi/60">
            <p>
              © {currentYear} {RESTAURANT_INFO.name.fr}. Tous droits réservés.
            </p>
            <p className="mt-4 md:mt-0 font-noto-sans">
              作られた愛と情熱で (Fait avec amour et passion)
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
