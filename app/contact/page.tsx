import ContactForm from '../../components/ContactForm'

export default function Contact() {
  return (
    <section className="py-16">
      <div className="container md:flex gap-8">
        <div className="md:w-1/2">
          <h2 className="font-heading text-3xl text-hutBlue">Contact</h2>
          <p className="muted mt-2">Pour toute demande liée aux partenariats, expérimentations ou presse, contactez-nous.</p>

          <div className="mt-6 card p-6 hover:-translate-y-1 transition-transform">
            <h4 className="font-semibold">Coordonnées</h4>
            <p className="muted mt-2">HUT Project — Université de Montpellier</p>
            <p className="muted">hut@umontpellier.fr</p>
          </div>
        </div>

        <div className="md:w-1/2 mt-6 md:mt-0">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
