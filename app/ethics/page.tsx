export default function Ethics() {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Éthique</h2>
        <p className="muted mt-2">Le projet est suivi par un comité d'éthique qui garantit confidentialité, anonymisation des données et consentement éclairé des participants.</p>

        <div className="mt-6 card p-6 hover:-translate-y-1 transition-transform">
          <h4 className="font-semibold">Comité d'éthique</h4>
          <ul className="mt-3 ml-4 list-disc muted">
            <li>Représentants universitaires</li>
            <li>Experts en protection des données</li>
            <li>Représentants de la société civile</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
