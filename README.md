# Murasaki 紫 - Site Restaurant Japonais Kaiseki

Site web professionnel pour restaurant japonais de haute gastronomie (Kaiseki) avec système de réservation en ligne.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Caractéristiques

### Design & Esthétique
- ✨ Design minimaliste japonais respectant les principes de **Ma** (間 - espace), **Kanso** (簡素 - simplicité), **Wabi-Sabi** (侘寂)
- 🎨 Palette de couleurs "Minimaliste Zen" : Noir sumi, Blanc washi, Rouge shinku, Or kin
- 🖼️ Typographie élégante avec Google Fonts (Noto Serif JP, Noto Sans JP, Inter)
- 📱 Design responsive (mobile-first)
- ♿ Accessible (WCAG 2.1)

### Fonctionnalités
- 🏠 **Page d'accueil** : Hero, Histoire, Spécialités, Omakase, Avis, Accès
- 📋 **Carte/Menu** : Catégories japonaises (Zensai, Agemono, Sushi, etc.) avec allergènes et origines
- 📖 **Glossaire** : Dictionnaire interactif des termes japonais avec recherche et filtres
- 📅 **Système de réservation** : Formulaire complet avec intégration Directus/n8n
- 📍 **Page À propos** : Histoire du restaurant, philosophie kaiseki, chef
- ⚖️ **Pages légales** : Mentions légales et Politique de confidentialité (RGPD)

### Conformité réglementaire française
- ✅ Affichage des prix TTC
- ✅ Liste des 14 allergènes majeurs
- ✅ Origine des viandes et poissons
- ✅ Mention "Fait maison"
- ✅ Produits surgelés signalés
- ✅ Licence de débit de boissons
- ✅ RGPD et consentement cookies

### Technique
- ⚡ Next.js 15 avec **export statique** (100% statique, pas de serveur Node.js requis)
- 📦 TypeScript pour la sécurité des types
- 🎨 Tailwind CSS 4 pour le styling
- 🔌 Intégration Directus (backend) via webhook n8n
- 🚀 SEO optimisé (Schema.org, meta tags, sitemap)
- 📊 Performance optimisée (images WebP, lazy loading)

---

## 📁 Structure du projet

```
restaurantJaponais/
├── app/                          # Pages Next.js (App Router)
│   ├── page.tsx                 # Page d'accueil
│   ├── carte/                   # Menu/Carte
│   ├── reservation/             # Système de réservation
│   ├── glossaire/               # Glossaire japonais
│   ├── a-propos/                # À propos
│   ├── mentions-legales/        # Mentions légales
│   ├── politique-confidentialite/  # RGPD
│   ├── layout.tsx               # Layout principal
│   └── globals.css              # Styles globaux Tailwind
├── components/                   # Composants réutilisables
│   ├── Header.tsx               # En-tête navigation
│   ├── Footer.tsx               # Pied de page
│   ├── Hero.tsx                 # Section hero
│   ├── MenuItem.tsx             # Carte plat avec allergènes
│   └── ReservationForm.tsx      # Formulaire réservation
├── lib/                         # Utilitaires et constantes
│   ├── constants/
│   │   ├── restaurant.ts        # Infos restaurant, SEO
│   │   ├── allergens.ts         # Liste allergènes FR/JP
│   │   └── glossary.ts          # Termes japonais
│   ├── directus.ts              # Client Directus / n8n
│   └── utils/
├── public/                       # Assets statiques
│   └── images/
│       ├── hero/                # Images hero
│       ├── menu/                # Photos plats
│       ├── ambiance/            # Photos restaurant
│       └── icons/               # Icônes
├── .env.example                 # Variables d'environnement
├── next.config.js               # Config Next.js (export statique)
├── tailwind.config.ts           # Config Tailwind
├── tsconfig.json                # Config TypeScript
└── package.json
```

---

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm
- Git
- (Optionnel) Instance Directus hébergée
- (Optionnel) Instance n8n pour les webhooks

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd restaurantJaponais
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env.local
```

Éditez `.env.local` :

```env
# URL de votre instance Directus
NEXT_PUBLIC_DIRECTUS_URL=https://votre-directus.com

# Webhook n8n pour traiter les réservations
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://votre-n8n.com/webhook/reservation
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 🔧 Configuration Directus + n8n

### Étape 1 : Configurer Directus

1. Créez une collection `reservations` dans Directus avec les champs suivants :

```javascript
{
  id: UUID (auto),
  date: Date,
  time: String,
  guests: Integer,
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  tableType: String (classique | comptoir | tatami),
  isOmakase: Boolean,
  specialOccasion: String (nullable),
  allergies: Text (nullable),
  sakePreference: String (nullable),
  comments: Text (nullable),
  status: String (pending | confirmed | cancelled),
  gdprConsent: Boolean,
  createdAt: Timestamp (auto)
}
```

2. Configurez les permissions pour permettre les créations publiques (ou via API key)

### Étape 2 : Créer le workflow n8n

Créez un workflow n8n qui :

1. **Webhook Trigger** : Reçoit les données POST du formulaire
2. **Directus Node** : Insère la réservation dans la collection
3. **Email Node** (client) : Envoie confirmation au client
4. **Email Node** (restaurant) : Notifie le restaurant
5. **Slack/Discord** (optionnel) : Notification instantanée

Exemple de workflow simplifié :

```
Webhook → Directus (Create Item) → Split Branch
                                    ├─→ Send Email (Client)
                                    └─→ Send Email (Restaurant)
```

### Étape 3 : Tester le système

1. Remplissez le formulaire de réservation
2. Vérifiez que la réservation apparaît dans Directus
3. Vérifiez la réception des emails

---

## 📦 Build et Déploiement

### Build statique (recommandé)

Le site est configuré pour générer un export 100% statique :

```bash
npm run build
```

Cela génère un dossier `/out` contenant tous les fichiers HTML, CSS, JS statiques.

### Déployer sur Netlify / Vercel / GitHub Pages

#### Netlify

1. Connectez votre repo GitHub
2. Build command : `npm run build`
3. Publish directory : `out`
4. Ajoutez les variables d'environnement dans Netlify UI

#### Vercel

```bash
vercel --prod
```

#### GitHub Pages

```bash
npm run build
# Poussez le contenu du dossier 'out' vers la branche gh-pages
```

### Déployer sur hébergement classique (OVH, etc.)

```bash
npm run build
# Uploadez le contenu du dossier 'out' via FTP
```

---

## 🎨 Personnalisation

### 1. Modifier les informations du restaurant

Éditez `lib/constants/restaurant.ts` :

```typescript
export const RESTAURANT_INFO = {
  name: {
    fr: "Nom de votre restaurant",
    jp: "Romaji",
    kanji: "漢字"
  },
  contact: {
    phone: "+33 X XX XX XX XX",
    email: "contact@votre-restaurant.fr",
    // ...
  },
  // ...
}
```

### 2. Modifier la palette de couleurs

Éditez `tailwind.config.ts` :

```typescript
colors: {
  'sumi': '#1A1A1A',     // Noir principal
  'washi': '#F8F5F0',    // Blanc cassé
  'shinku': '#8B0000',   // Rouge accent
  'kin': '#D4AF37',      // Or
  'ishi': '#9E9E9E',     // Gris pierre
},
```

### 3. Ajouter des plats au menu

Éditez `app/carte/page.tsx` et ajoutez vos plats dans `menuCategories` :

```typescript
{
  nameFR: "Nom du plat",
  nameJP: "Romaji",
  nameKanji: "漢字",
  description: "Description détaillée",
  price: 15.00,
  allergenIds: ["fish", "soy", "gluten"],
  origin: "Poisson - Atlantique Nord",
  isFrozen: true,
  isHomemade: true,
}
```

### 4. Ajouter des images

Placez vos images dans `/public/images/` :

- **Hero** : `public/images/hero/kaiseki-hero.jpg` (1920x1080px recommandé)
- **Plats** : `public/images/menu/nom-du-plat.jpg` (800x1200px recommandé)
- **Ambiance** : `public/images/ambiance/` (1200x800px recommandé)

Optimisez vos images en WebP pour de meilleures performances :

```bash
# Avec ImageMagick ou outil en ligne
convert image.jpg -quality 85 image.webp
```

---

## 🧪 Tests et validation

### Vérifier le build

```bash
npm run build
npx serve out
```

Ouvrez [http://localhost:3000](http://localhost:3000) et testez :

- ✅ Toutes les pages se chargent
- ✅ Les liens fonctionnent
- ✅ Le formulaire de réservation s'envoie
- ✅ Les images s'affichent
- ✅ Responsive (mobile/tablet/desktop)

### Tester les performances

```bash
# Lighthouse
npx lighthouse http://localhost:3000 --view

# Objectif : Score > 90 pour Performance, Accessibility, Best Practices, SEO
```

### Valider le HTML

- [W3C Validator](https://validator.w3.org/)
- [WAVE Accessibility](https://wave.webaim.org/)

### Tester le RGPD

- ✅ Politique de confidentialité accessible
- ✅ Consentement cookies affiché
- ✅ Formulaire avec checkbox RGPD obligatoire
- ✅ Possibilité de contacter pour exercer ses droits

---

## 📊 SEO et Analytics

### Schema.org

Le site inclut automatiquement le balisage Schema.org pour les restaurants.
Testez avec [Rich Results Test](https://search.google.com/test/rich-results).

### Sitemap

Créez un fichier `public/sitemap.xml` :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://murasaki-paris.fr/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://murasaki-paris.fr/carte/</loc>
    <priority>0.8</priority>
  </url>
  <!-- ... -->
</urlset>
```

### Google Analytics

Ajoutez votre ID dans `.env.local` :

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Puis créez `app/layout.tsx` avec le script GA (déjà inclus dans ce projet).

---

## 🛡️ Sécurité et Conformité

### HTTPS obligatoire

Assurez-vous que votre site est servi en HTTPS (automatique sur Netlify/Vercel).

### Headers de sécurité

Ajoutez dans votre configuration d'hébergement :

```
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
```

### RGPD

- ✅ Consentement explicite pour les cookies
- ✅ Politique de confidentialité accessible
- ✅ Formulaire de contact pour exercer ses droits
- ✅ Données hébergées en UE (si Directus en UE)

---

## 🤝 Support

Pour toute question ou problème :

1. Consultez la [documentation Next.js](https://nextjs.org/docs)
2. Consultez la [documentation Directus](https://docs.directus.io/)
3. Consultez la [documentation n8n](https://docs.n8n.io/)

---

## 📝 License

Ce projet est sous licence MIT.

---

## 🙏 Crédits

- **Design inspiration** : Principes esthétiques japonais (Wabi-Sabi, Ma, Kanso)
- **Polices** : Google Fonts (Noto Serif JP, Noto Sans JP, Inter)
- **Framework** : Next.js, React, Tailwind CSS
- **Backend** : Directus, n8n

---

## 🎌 Vocabulaire Japonais

Ce projet utilise de nombreux termes japonais authentiques :

- **Kaiseki** (懐石) : Haute gastronomie japonaise
- **Omakase** (おまかせ) : "Je m'en remets à vous" - Menu chef
- **Ma** (間) : Concept d'espace et de pause
- **Wabi-Sabi** (侘寂) : Beauté de l'imperfection
- **Shun** (旬) : Produits de saison

Consultez le glossaire complet sur la page `/glossaire` du site.

---

**Bon appétit ! いただきます (Itadakimasu) 🍱**
