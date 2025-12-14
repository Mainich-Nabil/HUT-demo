import Image from 'next/image'

export default function Apartment() {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="font-heading text-3xl text-hutBlue">Appartement</h2>
        <p className="muted mt-2">Visite virtuelle et aperçu des capteurs et pièces instrumentées.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="card overflow-hidden">
            <div className="relative h-40"><Image src="/assets/hero-apartment.svg" alt="Salon" fill style={{ objectFit: 'cover' }} /></div>
            <div className="p-4">
              <h4 className="font-semibold">Salon</h4>
              <p className="muted text-sm mt-1">Capteurs de mouvement, température et luminosité.</p>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="relative h-40"><Image src="/assets/hero-apartment.svg" alt="Cuisine" fill style={{ objectFit: 'cover' }} /></div>
            <div className="p-4">
              <h4 className="font-semibold">Cuisine</h4>
              <p className="muted text-sm mt-1">Mesures d'activité et d'utilisation d'appareils.</p>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="relative h-40"><Image src="/assets/hero-apartment.svg" alt="Chambre" fill style={{ objectFit: 'cover' }} /></div>
            <div className="p-4">
              <h4 className="font-semibold">Chambre</h4>
              <p className="muted text-sm mt-1">Étude du repos et du confort.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
