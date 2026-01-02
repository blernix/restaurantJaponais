# Images Requises pour le Site Murasaki

Ce document liste toutes les images nécessaires pour compléter le site web du restaurant Murasaki. Les images manquantes sont actuellement remplacées par des placeholders.

## 📋 Résumé

- **Total d'images requises :** ~60 images
- **Format recommandé :** JPG ou WebP
- **Résolution minimale :** 1920x1080px pour les grandes images, 800x600px pour les plats

---

## 🎨 Images par Catégorie

### 1. Hero / Page d'Accueil

#### `/public/images/hero/kaiseki-hero.jpg`
- **Taille recommandée :** 1920x1080px ou plus
- **Orientation :** Paysage
- **Description :** Image principale de la page d'accueil montrant le restaurant ou un plat signature
- **Style :** Élégante, épurée, ambiance japonaise authentique
- **Utilisation :** Fond du hero sur la page d'accueil

---

### 2. Chef

#### `/public/images/chef/takeshi-yamamoto.jpg`
- **Taille recommandée :** 800x1200px (portrait)
- **Orientation :** Portrait (3:4)
- **Description :** Photo professionnelle du Chef Takeshi Yamamoto
- **Style :** Portrait professionnel, en tenue de chef ou dans la cuisine
- **Utilisation :** Page "À Propos"

---

### 3. Ambiance

#### `/public/images/ambiance/chef-at-work.jpg`
- **Taille recommandée :** 1920x1080px
- **Orientation :** Paysage
- **Description :** Chef en action dans la cuisine ou préparant un plat
- **Style :** Photo dynamique montrant le savoir-faire
- **Utilisation :** Section "Notre Histoire" sur la page d'accueil

---

### 4. Menu / Carte (23 plats)

Toutes les images de menu doivent être dans `/public/images/menu/`

#### Format Standard pour Tous les Plats
- **Taille recommandée :** 800x600px ou 1200x900px
- **Orientation :** Paysage ou carré
- **Style :** Food photography professionnelle, éclairage naturel, fond neutre
- **Format :** JPG ou WebP

#### Liste des Images de Plats Nécessaires

**Zensai (Entrées) :**
1. `edamame.jpg` - Edamame au sel de mer
2. `gyoza.jpg` - Gyoza (raviolis japonais)
3. `tataki-boeuf.jpg` - Tataki de bœuf
4. `salade-wakame.jpg` - Salade de wakame

**Agemono (Fritures) :**
5. `tempura-crevettes.jpg` - Tempura de crevettes
6. `karaage.jpg` - Karaage (poulet frit)
7. `croquettes-korokke.jpg` - Croquettes de pommes de terre (korokke)

**Sushi & Sashimi :**
8. `sashimi-mixte.jpg` - Sashimi mixte (9 pièces)
9. `nigiri-saumon.jpg` - Nigiri saumon (2 pièces)
10. `nigiri-thon.jpg` - Nigiri thon (2 pièces)
11. `maki-california.jpg` - Maki California (8 pièces)
12. `maki-saumon-avocat.jpg` - Maki saumon avocat (8 pièces)

**Plats Chauds :**
13. `ramen-tonkotsu.jpg` - Ramen Tonkotsu
14. `udon-tempura.jpg` - Udon aux légumes tempura
15. `teriyaki-saumon.jpg` - Teriyaki de saumon
16. `donburi-boeuf.jpg` - Donburi au bœuf (gyudon)
17. `curry-japonais.jpg` - Curry japonais au poulet

**Accompagnements :**
18. `riz-japonais.jpg` - Bol de riz japonais
19. `soupe-miso.jpg` - Soupe miso
20. `legumes-saison.jpg` - Légumes de saison grillés

**Desserts :**
21. `mochi-glace.jpg` - Mochi glacé (3 pièces)
22. `dorayaki.jpg` - Dorayaki (pâtisserie traditionnelle)
23. `matcha-tiramisu.jpg` - Tiramisu au matcha

---

### 5. Glossaire (30+ termes)

Toutes les images du glossaire doivent être dans `/public/images/glossary/`

#### Format Standard
- **Taille recommandée :** 600x400px
- **Orientation :** Paysage
- **Style :** Photos claires et didactiques

#### Liste des Images du Glossaire

**Plats :**
1. `sushi.jpg`
2. `sashimi.jpg`
3. `tempura.jpg`
4. `ramen.jpg`
5. `udon.jpg`
6. `kaiseki.jpg`
7. `omakase.jpg`

**Ingrédients :**
8. `wasabi.jpg`
9. `nori.jpg`
10. `sake.jpg`
11. `miso.jpg`
12. `dashi.jpg`
13. `mirin.jpg`
14. `tofu.jpg`
15. `edamame.jpg`
16. `yuzu.jpg`

**Techniques :**
17. `tataki.jpg`
18. `teriyaki.jpg`
19. `yakitori.jpg`
20. `donburi.jpg`

**Concepts :**
21. `umami.jpg`
22. `washoku.jpg`
23. `izakaya.jpg`

**Ustensiles :**
24. `hashi.jpg` (baguettes)
25. `shamoji.jpg`
26. `makisu.jpg`

**Saké :**
27. `junmai.jpg`
28. `ginjo.jpg`
29. `daiginjo.jpg`
30. `nigori.jpg`

---

### 6. SEO & Métadonnées

#### `/public/images/og-image.jpg`
- **Taille obligatoire :** 1200x630px (format Open Graph)
- **Description :** Image pour les partages sur réseaux sociaux
- **Contenu suggéré :** Logo + nom du restaurant + image signature
- **Format :** JPG

---

## 🎯 Recommandations Générales

### Style Photographique
- **Esthétique :** Minimaliste, élégante, japonaise traditionnelle
- **Éclairage :** Naturel ou doux, éviter les flash directs
- **Couleurs :** Palette harmonieuse (tons neutres, bois, céramique)
- **Composition :** Épurée, respectant le concept de "Ma" (空間)

### Optimisation
- **Compression :** Optimiser toutes les images (TinyPNG, ImageOptim)
- **Format moderne :** Préférer WebP pour de meilleures performances
- **Responsive :** Fournir plusieurs tailles si possible (srcset)
- **Poids cible :** < 200KB par image de plat, < 500KB pour les grandes images

### Droits et Licence
- ✅ S'assurer d'avoir les droits sur toutes les images
- ✅ Privilégier des photos originales du restaurant
- ⚠️ Si utilisation de banques d'images, vérifier les licences commerciales

---

## 📦 Structure des Dossiers

```
public/
└── images/
    ├── hero/
    │   └── kaiseki-hero.jpg
    ├── chef/
    │   └── takeshi-yamamoto.jpg
    ├── ambiance/
    │   └── chef-at-work.jpg
    ├── menu/
    │   ├── edamame.jpg
    │   ├── gyoza.jpg
    │   ├── tataki-boeuf.jpg
    │   ├── ... (20 autres images)
    │   └── matcha-tiramisu.jpg
    ├── glossary/
    │   ├── sushi.jpg
    │   ├── sashimi.jpg
    │   ├── ... (28 autres images)
    │   └── nigori.jpg
    └── og-image.jpg
```

---

## ✅ Checklist de Complétion

### Priorité Haute (Indispensable)
- [ ] Hero image (`kaiseki-hero.jpg`)
- [ ] OG image pour SEO (`og-image.jpg`)
- [ ] Images des 23 plats du menu
- [ ] Photo du chef (`takeshi-yamamoto.jpg`)

### Priorité Moyenne (Recommandé)
- [ ] Images du glossaire (30 images)
- [ ] Image ambiance (`chef-at-work.jpg`)

### Priorité Basse (Optionnel)
- [ ] Images supplémentaires pour la galerie
- [ ] Versions WebP de toutes les images

---

## 🔧 Installation Rapide avec Placeholders

Si vous souhaitez tester le site sans les images, vous pouvez utiliser des services de placeholder :

```bash
# Exemple avec des placeholders Unsplash
# Remplacez les chemins dans le code par :
https://source.unsplash.com/800x600/?japanese-food,sushi
```

Ou utilisez un service comme **Lorem Picsum** ou **Placeholder.com**.

---

## 📞 Besoin d'Aide ?

Pour des recommandations de photographes spécialisés en food photography ou des questions sur les images, contactez :
- Email : contact@murasaki-paris.fr
- Photographes recommandés : [Liste à compléter]

---

**Dernière mise à jour :** 8 décembre 2025
