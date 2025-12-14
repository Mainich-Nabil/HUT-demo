export default function Offers() {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Offres d'expérimentation</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Étude courte</h4>
            <p className="muted mt-2">Protocole de 1 à 2 semaines pour tester des scénarios spécifiques.</p>
          </div>
          <div className="card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Étude longitudinale</h4>
            <p className="muted mt-2">Suivi sur plusieurs mois pour analyser comportements et adaptations.</p>
          </div>
          <div className="card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Tests technologiques</h4>
            <p className="muted mt-2">Intégration et évaluation de capteurs IoT et services associés.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
