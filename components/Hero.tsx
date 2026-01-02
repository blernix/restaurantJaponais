'use client'

import Link from 'next/link'
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant'
import { IMAGES } from '@/lib/images'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Image de fond avec effet parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat parallax-bg"
        style={{
          backgroundImage: `url(${IMAGES.hero.kaiseki})`,
        }}
      >
        {/* Overlay noir subtil pour le contraste */}
        <div className="overlay-light" />
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 text-center text-white px-6 fade-in">
        {/* Nom du restaurant avec kanji */}
        <div className="mb-8 md:mb-12">
          <h1 className="font-light tracking-[0.3em] mb-4">
            {RESTAURANT_INFO.name.fr.toUpperCase()}
          </h1>
          <div className="text-5xl md:text-6xl font-noto-serif text-kin">
            {RESTAURANT_INFO.name.kanji}
          </div>
        </div>

        {/* Ligne de séparation japonaise */}
        <div className="w-32 h-px bg-white/60 mx-auto mb-8 md:mb-12" />

        {/* Baseline */}
        <p className="text-xl md:text-2xl font-light mb-4 max-w-3xl mx-auto leading-relaxed">
          {RESTAURANT_INFO.baseline.fr}
        </p>

        {/* Sous-titre en japonais */}
        <p className="text-base md:text-lg font-noto-sans text-washi/80 mb-12 md:mb-16">
          {RESTAURANT_INFO.baseline.jp}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href={ROUTES.reservation}
            className="px-10 py-4 bg-shinku text-white hover:bg-opacity-90 transition-all duration-300 text-base tracking-wider uppercase shadow-zen"
          >
            Réserver une table
          </Link>
          <Link
            href={ROUTES.menu}
            className="px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-sumi transition-all duration-300 text-base tracking-wider uppercase"
          >
            Découvrir la carte
          </Link>
        </div>

        {/* Badge Kaiseki */}
        <div className="mt-16 md:mt-20">
          <div className="inline-flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-washi/70 mb-2">
              Cuisine
            </span>
            <span className="text-2xl font-noto-serif text-kin">
              懐石
            </span>
            <span className="text-sm text-washi/80 mt-1">
              Kaiseki
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/70 text-xs uppercase tracking-wider">
          Défiler
        </span>
        <div className="scroll-indicator" />
      </div>

      {/* Motif japonais subtil en coin (optionnel) */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Motif vagues japonaises (seigaiha) */}
          <defs>
            <pattern id="seigaiha" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="0" cy="20" r="20" fill="none" stroke="white" strokeWidth="0.5" />
              <circle cx="10" cy="20" r="10" fill="none" stroke="white" strokeWidth="0.5" />
              <circle cx="20" cy="20" r="20" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#seigaiha)" />
        </svg>
      </div>
    </section>
  )
}
