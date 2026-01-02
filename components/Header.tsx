'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant'
import { useCart } from '@/lib/context/CartContext'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { getItemCount } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: ROUTES.home, label: 'Accueil' },
    { href: ROUTES.menu, label: 'Carte' },
    { href: ROUTES.about, label: 'À propos' },
    { href: ROUTES.glossary, label: 'Glossaire' },
    { href: ROUTES.contact, label: 'Contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-washi/95 backdrop-blur-sm shadow-zen'
          : 'bg-transparent'
      }`}
    >
      <div className="container-zen">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo / Nom du restaurant */}
          <Link href={ROUTES.home} className="flex flex-col group">
            <span className="text-2xl md:text-3xl font-noto-serif font-light tracking-wider text-sumi transition-colors group-hover:text-shinku">
              {RESTAURANT_INFO.name.fr.toUpperCase()}
            </span>
            <span className="text-xl md:text-2xl text-center text-sumi/70">
              {RESTAURANT_INFO.name.kanji}
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-wider text-sumi hover:text-shinku transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-shinku transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA Réservation + Panier */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={`tel:${RESTAURANT_INFO.contact.phone}`}
              className="text-sm text-sumi hover:text-shinku transition-colors"
            >
              {RESTAURANT_INFO.contact.phone}
            </a>

            {/* Icône panier */}
            <Link href="/panier" className="relative p-2 text-sumi hover:text-shinku transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-shinku text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Link>

            <Link href={ROUTES.reservation} className="btn-accent">
              Réserver
            </Link>
          </div>

          {/* Mobile: Panier + Menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Icône panier mobile */}
            <Link href="/panier" className="relative p-2 text-sumi">
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-shinku text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {/* Menu button */}
            <button
              className="p-2 text-sumi"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-washi border-t border-ishi/20">
          <nav className="container-zen py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-base text-sumi hover:text-shinku transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-ishi/20 space-y-3">
              <a
                href={`tel:${RESTAURANT_INFO.contact.phone}`}
                className="block text-sm text-sumi"
              >
                📞 {RESTAURANT_INFO.contact.phone}
              </a>
              <Link
                href={ROUTES.reservation}
                className="block btn-accent text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Réserver une table
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
