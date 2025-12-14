import Image from 'next/image'

export default function Partners() {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Partenaires</h2>
        <p className="muted mt-2">Consortium de 14 laboratoires et partenaires industriels.</p>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          <div className="p-4 card flex items-center justify-center hover:scale-105 transition-transform"><img src="/partners/ibm.svg" alt="IBM" /></div>
          <div className="p-4 card flex items-center justify-center hover:scale-105 transition-transform"><img src="/partners/erdf.svg" alt="ERDF" /></div>
          <div className="p-4 card flex items-center justify-center hover:scale-105 transition-transform"><img src="/partners/univ-montpellier.svg" alt="Université" /></div>
          <div className="p-4 card flex items-center justify-center hover:scale-105 transition-transform"><img src="/partners/partner-placeholder.svg" alt="Partenaire" /></div>
        </div>

        <div className="mt-12 card p-6">
          <h4 className="font-semibold">Devenir partenaire</h4>
          <p className="muted mt-2">Contactez notre bureau des partenariats pour étudier une collaboration.</p>
        </div>
      </div>
    </section>
  )
}
