// Informations du restaurant Murasaki (紫)
export const RESTAURANT_INFO = {
  name: {
    fr: "Murasaki",
    jp: "Murasaki",
    kanji: "紫"
  },
  type: "Kaiseki", // 懐石 - Haute gastronomie japonaise
  baseline: {
    fr: "L'art de la gastronomie japonaise au cœur de Paris",
    jp: "パリの中心で日本料理の芸術"
  },
  contact: {
    phone: "+33 1 42 00 00 00",
    email: "contact@murasaki-paris.fr",
    address: {
      street: "15 Rue de la Paix",
      city: "Paris",
      zipCode: "75002",
      country: "France"
    }
  },
  hours: {
    lunch: {
      days: "Mardi - Samedi",
      hours: "12h00 - 14h00"
    },
    dinner: {
      days: "Mardi - Samedi",
      hours: "19h00 - 22h30"
    },
    closed: "Dimanche et Lundi"
  },
  legal: {
    siret: "123 456 789 00012",
    tva: "FR 12 123456789",
    licenseNumber: "IV",
    licenseName: "Licence IV - Vente de boissons alcoolisées"
  },
  social: {
    instagram: "https://instagram.com/murasaki_paris",
    facebook: "https://facebook.com/murasakiparis",
    tripadvisor: "#"
  },
  reservations: {
    required: true,
    advanceNotice: {
      omakase: 48, // heures
      regular: 24
    },
    maxPartySize: 8,
    cancellationPolicy: {
      free: 24, // heures avant
      deposit: 30 // euros par personne pour Omakase
    }
  },
  chef: {
    name: "Takeshi Yamamoto",
    title: "Chef Exécutif",
    experience: "15 ans à Tokyo (Sukiyabashi Jiro, Sushi Saito)",
    photo: "/images/chef/takeshi-yamamoto.jpg"
  }
};

// URLs et routes
export const ROUTES = {
  home: "/",
  menu: "/carte",
  about: "/a-propos",
  reservation: "/reservation",
  glossary: "/glossaire",
  sakeGuide: "/guide-sake",
  contact: "/contact",
  legal: "/mentions-legales",
  privacy: "/politique-confidentialite",
  cgv: "/conditions-generales"
};

// Configuration SEO
export const SEO_CONFIG = {
  title: "Murasaki 紫 - Restaurant Kaiseki Japonais à Paris",
  description: "Découvrez Murasaki, restaurant de haute gastronomie japonaise Kaiseki à Paris. Menu dégustation omakase, saké premium. Réservation en ligne.",
  keywords: [
    "restaurant japonais Paris",
    "kaiseki Paris",
    "omakase Paris",
    "haute gastronomie japonaise",
    "restaurant japonais authentique",
    "menu dégustation japonais",
    "saké premium Paris"
  ],
  ogImage: "/images/og-image.jpg",
  url: "https://murasaki-paris.fr"
};
