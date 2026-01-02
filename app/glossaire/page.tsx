'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { GLOSSARY, GLOSSARY_CATEGORIES, GlossaryTerm } from '@/lib/constants/glossary'

export default function GlossairePage() {
  const [selectedCategory, setSelectedCategory] = useState<GlossaryTerm['category'] | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Filtrer les termes par catégorie et recherche
  const filteredTerms = GLOSSARY.filter((term) => {
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory
    const matchesSearch =
      searchQuery === '' ||
      term.nameFR.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.nameJP.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen text-center">
            <h1 className="mb-4">
              Glossaire Japonais<br />
              <span className="text-5xl text-kin font-noto-sans">用語集</span>
            </h1>
            <div className="divider-zen bg-washi/30" />
            <p className="text-xl text-washi/80 max-w-3xl mx-auto leading-relaxed">
              Découvrez les termes essentiels de la cuisine japonaise kaiseki.
              Un guide pour enrichir votre expérience culinaire.
            </p>
          </div>
        </section>

        {/* Barre de recherche et filtres */}
        <section className="bg-washi border-b border-ishi/20 sticky top-20 z-40">
          <div className="container-zen py-6">
            {/* Barre de recherche */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Rechercher un terme... (ex: sashimi, 寿司, kaiseki)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi bg-white"
              />
            </div>

            {/* Filtres par catégorie */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-sm transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-kin text-sumi'
                    : 'bg-white border border-ishi/30 text-sumi hover:border-kin'
                }`}
              >
                Tous
              </button>
              {Object.entries(GLOSSARY_CATEGORIES).map(([key, cat]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key as GlossaryTerm['category'])}
                  className={`px-4 py-2 text-sm transition-colors ${
                    selectedCategory === key
                      ? 'bg-kin text-sumi'
                      : 'bg-white border border-ishi/30 text-sumi hover:border-kin'
                  }`}
                >
                  {cat.icon} {cat.fr}
                </button>
              ))}
            </div>

            {/* Nombre de résultats */}
            <div className="mt-4 text-sm text-sumi/60">
              {filteredTerms.length} terme{filteredTerms.length > 1 ? 's' : ''} trouvé{filteredTerms.length > 1 ? 's' : ''}
            </div>
          </div>
        </section>

        {/* Liste des termes */}
        <section className="section-spacing bg-washi">
          <div className="container-zen">
            {filteredTerms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTerms.map((term) => (
                  <div
                    key={term.id}
                    className="bg-white p-6 shadow-zen hover:shadow-zen-hover transition-shadow"
                  >
                    {/* Catégorie badge */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-kin/10 text-kin text-xs uppercase tracking-wider">
                        {GLOSSARY_CATEGORIES[term.category].icon}{' '}
                        {GLOSSARY_CATEGORIES[term.category].fr}
                      </span>
                    </div>

                    {/* Nom du terme */}
                    <div className="mb-4">
                      <h3 className="text-2xl font-noto-serif text-sumi mb-1">
                        {term.nameFR}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-lg text-ishi italic font-light">
                          {term.nameJP}
                        </span>
                        {term.kanji && (
                          <span className="text-2xl text-sumi/70 font-noto-sans">
                            {term.kanji}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sumi/80 leading-relaxed text-sm">
                      {term.description}
                    </p>

                    {/* Image (si disponible) */}
                    {term.image && (
                      <div className="mt-4 h-48 overflow-hidden">
                        <img
                          src={term.image}
                          alt={term.nameFR}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-sumi/60 text-lg">
                  Aucun terme trouvé pour votre recherche.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                  }}
                  className="mt-4 btn-secondary"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Section Aide */}
        <section className="section-spacing bg-kin/5">
          <div className="container-zen">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-sumi mb-4 text-3xl">
                Besoin d&apos;aide ?
              </h2>
              <div className="divider-zen" />
              <p className="text-sumi/80 mb-8 leading-relaxed">
                Notre équipe se fera un plaisir de vous expliquer chaque plat et de vous guider
                dans votre découverte de la cuisine kaiseki.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="bg-white p-6 shadow-zen">
                  <div className="text-3xl mb-3">🍱</div>
                  <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                    Demandez conseil
                  </h3>
                  <p className="text-sm text-sumi/70">
                    Notre personnel est formé pour vous conseiller et répondre à toutes vos questions.
                  </p>
                </div>
                <div className="bg-white p-6 shadow-zen">
                  <div className="text-3xl mb-3">🥢</div>
                  <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                    Étiquette japonaise
                  </h3>
                  <p className="text-sm text-sumi/70">
                    Apprenez les bonnes manières pour profiter pleinement de votre repas.
                  </p>
                </div>
                <div className="bg-white p-6 shadow-zen">
                  <div className="text-3xl mb-3">🍶</div>
                  <h3 className="font-noto-serif text-lg mb-2 text-sumi">
                    Accords saké
                  </h3>
                  <p className="text-sm text-sumi/70">
                    Notre sommelier vous guide dans le choix du saké idéal pour chaque plat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expressions de politesse */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-washi mb-4">
                Expressions essentielles<br />
                <span className="text-3xl text-kin font-noto-sans">基本表現</span>
              </h2>
              <div className="divider-zen bg-washi/30" />
              <p className="text-washi/80 mb-12">
                Quelques phrases utiles pour enrichir votre expérience
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="bg-washi/10 p-6 border-l-4 border-kin">
                  <div className="text-2xl font-noto-sans text-kin mb-2">
                    いただきます
                  </div>
                  <div className="text-lg mb-2">Itadakimasu</div>
                  <p className="text-sm text-washi/70">
                    Se dit avant de manger. Exprime la gratitude envers la nourriture et ceux qui l&apos;ont préparée.
                  </p>
                </div>

                <div className="bg-washi/10 p-6 border-l-4 border-kin">
                  <div className="text-2xl font-noto-sans text-kin mb-2">
                    ごちそうさまでした
                  </div>
                  <div className="text-lg mb-2">Gochisousama deshita</div>
                  <p className="text-sm text-washi/70">
                    Se dit après le repas. Remerciement pour le festin et le travail accompli.
                  </p>
                </div>

                <div className="bg-washi/10 p-6 border-l-4 border-kin">
                  <div className="text-2xl font-noto-sans text-kin mb-2">
                    おいしい
                  </div>
                  <div className="text-lg mb-2">Oishii</div>
                  <p className="text-sm text-washi/70">
                    &quot;C&apos;est délicieux !&quot; - Le plus beau compliment pour le chef.
                  </p>
                </div>

                <div className="bg-washi/10 p-6 border-l-4 border-kin">
                  <div className="text-2xl font-noto-sans text-kin mb-2">
                    おまかせします
                  </div>
                  <div className="text-lg mb-2">Omakase shimasu</div>
                  <p className="text-sm text-washi/70">
                    &quot;Je m&apos;en remets à vous&quot; - Pour laisser le chef choisir pour vous.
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
