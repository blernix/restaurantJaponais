// Configuration Directus pour le système de réservation
// À configurer avec votre URL et credentials Directus

export const DIRECTUS_CONFIG = {
  url: process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://localhost:8055',
  // Pour un export statique, on utilisera l'API directement côté client
  // ou via des webhooks n8n pour traiter les réservations
}

export interface Reservation {
  id?: string
  date: string
  time: string
  guests: number
  firstName: string
  lastName: string
  email: string
  phone: string
  tableType: 'classique' | 'comptoir' | 'tatami'
  isOmakase: boolean
  specialOccasion?: string
  allergies?: string
  sakePreference?: string
  comments?: string
  status?: 'pending' | 'confirmed' | 'cancelled'
  createdAt?: string
  gdprConsent: boolean
}

/**
 * Envoie une demande de réservation
 * Note : Pour un site statique, cette fonction appellera soit :
 * 1. Directement l'API Directus (avec CORS configuré)
 * 2. Un webhook n8n qui fera le traitement et l'insertion dans Directus
 */
export async function createReservation(reservation: Reservation): Promise<{ success: boolean; message: string; id?: string }> {
  try {
    // Option 1 : Appel direct à Directus (si CORS configuré)
    /*
    const response = await fetch(`${DIRECTUS_CONFIG.url}/items/reservations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reservation),
    })

    if (!response.ok) {
      throw new Error('Erreur lors de la création de la réservation')
    }

    const data = await response.json()
    return {
      success: true,
      message: 'Réservation créée avec succès',
      id: data.data.id
    }
    */

    // Option 2 : Appel à webhook n8n (recommandé pour static export)
    const n8nWebhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || ''

    if (!n8nWebhookUrl) {
      throw new Error('N8N webhook URL not configured')
    }

    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reservation),
    })

    if (!response.ok) {
      throw new Error('Erreur lors de l\'envoi de la demande de réservation')
    }

    const data = await response.json()

    return {
      success: true,
      message: 'Votre demande de réservation a été envoyée. Nous vous confirmerons par email sous 24h.',
      id: data.id || undefined
    }

  } catch (error) {
    console.error('Error creating reservation:', error)
    return {
      success: false,
      message: 'Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone.'
    }
  }
}

/**
 * Valide une date de réservation
 * Vérifie que la date est dans le futur et respecte les délais minimum
 */
export function validateReservationDate(
  date: string,
  time: string,
  isOmakase: boolean
): { valid: boolean; message?: string } {
  const now = new Date()
  const reservationDate = new Date(`${date}T${time}`)

  // Vérifier que la date est dans le futur
  if (reservationDate <= now) {
    return {
      valid: false,
      message: 'La date de réservation doit être dans le futur.'
    }
  }

  // Calculer les heures jusqu'à la réservation
  const hoursUntilReservation = (reservationDate.getTime() - now.getTime()) / (1000 * 60 * 60)

  // Vérifier le délai minimum
  const minimumHours = isOmakase ? 48 : 24

  if (hoursUntilReservation < minimumHours) {
    return {
      valid: false,
      message: `Les réservations${isOmakase ? ' Omakase' : ''} nécessitent un préavis de ${minimumHours}h minimum.`
    }
  }

  // Vérifier que ce n'est pas un dimanche ou lundi (fermé)
  const dayOfWeek = reservationDate.getDay()
  if (dayOfWeek === 0 || dayOfWeek === 1) {
    return {
      valid: false,
      message: 'Le restaurant est fermé les dimanches et lundis.'
    }
  }

  return { valid: true }
}

/**
 * Vérifie les disponibilités pour une date donnée
 * Note : Pour un site statique, ceci nécessiterait un appel à une API
 */
export async function checkAvailability(
  date: string,
  time: string,
  guests: number
): Promise<{ available: boolean; message?: string }> {
  // TODO: Implémenter la vérification des disponibilités via Directus
  // Pour l'instant, on retourne toujours disponible
  // En production, cela devrait vérifier le nombre de réservations existantes

  return {
    available: true
  }
}
