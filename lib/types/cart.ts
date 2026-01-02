// Types pour le système de panier

export interface CartItem {
  id: string; // ID unique de l'item dans le panier
  nameFR: string;
  nameJP: string;
  nameKanji?: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface CartState {
  items: CartItem[];
  pickupTime?: string;
  specialInstructions?: string;
}

export interface FavoriteOrder {
  id: string;
  name: string; // Nom donné par l'utilisateur
  cart: CartState;
  createdAt: string; // ISO date
}

export interface HistoryOrder {
  id: string;
  cart: CartState;
  total: number;
  orderedAt: string; // ISO date
}

export interface CartContextType {
  cart: CartState;
  addItem: (item: Omit<CartItem, 'id' | 'quantity'>) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setPickupTime: (time: string) => void;
  setSpecialInstructions: (instructions: string) => void;
  getTotal: () => number;
  getItemCount: () => number;
  copyOrderToClipboard: () => Promise<boolean>;

  // Favoris
  saveFavorite: (name: string) => void;
  loadFavorite: (favoriteId: string) => void;
  deleteFavorite: (favoriteId: string) => void;
  getFavorites: () => FavoriteOrder[];

  // Historique
  addToHistory: () => void;
  getHistory: () => HistoryOrder[];
  reorderFromHistory: (historyId: string) => void;
}
