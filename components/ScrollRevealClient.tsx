"use client"
import { useEffect } from 'react'

export default function ScrollRevealClient() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.scroll-reveal'))
    const obs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('in-view')
      }
    }, { threshold: 0.12 })
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return null
}
