export default function About() {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">À propos de HUT</h2>
        <p className="mt-4 muted">Lancé en 2016, HUT est un projet pluridisciplinaire regroupant 14 laboratoires et des partenaires industriels. Il vise à étudier la vie quotidienne au sein d'un appartement intelligent équipé de capteurs IoT.</p>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Historique</h4>
            <p className="muted mt-2">Démarré en mars 2016, le projet a focalisé sur le développement de prototypes, la collecte de données, et des analyses comportementales pluriannuelles.</p>
          </div>

          <div className="card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Témoignages</h4>
            <p className="muted mt-2">«Une avancée majeure pour comprendre l'impact des technologies sur le quotidien.» — Dr. Dupont</p>
          </div>
        </div>
      </div>
    </section>
  )
}
