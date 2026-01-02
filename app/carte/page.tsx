import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MenuItem from '@/components/MenuItem'
import { IMAGES } from '@/lib/images'

export const metadata = {
  title: 'Carte - Murasaki 紫 | Restaurant Kaiseki Paris',
  description: 'Découvrez notre carte de cuisine kaiseki authentique : sushi, sashimi, plats chauds et menu omakase.',
}

export default function MenuPage() {
  // Données du menu (à terme, ces données viendront de Directus)
  const menuCategories = {
    zensai: {
      nameFR: "Entrées froides",
      nameJP: "Zensai",
      kanji: "前菜",
      items: [
        {
          nameFR: "Edamame",
          nameJP: "Edamame",
          nameKanji: "枝豆",
          description: "Fèves de soja fraîches, fleur de sel.",
          price: 6.00,
          image: IMAGES.menu.edamame,
          allergenIds: ["soy"],
          isVegan: true,
          isHomemade: true,
        },
        {
          nameFR: "Salade de Wakame",
          nameJP: "Wakame Sarada",
          nameKanji: "わかめサラダ",
          description: "Algues wakame, concombre, sésame, vinaigrette au yuzu.",
          price: 8.00,
          image: IMAGES.menu.saladeWakame,
          allergenIds: ["sesame", "soy"],
          isVegan: true,
          isHomemade: true,
        },
        {
          nameFR: "Tataki de Bœuf",
          nameJP: "Gyū Tataki",
          nameKanji: "牛たたき",
          description: "Bœuf Black Angus saisi, ponzu, radis daikon, oignon frit.",
          price: 16.00,
          image: IMAGES.menu.tatakiBoeuf,
          allergenIds: ["soy", "gluten", "sesame"],
          origin: "Bœuf Black Angus - France (Limousin)",
          isHomemade: true,
        },
      ]
    },
    agemono: {
      nameFR: "Entrées chaudes",
      nameJP: "Agemono",
      kanji: "揚げ物",
      items: [
        {
          nameFR: "Gyoza (6 pièces)",
          nameJP: "Gyōza",
          nameKanji: "餃子",
          description: "Raviolis japonais porc et ciboulette, sauce soja-vinaigre.",
          price: 9.00,
          image: IMAGES.menu.gyoza,
          allergenIds: ["gluten", "soy", "sesame"],
          origin: "Porc - France (Bretagne)",
          isHomemade: true,
        },
        {
          nameFR: "Karaage de Poulet",
          nameJP: "Tori Karaage",
          nameKanji: "唐揚げ",
          description: "Poulet mariné frit façon japonaise, citron, mayonnaise au wasabi.",
          price: 11.00,
          image: IMAGES.menu.karaage,
          allergenIds: ["gluten", "soy", "eggs", "mustard"],
          origin: "Poulet - France (Label Rouge)",
          isHomemade: true,
        },
        {
          nameFR: "Tempura Mixte",
          nameJP: "Tempura Moriawase",
          nameKanji: "天ぷら盛り合わせ",
          description: "Crevettes et légumes de saison en beignet léger, sauce tentsuyu.",
          price: 16.00,
          image: IMAGES.menu.tempuraCrevettes,
          allergenIds: ["gluten", "crustaceans", "eggs", "fish", "soy"],
          origin: "Crevettes - Atlantique Nord",
          isFrozen: true,
          isHomemade: true,
        },
      ]
    },
    sushi: {
      nameFR: "Sushi & Sashimi",
      nameJP: "Sushi & Sashimi",
      kanji: "寿司・刺身",
      items: [
        {
          nameFR: "Assortiment Sashimi (12 pièces)",
          nameJP: "Sashimi Moriawase",
          nameKanji: "刺身盛り合わせ",
          description: "Sélection du jour de poissons nobles : thon, saumon, daurade, bar.",
          price: 28.00,
          image: IMAGES.menu.sashimiMixte,
          allergenIds: ["fish"],
          origin: "Poissons - Atlantique, Méditerranée (selon arrivages)",
          isFrozen: true,
          isHomemade: true,
        },
        {
          nameFR: "Nigiri Saumon (2 pièces)",
          nameJP: "Sake Nigiri",
          nameKanji: "鮭握り",
          description: "Nigiri de saumon écossais, riz vinaigré.",
          price: 7.00,
          image: IMAGES.menu.nigiriSaumon,
          allergenIds: ["fish", "gluten", "soy"],
          origin: "Saumon - Écosse",
          isFrozen: true,
          isHomemade: true,
        },
        {
          nameFR: "Nigiri Thon Gras Toro (2 pièces)",
          nameJP: "Toro Nigiri",
          nameKanji: "トロ握り",
          description: "Nigiri de thon gras fondant, wasabi frais.",
          price: 12.00,
          image: IMAGES.menu.nigiriThon,
          allergenIds: ["fish", "gluten", "soy", "mustard"],
          origin: "Thon rouge - Méditerranée",
          isFrozen: true,
          isHomemade: true,
        },
        {
          nameFR: "Maki Californien (8 pièces)",
          nameJP: "Kariforunia Maki",
          nameKanji: "カリフォルニア巻き",
          description: "Surimi, avocat, concombre, masago, mayonnaise japonaise.",
          price: 10.00,
          image: IMAGES.menu.makiCalifornia,
          allergenIds: ["fish", "crustaceans", "gluten", "soy", "eggs"],
          origin: "Surimi - Atlantique Nord",
          isFrozen: true,
          isHomemade: true,
        },
      ]
    },
    owan: {
      nameFR: "Plats chauds",
      nameJP: "Onishi",
      kanji: "お料理",
      items: [
        {
          nameFR: "Chawanmushi aux Shiitake",
          nameJP: "Chawanmushi",
          nameKanji: "茶碗蒸し",
          description: "Flan savoureux aux œufs, champignons shiitake, crevette, ginkgo, bouillon dashi.",
          price: 12.00,
          image: IMAGES.menu.chawanmushi,
          allergenIds: ["eggs", "crustaceans", "fish", "soy"],
          origin: "Crevettes - Atlantique Nord",
          isFrozen: true,
          isHomemade: true,
        },
        {
          nameFR: "Donburi au Bœuf Teriyaki",
          nameJP: "Gyūdon Teriyaki",
          nameKanji: "牛丼照り焼き",
          description: "Bol de riz, bœuf mariné sauce teriyaki, légumes sautés, œuf mollet.",
          price: 18.00,
          image: IMAGES.menu.donburiBoeuf,
          allergenIds: ["gluten", "soy", "eggs", "sesame"],
          origin: "Bœuf - France (Charolais)",
          isHomemade: true,
        },
        {
          nameFR: "Filet de Daurade Grillé Miso",
          nameJP: "Tai no Shioyaki",
          nameKanji: "鯛の塩焼き",
          description: "Daurade royale grillée, sauce miso-yuzu, légumes de saison.",
          price: 24.00,
          image: IMAGES.menu.teriyakiSaumon,
          allergenIds: ["fish", "soy"],
          origin: "Daurade - Méditerranée",
          isHomemade: true,
        },
      ]
    },
    gohan: {
      nameFR: "Accompagnements",
      nameJP: "Oshinko",
      kanji: "お漬物",
      items: [
        {
          nameFR: "Bol de Riz Blanc",
          nameJP: "Gohan",
          nameKanji: "ご飯",
          description: "Riz japonais Koshihikari cuit à la perfection.",
          price: 4.00,
          image: IMAGES.menu.rizJaponais,
          allergenIds: [],
          isVegan: true,
          isHomemade: true,
        },
        {
          nameFR: "Soupe Miso",
          nameJP: "Miso Shiru",
          nameKanji: "味噌汁",
          description: "Bouillon dashi, pâte miso, tofu, wakame, oignon vert.",
          price: 5.00,
          image: IMAGES.menu.soupeMiso,
          allergenIds: ["soy", "fish"],
          isVegan: false,
          isHomemade: true,
        },
        {
          nameFR: "Tsukemono",
          nameJP: "Tsukemono",
          nameKanji: "漬物",
          description: "Assortiment de légumes marinés maison.",
          price: 6.00,
          image: IMAGES.menu.legumesSaison,
          allergenIds: ["soy"],
          isVegan: true,
          isHomemade: true,
        },
      ]
    },
    dessert: {
      nameFR: "Desserts",
      nameJP: "Dezāto",
      kanji: "デザート",
      items: [
        {
          nameFR: "Mochi Glacé (3 pièces)",
          nameJP: "Mochi Aisu",
          nameKanji: "餅アイス",
          description: "Mochi fourré crème glacée : vanille, matcha, sésame noir.",
          price: 8.00,
          image: IMAGES.menu.mochiGlace,
          allergenIds: ["milk", "soy", "sesame"],
          isHomemade: false,
        },
        {
          nameFR: "Dorayaki",
          nameJP: "Dorayaki",
          nameKanji: "どら焼き",
          description: "Pancakes japonais fourrés pâte de haricot rouge (anko).",
          price: 7.00,
          image: IMAGES.menu.dorayaki,
          allergenIds: ["gluten", "eggs", "milk"],
          isHomemade: true,
        },
        {
          nameFR: "Glace au Thé Matcha",
          nameJP: "Matcha Aisu",
          nameKanji: "抹茶アイスクリーム",
          description: "Glace artisanale au thé matcha premium de Kyoto.",
          price: 9.00,
          image: IMAGES.menu.matchaTiramisu,
          allergenIds: ["milk"],
          isHomemade: true,
        },
      ]
    }
  }

  return (
    <>
      <Header />

      <main className="pt-24">
        {/* Hero Section Carte */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen text-center">
            <h1 className="mb-4">
              Notre Carte<br />
              <span className="text-5xl text-kin font-noto-sans">お品書き</span>
            </h1>
            <div className="divider-zen bg-washi/30" />
            <p className="text-xl text-washi/80 max-w-3xl mx-auto leading-relaxed">
              Une cuisine kaiseki authentique célébrant la saisonnalité et l&apos;excellence des produits.
              Nos plats changent selon les arrivages et les saisons.
            </p>
          </div>
        </section>

        {/* Informations réglementaires importantes */}
        <section className="bg-kin/10 border-l-4 border-kin py-6">
          <div className="container-zen">
            <div className="text-sm space-y-2 text-sumi/80">
              <p>
                ❄ <strong>Produits décongelés :</strong> Conformément à la réglementation sanitaire, tous nos poissons crus ont été préalablement congelés à -20°C pour garantir votre sécurité alimentaire.
              </p>
              <p>
                🏠 <strong>Fait maison :</strong> Les plats marqués &quot;Fait maison&quot; sont élaborés sur place à partir de produits bruts.
              </p>
              <p>
                ⚠️ <strong>Allergènes :</strong> Les allergènes sont indiqués pour chaque plat. En cas de doute ou d&apos;allergie spécifique, n&apos;hésitez pas à interroger notre personnel.
              </p>
              <p>
                🌶️ <strong>Wasabi :</strong> Le wasabi commercial peut contenir du raifort et de la moutarde. Wasabi frais disponible sur demande (+2€).
              </p>
            </div>
          </div>
        </section>

        {/* Menu par catégories */}
        {Object.entries(menuCategories).map(([key, category]) => (
          <section key={key} className="section-spacing bg-washi">
            <div className="container-zen">
              {/* En-tête de catégorie */}
              <div className="mb-12 text-center">
                <h2 className="text-sumi mb-2">
                  {category.nameFR}<br />
                  <span className="text-3xl text-kin font-noto-sans">
                    {category.kanji}
                  </span>
                </h2>
                <div className="divider-zen" />
              </div>

              {/* Grille de plats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, index) => (
                  <MenuItem key={index} {...item} />
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Section Menu Omakase */}
        <section className="section-spacing bg-sumi text-washi">
          <div className="container-zen">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-washi mb-4">
                Menu Omakase<br />
                <span className="text-4xl text-kin font-noto-sans">おまかせ</span>
              </h2>
              <div className="divider-zen bg-washi/30" />
              <p className="text-xl text-washi/90 mb-6 leading-relaxed">
                &quot;Laissez-vous surprendre par le chef&quot;
              </p>
              <p className="text-washi/80 mb-12 leading-relaxed max-w-2xl mx-auto">
                Menu dégustation composé selon le marché du jour et l&apos;inspiration du chef Takeshi.
                Chaque plat est une création unique mettant en valeur les produits de saison à leur apogée.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="border border-washi/20 p-8">
                  <div className="text-5xl font-light text-kin mb-4">5</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-6">65€</div>
                  <ul className="text-sm text-washi/70 text-left space-y-2">
                    <li>• Amuse-bouche</li>
                    <li>• Sashimi</li>
                    <li>• Plat chaud</li>
                    <li>• Sushi</li>
                    <li>• Dessert</li>
                  </ul>
                </div>
                <div className="border-2 border-kin p-8 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-kin text-sumi px-4 py-1 text-xs uppercase tracking-wider">
                    Recommandé
                  </div>
                  <div className="text-5xl font-light text-kin mb-4">7</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-6">85€</div>
                  <ul className="text-sm text-washi/70 text-left space-y-2">
                    <li>• Amuse-bouche</li>
                    <li>• Zensai (entrée)</li>
                    <li>• Sashimi</li>
                    <li>• Plat principal</li>
                    <li>• Sushi & Maki</li>
                    <li>• Miso & Riz</li>
                    <li>• Dessert</li>
                  </ul>
                </div>
                <div className="border border-washi/20 p-8">
                  <div className="text-5xl font-light text-kin mb-4">9</div>
                  <div className="text-sm uppercase tracking-wider mb-4 text-washi/70">
                    Services
                  </div>
                  <div className="text-3xl font-light mb-6">120€</div>
                  <ul className="text-sm text-washi/70 text-left space-y-2">
                    <li>• Expérience kaiseki complète</li>
                    <li>• Produits d&apos;exception</li>
                    <li>• 9 services élaborés</li>
                    <li>• Présentation raffinée</li>
                  </ul>
                </div>
              </div>

              <div className="bg-washi/10 p-6 mb-8 text-left max-w-2xl mx-auto">
                <h3 className="text-kin font-noto-serif mb-4">Informations importantes</h3>
                <ul className="text-sm text-washi/80 space-y-2">
                  <li>• Réservation obligatoire 48h à l&apos;avance</li>
                  <li>• Allergies et restrictions à signaler lors de la réservation</li>
                  <li>• Accord saké premium disponible : +25€ / +35€ / +50€</li>
                  <li>• Durée estimée : 1h30 / 2h / 2h30</li>
                  <li>• Annulation gratuite jusqu&apos;à 48h avant (sinon caution 30€/pers conservée)</li>
                </ul>
              </div>

              <a href="/reservation" className="btn-accent">
                Réserver un Omakase
              </a>
            </div>
          </div>
        </section>

        {/* Boissons - Note */}
        <section className="section-spacing bg-washi">
          <div className="container-zen text-center">
            <h2 className="text-sumi mb-4">
              Boissons<br />
              <span className="text-3xl text-kin font-noto-sans">飲み物</span>
            </h2>
            <div className="divider-zen" />
            <p className="text-sumi/80 max-w-2xl mx-auto mb-8">
              Découvrez notre sélection de sakés premium, bières japonaises, thés et whiskies.
              Carte détaillée disponible au restaurant.
            </p>
            <div className="inline-block bg-kin/10 p-6 text-left">
              <h3 className="font-noto-serif text-lg mb-3 text-sumi">Suggestions du sommelier</h3>
              <ul className="text-sm text-sumi/80 space-y-2">
                <li>• Saké Junmai Daiginjo Dassai 39 - 12€ (verre) / 65€ (bouteille)</li>
                <li>• Saké Nigori Sayuri - 8€ (verre) / 45€ (bouteille)</li>
                <li>• Bière Asahi Super Dry - 6€</li>
                <li>• Thé vert Sencha - 4€</li>
                <li>• Whisky Japonais Nikka Coffey Grain - 14€</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Note de bas de page légale */}
        <section className="bg-ishi/10 py-8">
          <div className="container-zen">
            <div className="text-xs text-sumi/60 space-y-1 text-center">
              <p>Prix TTC - Service 15% non inclus (à votre convenance)</p>
              <p>Tous nos prix sont indiqués en euros, taxes et service compris.</p>
              <p>Liste complète des allergènes disponible sur demande auprès de notre personnel.</p>
              <p>Les photos sont non contractuelles. La composition des plats peut varier selon les arrivages.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
