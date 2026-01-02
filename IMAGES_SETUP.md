# Images du site Murasaki - Configuration Unsplash

## ✅ Configuration terminée

Toutes les images du site ont été configurées avec des **URLs Unsplash** (images libres de droit) ! Plus besoin de télécharger manuellement les images.

## 📁 Fichier de configuration

Le fichier `lib/images.ts` contient toutes les URLs d'images :

```typescript
import { IMAGES } from '@/lib/images'

// Exemple d'utilisation
<img src={IMAGES.hero.kaiseki} alt="Hero" />
```

## 🎨 Images ajoutées

### 1. Page d'accueil
- ✅ Image hero (fond principal)
- ✅ Image du chef au travail
- ✅ 3 plats signatures (Toro Nigiri, Chawanmushi, Tempura)

### 2. Page Carte
- ✅ **Entrées froides** : Edamame, Salade Wakame, Tataki de bœuf
- ✅ **Entrées chaudes** : Gyoza, Karaage, Tempura mixte
- ✅ **Sushi & Sashimi** : Sashimi mixte, Nigiri saumon, Nigiri thon, Maki California
- ✅ **Plats chauds** : Chawanmushi, Donburi bœuf, Daurade grillée
- ✅ **Accompagnements** : Riz, Soupe miso, Tsukemono
- ✅ **Desserts** : Mochi glacé, Dorayaki, Glace matcha

### 3. Page Glossaire
- ✅ Tous les termes du glossaire ont des images :
  - Concepts (Kaiseki, Omakase, Washoku, etc.)
  - Plats (Sashimi, Tempura, Sushi, etc.)
  - Ingrédients (Wasabi, Miso, Dashi, Yuzu, etc.)
  - Techniques (Tataki, Teriyaki, etc.)
  - Ustensiles (Hashi, Chawan, etc.)
  - Saké (Junmai, Ginjo, Daiginjo, etc.)

### 4. Page À Propos
- ✅ Photo du Chef Takeshi Yamamoto

## 🔧 Fonctionnalités supplémentaires

Le fichier `lib/images.ts` inclut aussi des **helper functions** :

```typescript
// Obtenir une image avec dimensions personnalisées
getImageUrl(url, width, height)

// Obtenir des URLs responsive
getResponsiveImageUrls(url)
// Retourne : { mobile, tablet, desktop }
```

## 🌐 Source des images

Toutes les images proviennent d'**Unsplash**, une plateforme d'images libres de droit de haute qualité :
- ✅ Libres de droit
- ✅ Utilisation commerciale autorisée
- ✅ Pas besoin de télécharger les fichiers
- ✅ Chargement optimisé avec paramètres (width, quality, etc.)

Format des URLs : `https://images.unsplash.com/photo-[ID]?auto=format&fit=crop&w=[width]&q=80`

## 📝 Comment modifier une image

1. Ouvrez `lib/images.ts`
2. Trouvez l'image à modifier (ex: `hero.kaiseki`)
3. Remplacez l'URL Unsplash par une nouvelle

**Astuce** : Pour trouver de nouvelles images Unsplash, allez sur [unsplash.com](https://unsplash.com), recherchez "japanese food", "sushi", "ramen", etc., puis copiez l'ID de la photo dans l'URL.

## 🚀 Avantages de cette solution

- ⚡ **Rapide** : Pas besoin de télécharger ~60 images
- 💾 **Léger** : Les images ne sont pas stockées dans votre projet
- 🔄 **Facile à modifier** : Changez juste l'URL dans le fichier
- 📱 **Responsive** : Images optimisées automatiquement
- ✅ **Légal** : Images libres de droit

## 🎯 Pour votre présentation

Vous pouvez maintenant présenter votre projet avec de belles images professionnelles sans avoir eu à les télécharger manuellement !

Si plus tard vous voulez remplacer ces images par vos propres photos du restaurant :
1. Placez vos images dans `/public/images/`
2. Modifiez les URLs dans `lib/images.ts` pour pointer vers `/images/votre-image.jpg`

---

**Créé le** : 2 janvier 2026
**Images** : Unsplash (libres de droit)
