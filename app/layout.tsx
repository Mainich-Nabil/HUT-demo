import '../styles/globals.css'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Github } from 'lucide-react'
import ScrollRevealClient from '../components/ScrollRevealClient'

export const metadata = {
  title: 'HUT — Human at Home Project',
  description: 'HUT — Studie du comportement humain dans un appartement intelligent — Université de Montpellier',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased font-body">
        <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-50 border-b">
          <div className="container flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <img src="/logo.svg" alt="HUT" width={44} height={44} />
                <div>
                  <div className="font-heading text-lg text-hutBlue">HUT</div>
                  <div className="text-xs muted">Human at Home ProjecT</div>
                </div>
              </Link>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/about">À propos</Link>
              <Link href="/partners">Partenaires</Link>
              <Link href="/offers">Offres</Link>
              <Link href="/apartment">Appartement</Link>
              <Link href="/publications">Publications</Link>
              <Link href="/news">Actualités</Link>
              <Link href="/contact" className="px-3 py-2 rounded-md border">Contact</Link>
            </nav>

            <div className="flex items-center gap-3">
              <a href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer" className="p-2 rounded-md hover:bg-gray-100">
                <Github size={18} />
              </a>
            </div>
          </div>
        </header>

        <main>{children}</main>
        <ScrollRevealClient />

        <footer className="mt-16 bg-[#f8fafc] border-t py-10">
          <div className="container grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-heading text-hutBlue">HUT</h4>
              <p className="muted">Projet de recherche — Université de Montpellier</p>
            </div>

            <div>
              <h5 className="font-semibold">Contact</h5>
              <p className="muted">hut@umontpellier.fr</p>
              <p className="muted">+33 4 67 00 00 00</p>
            </div>

            <div>
              <h5 className="font-semibold">Réseaux</h5>
              <div className="flex gap-3 mt-2">
                <a href="#" className="text-hutBlue">Twitter</a>
                <a href="#" className="text-hutBlue">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="container mt-8 text-xs muted">© {new Date().getFullYear()} Université de Montpellier — HUT Project • Mentions légales</div>
        </footer>
      </body>
    </html>
  )
}
