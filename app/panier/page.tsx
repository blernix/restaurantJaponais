'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useCart } from '@/lib/context/CartContext'
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant'
import { FavoriteOrder, HistoryOrder } from '@/lib/types/cart'

export default function PanierPage() {
  const {
    cart,
    removeItem,
    updateQuantity,
    clearCart,
    setPickupTime,
    setSpecialInstructions,
    getTotal,
    copyOrderToClipboard,
    // Favoris
    saveFavorite,
    loadFavorite,
    deleteFavorite,
    getFavorites,
    // Historique
    getHistory,
    reorderFromHistory,
  } = useCart()

  const [copied, setCopied] = useState(false)
  const [showSaveFavorite, setShowSaveFavorite] = useState(false)
  const [favoriteName, setFavoriteName] = useState('')
  const [favorites, setFavorites] = useState<FavoriteOrder[]>([])
  const [history, setHistory] = useState<HistoryOrder[]>([])

  // Charger favoris et historique côté client uniquement
  useEffect(() => {
    setFavorites(getFavorites())
    setHistory(getHistory())
  }, [cart, getFavorites, getHistory])

  const handleCopyOrder = async () => {
    const success = await copyOrderToClipboard()
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
      setHistory(getHistory()) // Rafraîchir l'historique après ajout
    }
  }

  const handleSaveFavorite = () => {
    if (favoriteName.trim()) {
      saveFavorite(favoriteName.trim())
      setFavoriteName('')
      setShowSaveFavorite(false)
      setFavorites(getFavorites())
    }
  }

  const handleDeleteFavorite = (id: string) => {
    deleteFavorite(id)
    setFavorites(getFavorites())
  }

  const handleLoadFavorite = (id: string) => {
    loadFavorite(id)
    setHistory(getHistory())
  }

  const handleReorder = (id: string) => {
    reorderFromHistory(id)
    setFavorites(getFavorites())
  }

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate)
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <>
      <Header />

      <main className="pt-24 min-h-screen bg-washi">
        {/* Hero Section */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen text-center">
            <h1 className="mb-4">
              Mon Panier<br />
              <span className="text-5xl text-kin font-noto-sans">買い物かご</span>
            </h1>
            <div className="divider-zen bg-washi/30" />
            <p className="text-xl text-washi/80 max-w-3xl mx-auto leading-relaxed">
              Préparez votre commande avant d'appeler le restaurant
            </p>
          </div>
        </section>

        {/* Contenu du panier */}
        <section className="section-spacing bg-washi">
          <div className="container-zen max-w-4xl">
            {cart.items.length === 0 ? (
              // Panier vide
              <div className="text-center py-16">
                <div className="text-6xl mb-6">🛒</div>
                <h2 className="text-2xl font-noto-serif text-sumi mb-4">
                  Votre panier est vide
                </h2>
                <p className="text-sumi/70 mb-8">
                  Ajoutez des plats depuis notre carte pour préparer votre commande
                </p>
                <Link href={ROUTES.menu} className="btn-primary">
                  Découvrir la carte
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Liste des articles */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-noto-serif text-sumi">
                      Articles ({cart.items.length})
                    </h2>
                    <button
                      onClick={clearCart}
                      className="text-sm text-shinku hover:underline"
                    >
                      Vider le panier
                    </button>
                  </div>

                  {cart.items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-4 shadow-zen flex gap-4"
                    >
                      {/* Image */}
                      {item.image && (
                        <div className="w-24 h-24 flex-shrink-0 overflow-hidden bg-ishi/10">
                          <img
                            src={item.image}
                            alt={item.nameFR}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Infos */}
                      <div className="flex-1">
                        <h3 className="font-noto-serif text-lg text-sumi mb-1">
                          {item.nameFR}
                        </h3>
                        <p className="text-sm text-ishi italic">
                          {item.nameJP}
                          {item.nameKanji && (
                            <span className="ml-2 text-sumi/70">
                              {item.nameKanji}
                            </span>
                          )}
                        </p>
                        <p className="text-kin font-medium mt-2">
                          {item.price.toFixed(2)}€
                        </p>
                      </div>

                      {/* Quantité + Supprimer */}
                      <div className="flex flex-col justify-between items-end">
                        {/* Contrôle quantité */}
                        <div className="flex items-center gap-2 border border-ishi/30">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-3 py-1 hover:bg-ishi/10 transition-colors"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="px-3 py-1 hover:bg-ishi/10 transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Total ligne */}
                        <p className="text-lg font-medium text-sumi">
                          {(item.price * item.quantity).toFixed(2)}€
                        </p>

                        {/* Bouton supprimer */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-xs text-shinku hover:underline"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Résumé + Actions */}
                <div className="lg:col-span-1">
                  <div className="bg-white p-6 shadow-zen sticky top-24">
                    <h2 className="text-xl font-noto-serif text-sumi mb-6">
                      Résumé
                    </h2>

                    {/* Heure de retrait */}
                    <div className="mb-4">
                      <label className="block text-sm text-sumi/70 mb-2">
                        ⏰ Heure de retrait souhaitée
                      </label>
                      <input
                        type="time"
                        value={cart.pickupTime || ''}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full px-4 py-2 border border-ishi/30 focus:border-kin focus:outline-none"
                      />
                    </div>

                    {/* Instructions spéciales */}
                    <div className="mb-6">
                      <label className="block text-sm text-sumi/70 mb-2">
                        📝 Instructions spéciales (optionnel)
                      </label>
                      <textarea
                        value={cart.specialInstructions || ''}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder="Ex: Sans wasabi, sauce à part..."
                        rows={3}
                        className="w-full px-4 py-2 border border-ishi/30 focus:border-kin focus:outline-none resize-none"
                      />
                    </div>

                    {/* Total */}
                    <div className="border-t border-ishi/30 pt-4 mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sumi/70">Sous-total</span>
                        <span className="text-sumi">
                          {getTotal().toFixed(2)}€
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xl font-medium">
                        <span className="text-sumi">Total</span>
                        <span className="text-kin">
                          {getTotal().toFixed(2)}€
                        </span>
                      </div>
                    </div>

                    {/* Bouton Copier */}
                    <button
                      onClick={handleCopyOrder}
                      className="w-full bg-kin text-sumi py-3 px-4 hover:bg-kin/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider flex items-center justify-center gap-2 mb-3"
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
                        <path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      {copied ? '✓ Copié !' : 'Copier ma commande'}
                    </button>

                    {/* Bouton Appeler */}
                    <a
                      href={`tel:${RESTAURANT_INFO.contact.phone}`}
                      className="w-full bg-shinku text-white py-3 px-4 hover:bg-shinku/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider flex items-center justify-center gap-2 mb-3"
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
                        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Appeler maintenant
                    </a>

                    {/* Bouton Sauvegarder favori */}
                    {!showSaveFavorite ? (
                      <button
                        onClick={() => setShowSaveFavorite(true)}
                        className="w-full border-2 border-kin text-kin py-2 px-4 hover:bg-kin/10 transition-all duration-300 font-medium text-sm uppercase tracking-wider flex items-center justify-center gap-2"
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
                          <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        Sauvegarder comme favori
                      </button>
                    ) : (
                      <div className="border-2 border-kin p-3">
                        <input
                          type="text"
                          value={favoriteName}
                          onChange={(e) => setFavoriteName(e.target.value)}
                          placeholder="Ex: Ma commande du vendredi"
                          className="w-full px-3 py-2 border border-ishi/30 focus:border-kin focus:outline-none mb-2 text-sm"
                          onKeyPress={(e) => e.key === 'Enter' && handleSaveFavorite()}
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveFavorite}
                            className="flex-1 bg-kin text-sumi py-2 text-sm font-medium"
                          >
                            Sauvegarder
                          </button>
                          <button
                            onClick={() => {
                              setShowSaveFavorite(false)
                              setFavoriteName('')
                            }}
                            className="flex-1 border border-ishi/30 text-sumi py-2 text-sm"
                          >
                            Annuler
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Info */}
                    <div className="mt-6 p-4 bg-kin/10 border-l-4 border-kin">
                      <p className="text-xs text-sumi/70 leading-relaxed">
                        📞 <strong>Comment ça marche ?</strong><br />
                        1. Cliquez sur "Copier ma commande"<br />
                        2. Appelez le restaurant<br />
                        3. Lisez ou dictez votre liste<br />
                        4. Confirmez l'heure de retrait
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section CTA */}
        {cart.items.length > 0 && (
          <section className="section-spacing bg-sumi text-washi">
            <div className="container-zen text-center">
              <h2 className="text-2xl font-noto-serif mb-4">
                Besoin d'autre chose ?
              </h2>
              <p className="text-washi/80 mb-8">
                Continuez à explorer notre carte
              </p>
              <Link href={ROUTES.menu} className="btn-accent">
                Retour à la carte
              </Link>
            </div>
          </section>
        )}

        {/* Section Favoris */}
        {favorites.length > 0 && (
          <section className="section-spacing bg-white">
            <div className="container-zen max-w-4xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-noto-serif text-sumi mb-2">
                  Mes Commandes Favorites
                  <span className="block text-xl text-kin font-noto-sans mt-1">
                    💾 お気に入り
                  </span>
                </h2>
                <div className="divider-zen" />
                <p className="text-sumi/70 mt-4">
                  Rechargez rapidement vos commandes préférées
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favorites.map((favorite) => (
                  <div
                    key={favorite.id}
                    className="bg-washi p-6 shadow-zen border-l-4 border-kin"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-noto-serif text-lg text-sumi">
                        {favorite.name}
                      </h3>
                      <button
                        onClick={() => handleDeleteFavorite(favorite.id)}
                        className="text-shinku hover:underline text-sm"
                      >
                        Supprimer
                      </button>
                    </div>

                    <div className="text-sm text-sumi/70 mb-3">
                      <p>{favorite.cart.items.length} article{favorite.cart.items.length > 1 ? 's' : ''}</p>
                      <p className="text-xs text-sumi/50">
                        Créé le {formatDate(favorite.createdAt)}
                      </p>
                    </div>

                    <button
                      onClick={() => handleLoadFavorite(favorite.id)}
                      className="w-full bg-kin text-sumi py-2 px-4 hover:bg-kin/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider"
                    >
                      Charger cette commande
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section Historique */}
        {history.length > 0 && (
          <section className="section-spacing bg-washi">
            <div className="container-zen max-w-4xl">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-noto-serif text-sumi mb-2">
                  Historique des Commandes
                  <span className="block text-xl text-kin font-noto-sans mt-1">
                    📊 履歴
                  </span>
                </h2>
                <div className="divider-zen" />
                <p className="text-sumi/70 mt-4">
                  Vos 10 dernières commandes copiées
                </p>
              </div>

              <div className="space-y-3">
                {history.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white p-4 shadow-zen flex justify-between items-center"
                  >
                    <div>
                      <p className="text-sumi font-medium">
                        {order.cart.items.length} article{order.cart.items.length > 1 ? 's' : ''} - {order.total.toFixed(2)}€
                      </p>
                      <p className="text-sm text-sumi/60">
                        Commandé le {formatDate(order.orderedAt)}
                      </p>
                    </div>

                    <button
                      onClick={() => handleReorder(order.id)}
                      className="bg-kin text-sumi py-2 px-4 hover:bg-kin/90 transition-all duration-300 font-medium text-sm uppercase tracking-wider"
                    >
                      Re-commander
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Message d'avertissement localStorage */}
        <section className="section-spacing bg-kin/5">
          <div className="container-zen max-w-3xl">
            <div className="bg-white p-6 border-l-4 border-kin shadow-zen">
              <h3 className="font-noto-serif text-lg text-sumi mb-3 flex items-center gap-2">
                <span>💡</span>
                <span>À propos de vos données</span>
              </h3>
              <p className="text-sumi/80 text-sm leading-relaxed mb-3">
                Vos favoris, historique et panier sont <strong>sauvegardés localement</strong> sur votre appareil (localStorage du navigateur).
              </p>
              <p className="text-sumi/70 text-xs leading-relaxed">
                ⚠️ <strong>Important :</strong> Ne videz pas le cache de votre navigateur si vous souhaitez conserver ces données.
                Les données ne sont pas synchronisées entre différents appareils ou navigateurs.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
