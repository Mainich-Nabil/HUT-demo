"use client"
import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle'|'sent'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // For demo purposes we don't send anything to a backend
    setTimeout(() => setStatus('sent'), 600)
  }

  if (status === 'sent') {
    return (
      <div className="card p-6 hover:-translate-y-1 transition-transform">
        <h4 className="font-semibold">Message envoyé</h4>
        <p className="muted mt-2">Merci — nous reviendrons vers vous rapidement.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6">
      <h4 className="font-semibold">Envoyer un message</h4>
      <div className="mt-4">
        <label className="text-sm muted">Nom</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" />
      </div>
      <div className="mt-4">
        <label className="text-sm muted">Email</label>
        <input name="email" value={form.email} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" />
      </div>
      <div className="mt-4">
        <label className="text-sm muted">Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md h-28" />
      </div>
      <div className="mt-4 flex justify-end">
        <button type="submit" className="px-4 py-2 bg-hutBlue text-white rounded-md">Envoyer</button>
      </div>
    </form>
  )
}
