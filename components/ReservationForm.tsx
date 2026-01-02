'use client'

import { useState, FormEvent } from 'react'
import { createReservation, validateReservationDate, Reservation } from '@/lib/directus'

export default function ReservationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const [formData, setFormData] = useState<Omit<Reservation, 'id' | 'status' | 'createdAt'>>({
    date: '',
    time: '',
    guests: 2,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    tableType: 'classique',
    isOmakase: false,
    specialOccasion: '',
    allergies: '',
    sakePreference: '',
    comments: '',
    gdprConsent: false,
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    // Validation de la date
    const dateValidation = validateReservationDate(
      formData.date,
      formData.time,
      formData.isOmakase
    )

    if (!dateValidation.valid) {
      setSubmitStatus({
        type: 'error',
        message: dateValidation.message || 'Date invalide',
      })
      setIsSubmitting(false)
      return
    }

    // Validation du consentement RGPD
    if (!formData.gdprConsent) {
      setSubmitStatus({
        type: 'error',
        message: 'Vous devez accepter la politique de confidentialité pour continuer.',
      })
      setIsSubmitting(false)
      return
    }

    // Envoyer la réservation
    const result = await createReservation(formData as Reservation)

    if (result.success) {
      setSubmitStatus({
        type: 'success',
        message: result.message,
      })
      // Réinitialiser le formulaire
      setFormData({
        date: '',
        time: '',
        guests: 2,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        tableType: 'classique',
        isOmakase: false,
        specialOccasion: '',
        allergies: '',
        sakePreference: '',
        comments: '',
        gdprConsent: false,
      })
    } else {
      setSubmitStatus({
        type: 'error',
        message: result.message,
      })
    }

    setIsSubmitting(false)
  }

  // Calculer la date minimale (aujourd'hui + délai)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Message de statut */}
      {submitStatus.type && (
        <div
          className={`p-4 border-l-4 ${
            submitStatus.type === 'success'
              ? 'bg-green-50 border-green-500 text-green-800'
              : 'bg-red-50 border-red-500 text-red-800'
          }`}
        >
          {submitStatus.message}
        </div>
      )}

      {/* Section Date et Heure */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-sumi mb-2">
            Date <span className="text-shinku">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            min={getMinDate()}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          />
        </div>

        <div>
          <label htmlFor="time" className="block text-sm font-medium text-sumi mb-2">
            Heure <span className="text-shinku">*</span>
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          >
            <option value="">Choisir</option>
            <optgroup label="Déjeuner">
              <option value="12:00">12:00</option>
              <option value="12:30">12:30</option>
              <option value="13:00">13:00</option>
              <option value="13:30">13:30</option>
            </optgroup>
            <optgroup label="Dîner">
              <option value="19:00">19:00</option>
              <option value="19:30">19:30</option>
              <option value="20:00">20:00</option>
              <option value="20:30">20:30</option>
              <option value="21:00">21:00</option>
              <option value="21:30">21:30</option>
            </optgroup>
          </select>
        </div>

        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-sumi mb-2">
            Nombre de personnes <span className="text-shinku">*</span>
          </label>
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'personne' : 'personnes'}
              </option>
            ))}
          </select>
          <p className="text-xs text-sumi/60 mt-1">
            Pour plus de 8 personnes, contactez-nous par téléphone.
          </p>
        </div>
      </div>

      {/* Informations personnelles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-sumi mb-2">
            Prénom <span className="text-shinku">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          />
        </div>

        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-sumi mb-2">
            Nom <span className="text-shinku">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-sumi mb-2">
            Email <span className="text-shinku">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-sumi mb-2">
            Téléphone <span className="text-shinku">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            placeholder="+33 6 12 34 56 78"
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          />
        </div>
      </div>

      {/* Options de table */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="tableType" className="block text-sm font-medium text-sumi mb-2">
            Type de table
          </label>
          <select
            id="tableType"
            name="tableType"
            value={formData.tableType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          >
            <option value="classique">Table classique</option>
            <option value="comptoir">Comptoir sushi</option>
            <option value="tatami">Tatami (si disponible)</option>
          </select>
        </div>

        <div>
          <label htmlFor="specialOccasion" className="block text-sm font-medium text-sumi mb-2">
            Occasion spéciale (optionnel)
          </label>
          <select
            id="specialOccasion"
            name="specialOccasion"
            value={formData.specialOccasion}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
          >
            <option value="">Aucune</option>
            <option value="anniversaire">Anniversaire</option>
            <option value="demande_mariage">Demande en mariage</option>
            <option value="affaires">Repas d&apos;affaires</option>
            <option value="autre">Autre</option>
          </select>
        </div>
      </div>

      {/* Menu Omakase */}
      <div className="bg-kin/5 p-6 border-l-4 border-kin">
        <div className="flex items-start">
          <input
            type="checkbox"
            id="isOmakase"
            name="isOmakase"
            checked={formData.isOmakase}
            onChange={handleInputChange}
            className="mt-1 mr-3"
          />
          <div>
            <label htmlFor="isOmakase" className="text-sm font-medium text-sumi cursor-pointer">
              Je souhaite réserver un <strong>menu Omakase</strong>{' '}
              <span className="font-noto-sans text-kin">(おまかせ)</span>
            </label>
            <p className="text-xs text-sumi/70 mt-1">
              Menu dégustation composé par le chef. Réservation obligatoire 48h à l&apos;avance.
              Merci de préciser vos allergies et restrictions dans le champ ci-dessous.
            </p>
          </div>
        </div>
      </div>

      {/* Allergies et préférences */}
      <div>
        <label htmlFor="allergies" className="block text-sm font-medium text-sumi mb-2">
          Allergies / Restrictions alimentaires{' '}
          {formData.isOmakase && <span className="text-shinku">*</span>}
        </label>
        <textarea
          id="allergies"
          name="allergies"
          value={formData.allergies}
          onChange={handleInputChange}
          required={formData.isOmakase}
          rows={3}
          placeholder="Ex: allergie aux fruits de mer, végétarien, ne mange pas cru..."
          className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
        />
      </div>

      <div>
        <label htmlFor="sakePreference" className="block text-sm font-medium text-sumi mb-2">
          Préférences saké (optionnel)
        </label>
        <select
          id="sakePreference"
          name="sakePreference"
          value={formData.sakePreference}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
        >
          <option value="">Aucune préférence</option>
          <option value="accord">Accord mets-saké souhaité</option>
          <option value="sec">Préférence pour saké sec</option>
          <option value="doux">Préférence pour saké doux</option>
          <option value="fruité">Préférence pour saké fruité</option>
        </select>
      </div>

      <div>
        <label htmlFor="comments" className="block text-sm font-medium text-sumi mb-2">
          Commentaires / Demandes particulières
        </label>
        <textarea
          id="comments"
          name="comments"
          value={formData.comments}
          onChange={handleInputChange}
          rows={3}
          placeholder="Toute information utile pour préparer votre venue..."
          className="w-full px-4 py-3 border border-ishi/30 focus:border-kin focus:outline-none text-sumi"
        />
      </div>

      {/* Consentement RGPD */}
      <div className="bg-gray-50 p-4 border border-ishi/20">
        <div className="flex items-start">
          <input
            type="checkbox"
            id="gdprConsent"
            name="gdprConsent"
            checked={formData.gdprConsent}
            onChange={handleInputChange}
            required
            className="mt-1 mr-3"
          />
          <label htmlFor="gdprConsent" className="text-sm text-sumi cursor-pointer">
            J&apos;accepte que Murasaki collecte mes données pour traiter ma demande de réservation
            conformément à la{' '}
            <a href="/politique-confidentialite" className="text-kin hover:underline">
              Politique de confidentialité
            </a>
            . <span className="text-shinku">*</span>
          </label>
        </div>
      </div>

      {/* Bouton de soumission */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4">
        <p className="text-xs text-sumi/60">
          <span className="text-shinku">*</span> Champs obligatoires
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`btn-accent ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande de réservation'}
        </button>
      </div>
    </form>
  )
}
