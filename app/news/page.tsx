export default function News() {
  const events = [
    { date: '2025-06-10', title: "Conférence 'Éthique & Données'" },
    { date: '2024-11-02', title: 'Publication majeure sur comportements domestiques' },
  ]

  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Actualités</h2>
        <div className="mt-6 space-y-4">
          {events.map((e) => (
            <div key={e.title} className="card p-4 flex justify-between items-center">
              <div>
                <div className="font-medium">{e.title}</div>
                <div className="muted text-sm">{e.date}</div>
              </div>
              <a href="#" className="text-hutBlue">En savoir</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
