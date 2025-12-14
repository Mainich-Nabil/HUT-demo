import Link from 'next/link'
import Image from 'next/image'

function Hero() {
  return (
    <section className="hero-pattern parallax py-20" style={{ backgroundColor: '#f2faff' }}>
      <div className="container flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="font-heading text-4xl md:text-5xl text-hutBlue leading-tight">HUT — Étudier le comportement humain dans un appartement intelligent</h1>
          <p className="mt-4 text-lg muted">Projet interdisciplinaire lancé en 2016 par l'Université de Montpellier et ses partenaires pour mieux comprendre la vie quotidienne en environnement IoT.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/partners" className="px-4 py-2 rounded-md bg-hutBlue text-white">Devenir partenaire</Link>
            <Link href="/about" className="px-4 py-2 rounded-md border">En savoir plus</Link>
          </div>
          <div className="mt-6 flex gap-4">
            <a href="#" className="text-hutLightBlue">Twitter</a>
            <a href="#" className="text-hutLightBlue">LinkedIn</a>
          </div>
        </div>

        <div className="md:w-1/2">
            <div className="relative w-full h-64 md:h-80 card overflow-hidden">
            <Image src="/assets/hero-apartment.svg" alt="Appartement HUT" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="py-12">
        <div className="container grid md:grid-cols-3 gap-6">
          <div className="card p-6 scroll-reveal in-view hover:-translate-y-1 transition-transform">
            <h3 className="font-semibold text-hutBlue">Objectifs scientifiques</h3>
            <p className="mt-2 muted">Analyser comportements, interactions sociales, et confort via capteurs, tout en respectant l'éthique et la confidentialité.</p>
          </div>

          <div className="card p-6 scroll-reveal hover:-translate-y-1 transition-transform">
            <h3 className="font-semibold text-hutBlue">Expérimentations</h3>
            <p className="mt-2 muted">Expériences contrôlées, études longitudinales et cas d'usage appliqués aux services publics et industriels.</p>
          </div>

          <div className="card p-6 scroll-reveal hover:-translate-y-1 transition-transform">
            <h3 className="font-semibold text-hutBlue">Résultats</h3>
            <p className="mt-2 muted">Publications, rapports et data summaries accessibles pour la communauté scientifique.</p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container md:flex items-center gap-8">
          <div className="md:w-1/2">
            <h3 className="font-semibold text-hutBlue">Vidéo de présentation</h3>
            <p className="muted mt-2">Présentation courte du projet et des objectifs scientifiques.</p>
            <div className="mt-4 aspect-video w-full card overflow-hidden">
              <iframe className="w-full h-full" src="https://youtu.be/iH2PvKNdEpI" title="HUT présentation" frameBorder="0" allowFullScreen></iframe>
            </div>
          </div>

          <div className="md:w-1/2 mt-6 md:mt-0">
            <h4 className="font-semibold">Partenaires clés</h4>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <img src="/partners/ibm.svg" alt="IBM" className="h-12 object-contain" />
              <img src="/partners/erdf.svg" alt="ERDF" className="h-12 object-contain" />
              <img src="/partners/univ-montpellier.svg" alt="Université Montpellier" className="h-12 object-contain" />
              <img src="/partners/partner-placeholder.svg" alt="Partenaire" className="h-12 object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <h3 className="font-semibold text-hutBlue">Dernières actualités</h3>
          <ul className="mt-4 space-y-3">
            <li className="card p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">Conférence sur l'éthique des données — Juin 2025</div>
                <div className="muted text-sm">Université de Montpellier</div>
              </div>
              <a href="/news" className="text-hutBlue">En savoir</a>
            </li>
            <li className="card p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">Publication: Comportements domestiques et IoT</div>
                <div className="muted text-sm">Journal of Ambient Studies</div>
              </div>
              <a href="/publications" className="text-hutBlue">Voir</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
