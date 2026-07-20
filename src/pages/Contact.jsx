import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { hours } from '../data/services.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    // Frontend-only: simulate a send.
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const info = [
    { icon: 'location_on', label: 'Hamra Street, Beirut, Lebanon' },
    { icon: 'call', label: '+961 3 123 456' },
    { icon: 'mail', label: 'concierge@lumierebeauty.com.lb' },
  ]

  return (
    <div>
      <PageHeader title="Get in Touch" subtitle="We'd love to hear from you." />

      <section className="section-pad bg-surface">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-lg">
          {/* Form */}
          <div className="bg-surface-container-lowest rounded-lg shadow-card p-lg">
            <h2 className="text-headline-sm text-on-surface mb-md">Send a Message</h2>
            <div className="flex flex-col gap-md">
              <div>
                <label className="text-label-md text-on-surface block mb-2">Name</label>
                <input name="name" value={form.name} onChange={update}
                  className="input-field" placeholder="Your name" />
              </div>
              <div>
                <label className="text-label-md text-on-surface block mb-2">Email</label>
                <input name="email" type="email" value={form.email} onChange={update}
                  className="input-field" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-label-md text-on-surface block mb-2">Subject</label>
                <input name="subject" value={form.subject} onChange={update}
                  className="input-field" placeholder="How can we help?" />
              </div>
              <div>
                <label className="text-label-md text-on-surface block mb-2">Message</label>
                <textarea name="message" value={form.message} onChange={update}
                  rows={4}
                  className="input-field !h-auto py-md resize-none" placeholder="Your message..." />
              </div>
              <button onClick={handleSubmit} className="btn-primary self-start">
                Send Message
              </button>
              {sent && (
                <p className="text-tertiary text-body-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  Thank you! Your message has been sent.
                </p>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-md">
            <div className="bg-surface-container-lowest rounded-lg shadow-card p-lg">
              <h2 className="text-headline-sm text-on-surface mb-md">Lounge Information</h2>
              <ul className="flex flex-col gap-md">
                {info.map((i) => (
                  <li key={i.label} className="flex items-center gap-md text-body-md text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary">{i.icon}</span>
                    {i.label}
                  </li>
                ))}
              </ul>
              <div className="mt-lg border-t border-outline-variant pt-md">
                <p className="text-label-md text-on-surface mb-sm uppercase tracking-[1px]">Hours</p>
                <table className="w-full text-body-sm">
                  <tbody>
                    {hours.map((h) => (
                      <tr key={h.day}>
                        <td className="py-1 text-on-surface-variant">{h.day}</td>
                        <td className="py-1 text-on-surface text-right">{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-card bg-surface-container h-[200px] flex items-center justify-center">
              <div className="text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-5xl text-primary mb-2 block">map</span>
                <p className="text-body-sm">Map placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
