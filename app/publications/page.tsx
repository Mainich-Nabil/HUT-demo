export default function Publications() {
  const pubs = [
    { title: 'Analysis of Human Routines in Smart Apartments', year: 2024 },
    { title: 'Privacy-preserving IoT Data Collection Methods', year: 2023 },
  ]

  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Publications</h2>
        <ul className="mt-6 space-y-3">
          {pubs.map((p) => (
            <li key={p.title} className="card p-4 flex justify-between">
              <div>
                <div className="font-medium">{p.title}</div>
                <div className="muted text-sm">{p.year}</div>
              </div>
              <a href="#" className="text-hutBlue">PDF</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
