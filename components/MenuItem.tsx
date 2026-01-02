'use client'

import { useState } from 'react'
import Image from 'next/image'
import { getAllergenById } from '@/lib/constants/allergens'
import { useCart } from '@/lib/context/CartContext'

export interface MenuItemProps {
  nameFR: string
  nameJP: string
  nameKanji?: string
  description: string
  price: number
  image?: string
  allergenIds: string[] // IDs des allergènes
  origin?: string // Origine de la viande/poisson
  isFrozen?: boolean
  isHomemade?: boolean
  isVegetarian?: boolean
  isVegan?: boolean
  spicyLevel?: 0 | 1 | 2 | 3 // 0=none, 1=mild, 2=medium, 3=hot
}

export default function MenuItem({
  nameFR,
  nameJP,
  nameKanji,
  description,
  price,
  image,
  allergenIds,
  origin,
  isFrozen = false,
  isHomemade = false,
  isVegetarian = false,
  isVegan = false,
  spicyLevel = 0,
}: MenuItemProps) {
  const [imageError, setImageError] = useState(false)
  const { addItem } = useCart()

  const allergens = allergenIds
    .map((id) => getAllergenById(id))
    .filter((allergen) => allergen !== undefined)

  const handleAddToCart = () => {
    addItem({
      nameFR,
      nameJP,
      nameKanji,
      price,
      image,
    })
  }

  return (
    <div className="menu-card group">
      {/* Image avec effet hover */}
      {image && !imageError && (
        <div className="relative overflow-hidden h-64 bg-ishi/10">
          <img
            src={image}
            alt={nameFR}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
          {/* Overlay avec prix */}
          <div className="overlay-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
              <div>
                {isHomemade && (
                  <span className="inline-block px-2 py-1 bg-white/90 text-sumi text-xs mb-2">
                    🏠 Fait maison
                  </span>
                )}
              </div>
              <span className="price-tag text-white">
                {price.toFixed(2)}€
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Contenu */}
      <div className="p-6 bg-white">
        {/* Nom avec version japonaise */}
        <div className="mb-3">
          <h3 className="text-xl font-noto-serif text-sumi mb-1">
            {nameFR}
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-sm text-ishi italic font-light">
              {nameJP}
            </span>
            {nameKanji && (
              <span className="text-base text-sumi/70 font-noto-sans">
                {nameKanji}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sumi/80 text-sm mb-4 leading-relaxed font-light">
          {description}
        </p>

        {/* Prix (si image non affichée) */}
        {(!image || imageError) && (
          <div className="mb-4">
            <span className="text-2xl font-light text-kin">
              {price.toFixed(2)}€
            </span>
          </div>
        )}

        {/* Badges : statut, régime alimentaire, épicé */}
        <div className="flex flex-wrap gap-2 mb-3">
          {isHomemade && (
            <span className="px-2 py-1 bg-green-50 border border-green-200 text-green-800 text-xs rounded">
              🏠 Fait maison
            </span>
          )}
          {isFrozen && (
            <span className="px-2 py-1 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded">
              ❄ Produit décongelé
            </span>
          )}
          {isVegan && (
            <span className="px-2 py-1 bg-green-50 border border-green-200 text-green-800 text-xs rounded">
              🌱 Végan
            </span>
          )}
          {isVegetarian && !isVegan && (
            <span className="px-2 py-1 bg-green-50 border border-green-200 text-green-800 text-xs rounded">
              🥬 Végétarien
            </span>
          )}
          {spicyLevel > 0 && (
            <span className="px-2 py-1 bg-red-50 border border-red-200 text-red-800 text-xs rounded">
              {'🌶️'.repeat(spicyLevel)} Épicé
            </span>
          )}
        </div>

        {/* Allergènes */}
        {allergens.length > 0 && (
          <div className="mb-3 pb-3 border-b border-ishi/20">
            <p className="text-xs text-sumi/60 mb-2 uppercase tracking-wide">
              Allergènes :
            </p>
            <div className="flex flex-wrap gap-2">
              {allergens.map((allergen) => (
                <div
                  key={allergen.id}
                  className="tooltip-trigger relative"
                >
                  <span className="allergen-badge cursor-help">
                    {allergen.icon} {allergen.nameFR}
                  </span>
                  {/* Tooltip au survol */}
                  <div className="tooltip bottom-full left-1/2 -translate-x-1/2 mb-2 w-48">
                    <div className="font-semibold">{allergen.nameFR}</div>
                    <div className="text-washi/80 mt-1">
                      {allergen.description}
                    </div>
                    {/* Flèche */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-sumi" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Origine (obligatoire pour viandes et poissons) */}
        {origin && (
          <p className="text-xs text-sumi/50 mt-2">
            <span className="font-medium">Origine :</span> {origin}
          </p>
        )}

        {/* Bouton Ajouter au panier */}
        <button
          onClick={handleAddToCart}
          className="mt-4 w-full bg-kin text-sumi py-3 px-4 hover:bg-kin/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider flex items-center justify-center gap-2 group"
        >
          <svg
            className="w-5 h-5 transition-transform group-hover:scale-110"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Ajouter au panier
        </button>
      </div>
    </div>
  )
}
