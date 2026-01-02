'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { CartState, CartItem, CartContextType, FavoriteOrder, HistoryOrder } from '@/lib/types/cart'
import { RESTAURANT_INFO } from '@/lib/constants/restaurant'

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'murasaki_cart'
const FAVORITES_STORAGE_KEY = 'murasaki_favorites'
const HISTORY_STORAGE_KEY = 'murasaki_history'
const MAX_HISTORY_ITEMS = 10

// Helper pour générer un ID unique
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>({
    items: [],
    pickupTime: '',
    specialInstructions: '',
  })

  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  // Charger le panier depuis localStorage au montage
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY)
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart))
      } catch (error) {
        console.error('Erreur lors du chargement du panier:', error)
      }
    }
  }, [])

  // Sauvegarder le panier dans localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  // Afficher un toast
  const displayToast = (message: string) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  // Ajouter un article
  const addItem = (item: Omit<CartItem, 'id' | 'quantity'>) => {
    setCart((prev) => {
      // Vérifier si l'article existe déjà
      const existingIndex = prev.items.findIndex(
        (i) => i.nameFR === item.nameFR && i.price === item.price
      )

      if (existingIndex >= 0) {
        // Incrémenter la quantité
        const newItems = [...prev.items]
        newItems[existingIndex].quantity += 1
        displayToast(`${item.nameFR} (x${newItems[existingIndex].quantity})`)
        return { ...prev, items: newItems }
      } else {
        // Ajouter nouvel article
        displayToast(`✅ ${item.nameFR} ajouté au panier`)
        return {
          ...prev,
          items: [...prev.items, { ...item, id: generateId(), quantity: 1 }],
        }
      }
    })
  }

  // Supprimer un article
  const removeItem = (itemId: string) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== itemId),
    }))
    displayToast('Article supprimé')
  }

  // Modifier la quantité
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }

    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
    }))
  }

  // Vider le panier
  const clearCart = () => {
    setCart({
      items: [],
      pickupTime: '',
      specialInstructions: '',
    })
    displayToast('Panier vidé')
  }

  // Définir l'heure de retrait
  const setPickupTime = (time: string) => {
    setCart((prev) => ({ ...prev, pickupTime: time }))
  }

  // Définir les instructions spéciales
  const setSpecialInstructions = (instructions: string) => {
    setCart((prev) => ({ ...prev, specialInstructions: instructions }))
  }

  // Calculer le total
  const getTotal = (): number => {
    return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  // Compter le nombre d'articles
  const getItemCount = (): number => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  // Copier la commande dans le presse-papier
  const copyOrderToClipboard = async (): Promise<boolean> => {
    if (cart.items.length === 0) {
      displayToast('⚠️ Votre panier est vide')
      return false
    }

    const separator = '━'.repeat(30)
    let text = `${separator}\n`
    text += `MA COMMANDE - MURASAKI\n`
    text += `${separator}\n\n`

    // Liste des articles
    cart.items.forEach((item) => {
      const total = (item.price * item.quantity).toFixed(2)
      text += `• ${item.quantity}x ${item.nameFR} - ${total}€\n`
    })

    text += `\n${separator}\n`
    text += `TOTAL : ${getTotal().toFixed(2)}€\n`
    text += `${separator}\n\n`

    // Heure de retrait
    if (cart.pickupTime) {
      text += `⏰ Heure de retrait souhaitée : ${cart.pickupTime}\n\n`
    }

    // Instructions spéciales
    if (cart.specialInstructions) {
      text += `📝 Instructions :\n${cart.specialInstructions}\n\n`
    }

    // Coordonnées du restaurant
    text += `📞 Pour commander :\n`
    text += `${RESTAURANT_INFO.contact.phone}\n`
    text += `${RESTAURANT_INFO.contact.address.street}\n`
    text += `${RESTAURANT_INFO.contact.address.zipCode} ${RESTAURANT_INFO.contact.address.city}\n`

    try {
      await navigator.clipboard.writeText(text)
      displayToast('📋 Commande copiée dans le presse-papier !')
      // Ajouter à l'historique
      addToHistory()
      return true
    } catch (error) {
      console.error('Erreur lors de la copie:', error)
      displayToast('❌ Erreur lors de la copie')
      return false
    }
  }

  // ===== GESTION DES FAVORIS =====

  // Sauvegarder le panier actuel comme favori
  const saveFavorite = (name: string) => {
    if (cart.items.length === 0) {
      displayToast('⚠️ Votre panier est vide')
      return
    }

    const favorite: FavoriteOrder = {
      id: generateId(),
      name,
      cart: { ...cart },
      createdAt: new Date().toISOString(),
    }

    const favorites = getFavorites()
    favorites.push(favorite)
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    displayToast(`💾 "${name}" sauvegardé dans vos favoris`)
  }

  // Charger un favori
  const loadFavorite = (favoriteId: string) => {
    const favorites = getFavorites()
    const favorite = favorites.find((f) => f.id === favoriteId)

    if (favorite) {
      setCart(favorite.cart)
      displayToast(`✅ "${favorite.name}" chargé`)
    }
  }

  // Supprimer un favori
  const deleteFavorite = (favoriteId: string) => {
    const favorites = getFavorites()
    const filtered = favorites.filter((f) => f.id !== favoriteId)
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(filtered))
    displayToast('🗑️ Favori supprimé')
  }

  // Obtenir tous les favoris
  const getFavorites = (): FavoriteOrder[] => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Erreur lors de la récupération des favoris:', error)
      return []
    }
  }

  // ===== GESTION DE L'HISTORIQUE =====

  // Ajouter la commande actuelle à l'historique
  const addToHistory = () => {
    if (cart.items.length === 0) return

    const historyItem: HistoryOrder = {
      id: generateId(),
      cart: { ...cart },
      total: getTotal(),
      orderedAt: new Date().toISOString(),
    }

    const history = getHistory()
    history.unshift(historyItem) // Ajouter au début

    // Garder seulement les X dernières commandes
    const trimmed = history.slice(0, MAX_HISTORY_ITEMS)
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(trimmed))
  }

  // Obtenir l'historique
  const getHistory = (): HistoryOrder[] => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'historique:', error)
      return []
    }
  }

  // Re-commander depuis l'historique
  const reorderFromHistory = (historyId: string) => {
    const history = getHistory()
    const order = history.find((h) => h.id === historyId)

    if (order) {
      setCart(order.cart)
      displayToast('✅ Commande rechargée')
    }
  }

  const value: CartContextType = {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    setPickupTime,
    setSpecialInstructions,
    getTotal,
    getItemCount,
    copyOrderToClipboard,
    // Favoris
    saveFavorite,
    loadFavorite,
    deleteFavorite,
    getFavorites,
    // Historique
    addToHistory,
    getHistory,
    reorderFromHistory,
  }

  return (
    <CartContext.Provider value={value}>
      {children}

      {/* Toast notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
          <div className="bg-sumi text-washi px-6 py-3 rounded-lg shadow-zen flex items-center gap-3">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  )
}

// Hook personnalisé
export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart doit être utilisé dans un CartProvider')
  }
  return context
}
