import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { RESTAURANT_INFO, ROUTES } from '@/lib/constants/restaurant';
import { IMAGES } from '@/lib/images';

export const metadata: Metadata = {
  title: 'À Propos - Murasaki 紫 | Notre Histoire',
  description: 'Découvrez l\'histoire de Murasaki, notre chef Takeshi Yamamoto et notre philosophie de la gastronomie japonaise kaiseki à Paris.',
  openGraph: {
    title: 'À Propos - Murasaki 紫',
    description: 'L\'histoire et la philosophie de notre restaurant kaiseki',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-washi">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] bg-sumi">
        <div className="absolute inset-0 bg-gradient-to-b from-sumi/50 to-sumi/80 z-10" />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center relative z-20 text-center">
          <h1 className="font-noto-serif text-4xl md:text-6xl text-washi mb-4">
            Notre Histoire
            <span className="block text-2xl md:text-3xl mt-2 text-kin">私たちの物語</span>
          </h1>
          <p className="text-washi/80 text-lg md:text-xl max-w-2xl">
            L'art de la gastronomie japonaise au cœur de Paris
          </p>
        </div>
      </section>

      {/* Restaurant Story */}
      <section className="py-20 bg-washi">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-16">
            <h2 className="font-noto-serif text-3xl md:text-4xl text-sumi mb-8 text-center">
              L'Essence de Murasaki
              <span className="block text-xl md:text-2xl mt-2 text-kin">紫の本質</span>
            </h2>
            <div className="prose prose-lg max-w-none text-sumi/80 space-y-6">
              <p className="text-lg leading-relaxed">
                Murasaki (紫), qui signifie "pourpre" en japonais, est une couleur historiquement associée à la noblesse,
                à l'élégance et au raffinement dans la culture japonaise. Ce nom incarne notre vision : offrir une expérience
                gastronomique d'exception qui honore les traditions culinaires ancestrales du Japon.
              </p>
              <p className="text-lg leading-relaxed">
                Niché au cœur de Paris, notre restaurant est né d'une passion profonde pour la cuisine kaiseki, cet art
                culinaire japonais qui célèbre la beauté de la simplicité et l'harmonie des saisons. Chaque plat est une
                oeuvre d'art éphémère, créée avec respect pour les ingrédients et attention aux moindres détails.
              </p>
              <p className="text-lg leading-relaxed">
                Notre philosophie repose sur trois piliers fondamentaux de l'esthétique japonaise :
                <strong className="text-sumi"> Ma</strong> (間, l'espace et l'harmonie),
                <strong className="text-sumi"> Kanso</strong> (簡素, la simplicité élégante) et
                <strong className="text-sumi"> Wabi-Sabi</strong> (侘寂, la beauté de l'imperfection naturelle).
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-zen">
              <div className="text-4xl mb-4 text-center">🍃</div>
              <h3 className="font-noto-serif text-xl text-sumi mb-3 text-center">Saisonnalité</h3>
              <p className="text-sumi/70 text-center">
                Nous célébrons les quatre saisons à travers nos ingrédients, sélectionnés au plus près de leur terroir.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-zen">
              <div className="text-4xl mb-4 text-center">🎨</div>
              <h3 className="font-noto-serif text-xl text-sumi mb-3 text-center">Présentation</h3>
              <p className="text-sumi/70 text-center">
                Chaque assiette est composée avec l'attention d'un artiste, révélant la beauté intrinsèque des produits.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-zen">
              <div className="text-4xl mb-4 text-center">⚖️</div>
              <h3 className="font-noto-serif text-xl text-sumi mb-3 text-center">Équilibre</h3>
              <p className="text-sumi/70 text-center">
                L'harmonie des saveurs, des textures et des couleurs guide chacune de nos créations culinaires.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-noto-serif text-3xl md:text-4xl text-sumi mb-6">
                Notre Chef
                <span className="block text-xl md:text-2xl mt-2 text-kin">シェフ</span>
              </h2>
              <div className="space-y-6 text-sumi/80">
                <div>
                  <h3 className="font-noto-serif text-2xl text-sumi mb-2">
                    {RESTAURANT_INFO.chef.name}
                    <span className="block text-lg text-kin mt-1">{RESTAURANT_INFO.chef.title}</span>
                  </h3>
                </div>
                <p className="text-lg leading-relaxed">
                  Formé pendant {RESTAURANT_INFO.chef.experience}, le Chef Takeshi Yamamoto a perfectionné son art
                  auprès des plus grands maîtres de la gastronomie japonaise. Sa maîtrise de la cuisine kaiseki et
                  du sushi lui a valu une reconnaissance internationale.
                </p>
                <p className="text-lg leading-relaxed">
                  En 2020, il décide de s'installer à Paris pour partager sa passion et son savoir-faire avec les
                  amateurs de cuisine japonaise authentique. Son approche allie respect des traditions ancestrales
                  et créativité contemporaine, offrant une expérience culinaire unique qui sublime chaque ingrédient.
                </p>
                <p className="text-lg leading-relaxed">
                  Chef Yamamoto sélectionne personnellement chaque produit au marché de Rungis et auprès de producteurs
                  locaux français, créant ainsi un pont gastronomique entre le Japon et la France.
                </p>
                <blockquote className="border-l-4 border-kin pl-6 italic text-sumi/90 my-8">
                  "La cuisine kaiseki est une méditation. Chaque geste, chaque coupe, chaque assaisonnement
                  doit être exécuté avec intention et respect. Mon objectif est de créer une expérience qui
                  touche non seulement les papilles, mais aussi l'âme de mes convives."
                  <footer className="text-sm mt-2 not-italic text-kin">— Chef Takeshi Yamamoto</footer>
                </blockquote>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative aspect-[3/4] bg-ishi/10 rounded-lg overflow-hidden shadow-zen">
                <img
                  src={IMAGES.chef.takeshiYamamoto}
                  alt={RESTAURANT_INFO.chef.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-sumi text-washi">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-noto-serif text-3xl md:text-4xl mb-8">
            L'Expérience Murasaki
            <span className="block text-xl md:text-2xl mt-2 text-kin">紫の体験</span>
          </h2>
          <p className="text-washi/80 text-lg leading-relaxed mb-12">
            Chez Murasaki, chaque visite est un voyage sensoriel au Japon. De l'accueil chaleureux à la dernière
            note de saké, nous veillons à ce que chaque détail contribue à créer une expérience mémorable et authentique.
          </p>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-washi/5 p-8 rounded-lg border border-washi/10">
              <h3 className="font-noto-serif text-xl text-kin mb-4">Cadre Authentique</h3>
              <p className="text-washi/70">
                Notre salle à manger allie design épuré et éléments traditionnels japonais. Tables classiques,
                comptoir face au chef, et salons tatami privés créent une ambiance intime et raffinée.
              </p>
            </div>
            <div className="bg-washi/5 p-8 rounded-lg border border-washi/10">
              <h3 className="font-noto-serif text-xl text-kin mb-4">Omakase Excellence</h3>
              <p className="text-washi/70">
                Notre menu omakase ("je vous laisse choisir") change quotidiennement selon les arrivages et
                les saisons, offrant une succession de plats orchestrée par le chef.
              </p>
            </div>
            <div className="bg-washi/5 p-8 rounded-lg border border-washi/10">
              <h3 className="font-noto-serif text-xl text-kin mb-4">Cave à Saké</h3>
              <p className="text-washi/70">
                Nous proposons une sélection exceptionnelle de sakés artisanaux, des junmai classiques aux
                daiginjo rares, soigneusement choisis pour accompagner nos plats.
              </p>
            </div>
            <div className="bg-washi/5 p-8 rounded-lg border border-washi/10">
              <h3 className="font-noto-serif text-xl text-kin mb-4">Service Attentionné</h3>
              <p className="text-washi/70">
                Notre équipe francophone et japonaise assure un service discret et chaleureux, expliquant
                chaque plat et son histoire avec passion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-washi">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-noto-serif text-2xl md:text-3xl text-sumi mb-6">
            Prêt à vivre l'expérience Murasaki ?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={ROUTES.reservation}
              className="btn-primary inline-block"
            >
              Réserver une table
            </Link>
            <Link
              href={ROUTES.menu}
              className="btn-secondary inline-block"
            >
              Découvrir notre carte
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
