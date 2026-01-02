'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'

export default function FloatingCart() {
  const { cart, getTotal, getItemCount } = useCart()
  const [isExpanded, setIsExpanded] = useState(false)

  // Ne rien afficher si le panier est vide
  if (cart.items.length === 0) {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isExpanded ? (
        // Version étendue
        <div className="bg-white shadow-zen-hover rounded-lg overflow-hidden w-80 animate-slide-up">
          {/* Header */}
          <div className="bg-sumi text-washi p-4 flex justify-between items-center">
            <h3 className="font-noto-serif text-lg">Mon Panier</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-washi/70 hover:text-washi transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Liste des articles */}
          <div className="max-h-64 overflow-y-auto p-4 space-y-2">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-sumi/80">
                  {item.quantity}x {item.nameFR}
                </span>
                <span className="text-kin font-medium">
                  {(item.price * item.quantity).toFixed(2)}€
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-ishi/20 p-4 bg-washi">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sumi font-medium">Total</span>
              <span className="text-xl text-kin font-medium">
                {getTotal().toFixed(2)}€
              </span>
            </div>

            {/* Bouton voir panier */}
            <Link
              href="/panier"
              className="block w-full bg-kin text-sumi py-2 px-4 text-center hover:bg-kin/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider"
            >
              Voir le panier
            </Link>
          </div>
        </div>
      ) : (
        // Version réduite
        <button
          onClick={() => setIsExpanded(true)}
          className="bg-sumi text-washi shadow-zen-hover rounded-full px-6 py-4 flex items-center gap-3 hover:bg-sumi/90 transition-all duration-300 group"
        >
          <svg
            className="w-6 h-6 transition-transform group-hover:scale-110"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>

          <div className="text-left">
            <div className="text-xs text-washi/70">
              {getItemCount()} article{getItemCount() > 1 ? 's' : ''}
            </div>
            <div className="text-lg font-medium text-kin">
              {getTotal().toFixed(2)}€
            </div>
          </div>

          {/* Badge nombre */}
          <div className="absolute -top-2 -right-2 bg-shinku text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
            {getItemCount()}
          </div>
        </button>
      )}
    </div>
  )
}
