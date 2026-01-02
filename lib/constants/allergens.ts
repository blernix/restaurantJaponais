// Liste des 14 allergènes majeurs (réglementation UE)
// Adaptée pour un restaurant japonais

export interface Allergen {
  id: string;
  nameFR: string;
  nameJP: string;
  icon: string;
  description: string;
  commonInJapaneseCuisine: boolean;
}

export const ALLERGENS: Allergen[] = [
  {
    id: "gluten",
    nameFR: "Gluten",
    nameJP: "グルテン",
    icon: "🌾",
    description: "Blé, seigle, orge, avoine. Présent dans les nouilles, sauce soja, tempura.",
    commonInJapaneseCuisine: true
  },
  {
    id: "crustaceans",
    nameFR: "Crustacés",
    nameJP: "甲殻類",
    icon: "🦐",
    description: "Crevettes, crabes, langoustines, homard.",
    commonInJapaneseCuisine: true
  },
  {
    id: "eggs",
    nameFR: "Œufs",
    nameJP: "卵",
    icon: "🥚",
    description: "Œufs de poule et dérivés. Présent dans certaines sauces et accompagnements.",
    commonInJapaneseCuisine: true
  },
  {
    id: "fish",
    nameFR: "Poisson",
    nameJP: "魚",
    icon: "🐟",
    description: "Tous les poissons. Base de la cuisine japonaise (sushi, sashimi, dashi).",
    commonInJapaneseCuisine: true
  },
  {
    id: "peanuts",
    nameFR: "Arachides",
    nameJP: "ピーナッツ",
    icon: "🥜",
    description: "Cacahuètes et dérivés.",
    commonInJapaneseCuisine: false
  },
  {
    id: "soy",
    nameFR: "Soja",
    nameJP: "大豆",
    icon: "🫘",
    description: "Sauce soja, miso, tofu, edamame. Omniprésent dans la cuisine japonaise.",
    commonInJapaneseCuisine: true
  },
  {
    id: "milk",
    nameFR: "Lait",
    nameJP: "乳製品",
    icon: "🥛",
    description: "Lait et produits laitiers. Rare dans la cuisine japonaise traditionnelle.",
    commonInJapaneseCuisine: false
  },
  {
    id: "nuts",
    nameFR: "Fruits à coque",
    nameJP: "ナッツ類",
    icon: "🌰",
    description: "Amandes, noisettes, noix, noix de cajou, noix de pécan, pistaches.",
    commonInJapaneseCuisine: false
  },
  {
    id: "celery",
    nameFR: "Céleri",
    nameJP: "セロリ",
    icon: "🥬",
    description: "Céleri et dérivés.",
    commonInJapaneseCuisine: false
  },
  {
    id: "mustard",
    nameFR: "Moutarde",
    nameJP: "マスタード",
    icon: "🟡",
    description: "Graines de moutarde. Présent dans certains wasabi commerciaux.",
    commonInJapaneseCuisine: true
  },
  {
    id: "sesame",
    nameFR: "Sésame",
    nameJP: "ごま",
    icon: "⚪",
    description: "Graines de sésame, huile de sésame. Très utilisé dans la cuisine japonaise.",
    commonInJapaneseCuisine: true
  },
  {
    id: "sulfites",
    nameFR: "Sulfites",
    nameJP: "亜硫酸塩",
    icon: "🧪",
    description: "Conservateurs E220-E228. Présents dans certains vins et sakés.",
    commonInJapaneseCuisine: true
  },
  {
    id: "lupin",
    nameFR: "Lupin",
    nameJP: "ルピナス",
    icon: "🫘",
    description: "Graines de lupin.",
    commonInJapaneseCuisine: false
  },
  {
    id: "molluscs",
    nameFR: "Mollusques",
    nameJP: "軟体動物",
    icon: "🦑",
    description: "Huîtres, moules, calmars, poulpes. Courants dans la cuisine japonaise.",
    commonInJapaneseCuisine: true
  }
];

// Allergènes spécifiques à surveiller dans la cuisine japonaise
export const JAPANESE_SPECIFIC_ALLERGENS = {
  wasabi: {
    nameFR: "Wasabi commercial",
    nameJP: "わさび",
    warning: "Le wasabi commercial contient souvent du raifort et de la moutarde (allergènes).",
    alternative: "Wasabi frais disponible sur demande (+2€)"
  },
  soySauce: {
    nameFR: "Sauce soja",
    nameJP: "醤油",
    warning: "Contient du soja et du gluten (blé).",
    alternative: "Sauce soja sans gluten disponible sur demande"
  },
  dashi: {
    nameFR: "Bouillon dashi",
    nameJP: "だし",
    warning: "Bouillon à base de poisson (bonite) et algues.",
    alternative: "Dashi végétarien (kombu uniquement) disponible"
  },
  mirin: {
    nameFR: "Mirin",
    nameJP: "みりん",
    warning: "Vin de riz sucré contenant de l'alcool et du gluten.",
    alternative: "N/A - composant essentiel"
  }
};

// Traductions pour restrictions alimentaires
export const DIETARY_RESTRICTIONS = {
  vegetarian: {
    fr: "Végétarien",
    jp: "ベジタリアン",
    available: true
  },
  vegan: {
    fr: "Végan",
    jp: "ビーガン",
    available: true,
    note: "Menu limité - prévenir 48h à l'avance pour Omakase"
  },
  glutenFree: {
    fr: "Sans gluten",
    jp: "グルテンフリー",
    available: true,
    note: "Sauce soja sans gluten disponible. Attention : risque de contamination croisée."
  },
  halal: {
    fr: "Halal",
    jp: "ハラール",
    available: false,
    note: "Nous ne proposons pas de menu halal certifié. Nous servons de l'alcool et du porc."
  },
  kosher: {
    fr: "Casher",
    jp: "コーシャ",
    available: false,
    note: "Nous ne sommes pas certifiés casher."
  },
  rawFish: {
    fr: "Ne mange pas cru",
    jp: "生魚を食べない",
    available: true,
    note: "Des options cuites sont disponibles. Menu Omakase peut être adapté avec prévenance."
  }
};

// Helper function pour obtenir un allergène par ID
export function getAllergenById(id: string): Allergen | undefined {
  return ALLERGENS.find(allergen => allergen.id === id);
}

// Helper function pour filtrer les allergènes communs en cuisine japonaise
export function getCommonJapaneseAllergens(): Allergen[] {
  return ALLERGENS.filter(allergen => allergen.commonInJapaneseCuisine);
}
