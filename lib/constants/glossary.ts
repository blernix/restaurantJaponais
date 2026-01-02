// Glossaire des termes japonais pour la cuisine Kaiseki
import { IMAGES } from '../images'

export interface GlossaryTerm {
  id: string;
  nameFR: string;
  nameJP: string; // Romaji
  kanji?: string;
  category: "dish" | "ingredient" | "technique" | "concept" | "utensil" | "sake";
  description: string;
  image?: string;
}

export const GLOSSARY: GlossaryTerm[] = [
  // Concepts fondamentaux
  {
    id: "kaiseki",
    nameFR: "Kaiseki",
    nameJP: "Kaiseki",
    kanji: "懐石",
    category: "concept",
    description: "Haute gastronomie japonaise. Menu dégustation multi-services mettant en valeur la saisonnalité et la beauté des présentations.",
    image: IMAGES.glossary.kaiseki
  },
  {
    id: "omakase",
    nameFR: "Omakase",
    nameJP: "Omakase",
    kanji: "おまかせ",
    category: "concept",
    description: "\"Je m'en remets à vous\". Menu dégustation où le chef compose selon le marché du jour et son inspiration.",
    image: IMAGES.glossary.omakase
  },
  {
    id: "ichigo-ichie",
    nameFR: "Ichigo Ichie",
    nameJP: "Ichigo Ichie",
    kanji: "一期一会",
    category: "concept",
    description: "\"Une fois, une rencontre\". Concept zen : chaque moment est unique et ne se reproduira jamais. Philosophie au cœur du Kaiseki.",
    image: IMAGES.glossary.washoku
  },
  {
    id: "shun",
    nameFR: "Shun",
    nameJP: "Shun",
    kanji: "旬",
    category: "concept",
    description: "Produits de saison à leur pic de saveur. Principe essentiel de la cuisine japonaise.",
    image: IMAGES.glossary.washoku
  },

  // Plats et préparations
  {
    id: "sashimi",
    nameFR: "Sashimi",
    nameJP: "Sashimi",
    kanji: "刺身",
    category: "dish",
    description: "Tranches fines de poisson cru de qualité supérieure, servies avec sauce soja et wasabi.",
    image: IMAGES.glossary.sashimi
  },
  {
    id: "nigiri",
    nameFR: "Nigiri",
    nameJP: "Nigiri",
    kanji: "握り寿司",
    category: "dish",
    description: "Boulette de riz vinaigré pressée à la main, surmontée d'une tranche de poisson cru ou fruits de mer.",
    image: IMAGES.glossary.sushi
  },
  {
    id: "tempura",
    nameFR: "Tempura",
    nameJP: "Tempura",
    kanji: "天ぷら",
    category: "dish",
    description: "Beignets légers de légumes ou fruits de mer, frits dans une pâte aérienne. La couleur dorée parfaite s'appelle 'kitsune-iro' (couleur renard).",
    image: IMAGES.glossary.tempura
  },
  {
    id: "chawanmushi",
    nameFR: "Chawanmushi",
    nameJP: "Chawanmushi",
    kanji: "茶碗蒸し",
    category: "dish",
    description: "Flan salé aux œufs cuit à la vapeur, garni de fruits de mer, champignons et ginkgo. Texture soyeuse.",
    image: IMAGES.menu.chawanmushi
  },

  // Ingrédients
  {
    id: "wasabi",
    nameFR: "Wasabi",
    nameJP: "Wasabi",
    kanji: "わさび",
    category: "ingredient",
    description: "Raifort japonais râpé frais. Piquant nasal distinctif. Le vrai wasabi (hon-wasabi) est rare et précieux.",
    image: IMAGES.glossary.wasabi
  },
  {
    id: "dashi",
    nameFR: "Dashi",
    nameJP: "Dashi",
    kanji: "だし",
    category: "ingredient",
    description: "Bouillon fondamental de la cuisine japonaise, à base de kombu (algue) et katsuobushi (bonite séchée). Umami pur.",
    image: IMAGES.glossary.dashi
  },
  {
    id: "miso",
    nameFR: "Miso",
    nameJP: "Miso",
    kanji: "味噌",
    category: "ingredient",
    description: "Pâte de soja fermentée. Existe en plusieurs variétés : shiro (blanc, doux), aka (rouge, salé), awase (mélange).",
    image: IMAGES.glossary.miso
  },
  {
    id: "yuzu",
    nameFR: "Yuzu",
    nameJP: "Yuzu",
    kanji: "柚子",
    category: "ingredient",
    description: "Agrume japonais au parfum unique, entre citron et mandarine. Très prisé en haute gastronomie.",
    image: IMAGES.glossary.yuzu
  },
  {
    id: "shiso",
    nameFR: "Shiso",
    nameJP: "Shiso",
    kanji: "紫蘇",
    category: "ingredient",
    description: "Plante aromatique de la famille de la menthe. Feuille verte ou rouge au goût unique, légèrement anisé.",
    image: IMAGES.glossary.edamame
  },
  {
    id: "kombu",
    nameFR: "Kombu",
    nameJP: "Kombu",
    kanji: "昆布",
    category: "ingredient",
    description: "Algue séchée utilisée pour le dashi et la cuisson du riz. Riche en umami naturel.",
    image: IMAGES.glossary.nori
  },

  // Techniques
  {
    id: "tataki",
    nameFR: "Tataki",
    nameJP: "Tataki",
    kanji: "たたき",
    category: "technique",
    description: "Technique de cuisson où la surface est saisie rapidement, l'intérieur reste cru. Appliqué au thon ou au bœuf.",
    image: IMAGES.glossary.tataki
  },
  {
    id: "tsukemono",
    nameFR: "Tsukemono",
    nameJP: "Tsukemono",
    kanji: "漬物",
    category: "dish",
    description: "Légumes marinés ou fermentés. Accompagnement traditionnel pour nettoyer le palais.",
    image: IMAGES.menu.legumesSaison
  },

  // Ustensiles
  {
    id: "hashi",
    nameFR: "Baguettes (Hashi)",
    nameJP: "Hashi",
    kanji: "箸",
    category: "utensil",
    description: "Ustensiles traditionnels japonais. Ne pas planter dans le riz (geste funéraire) ni pointer quelqu'un.",
    image: IMAGES.glossary.hashi
  },
  {
    id: "chawan",
    nameFR: "Chawan",
    nameJP: "Chawan",
    kanji: "茶碗",
    category: "utensil",
    description: "Bol à riz ou à thé en céramique. Souvent fait main par des artisans potiers.",
    image: IMAGES.menu.rizJaponais
  },

  // Saké
  {
    id: "sake-nihonshu",
    nameFR: "Saké (Nihonshu)",
    nameJP: "Nihonshu",
    kanji: "日本酒",
    category: "sake",
    description: "Alcool de riz fermenté, appelé 'nihonshu' au Japon. Le terme 'saké' désigne en japonais tout alcool.",
    image: IMAGES.glossary.sake
  },
  {
    id: "junmai",
    nameFR: "Junmai",
    nameJP: "Junmai",
    kanji: "純米",
    category: "sake",
    description: "Saké 'pur riz', sans ajout d'alcool. Saveur riche et complexe.",
    image: IMAGES.glossary.junmai
  },
  {
    id: "ginjo",
    nameFR: "Ginjo",
    nameJP: "Ginjo",
    kanji: "吟醸",
    category: "sake",
    description: "Saké premium où le riz est poli à au moins 60% (40% enlevé). Arômes fruités et floraux.",
    image: IMAGES.glossary.ginjo
  },
  {
    id: "daiginjo",
    nameFR: "Daiginjo",
    nameJP: "Daiginjo",
    kanji: "大吟醸",
    category: "sake",
    description: "Saké ultra-premium où le riz est poli à au moins 50% (50% enlevé). Très raffiné et élégant.",
    image: IMAGES.glossary.daiginjo
  },

  // Expressions de politesse
  {
    id: "itadakimasu",
    nameFR: "Itadakimasu",
    nameJP: "Itadakimasu",
    kanji: "いただきます",
    category: "concept",
    description: "Phrase prononcée avant de manger. Exprime la gratitude envers la nourriture et ceux qui l'ont préparée.",
    image: IMAGES.glossary.washoku
  },
  {
    id: "gochisousama",
    nameFR: "Gochisousama deshita",
    nameJP: "Gochisousama deshita",
    kanji: "ごちそうさまでした",
    category: "concept",
    description: "Phrase prononcée après le repas. Remerciement pour le festin et le travail accompli.",
    image: IMAGES.glossary.washoku
  }
];

// Helper functions
export function getGlossaryByCategory(category: GlossaryTerm['category']): GlossaryTerm[] {
  return GLOSSARY.filter(term => term.category === category);
}

export function getGlossaryById(id: string): GlossaryTerm | undefined {
  return GLOSSARY.find(term => term.id === id);
}

export function searchGlossary(query: string): GlossaryTerm[] {
  const lowercaseQuery = query.toLowerCase();
  return GLOSSARY.filter(term =>
    term.nameFR.toLowerCase().includes(lowercaseQuery) ||
    term.nameJP.toLowerCase().includes(lowercaseQuery) ||
    term.description.toLowerCase().includes(lowercaseQuery)
  );
}

// Catégories pour navigation
export const GLOSSARY_CATEGORIES = {
  dish: { fr: "Plats", jp: "料理", icon: "🍱" },
  ingredient: { fr: "Ingrédients", jp: "食材", icon: "🥬" },
  technique: { fr: "Techniques", jp: "技術", icon: "🔪" },
  concept: { fr: "Concepts", jp: "概念", icon: "🎎" },
  utensil: { fr: "Ustensiles", jp: "食器", icon: "🥢" },
  sake: { fr: "Saké", jp: "日本酒", icon: "🍶" }
};
