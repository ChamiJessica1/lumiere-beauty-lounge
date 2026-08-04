import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { categories } from '../data/services.js'
import { useServices } from '../hooks/useServices.js'

export default function Services() {
  const [active, setActive] = useState('all')
  const navigate = useNavigate()
  const { services, loading, error } = useServices()

  const filters = [{ id: 'all', label: 'All' }, ...categories]
  const visible =
    active === 'all' ? services : services.filter((s) => s.category === active)

  return (
    <div>
      <PageHeader title="Our Services" subtitle="Curated rituals for face, nails, body, and hair." />

      <section className="section-pad bg-surface">
        <div className="container-max">
          {/* Filter chips */}
          <div className="flex flex-wrap gap-sm mb-lg">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-6 h-[44px] rounded-full text-label-md tracking-[0.3px] transition-all
                  ${active === f.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loading && (
            <p className="text-center text-on-surface-variant py-lg">Loading services…</p>
          )}
          {error && (
            <p className="text-center text-red-600 py-lg">{error}</p>
          )}

          {!loading && !error && (
            <>
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {visible.map((s) => (
                  <ServiceCard
                    key={s.id}
                    service={s}
                    actionLabel="Book This"
                    onAction={() => navigate('/booking', { state: { serviceId: s.id } })}
                  />
                ))}
              </div>

              {visible.length === 0 && (
                <p className="text-center text-on-surface-variant py-lg">
                  No services in this category yet.
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-secondary-container/40">
        <div className="container-max text-center">
          <h2 className="text-headline-md text-on-surface mb-sm">Not sure what's right for you?</h2>
          <p className="text-body-md text-on-surface-variant mb-md max-w-lg mx-auto">
            Book a complimentary consultation and let our artisans design your perfect ritual.
          </p>
          <button onClick={() => navigate('/booking')} className="btn-primary">
            Book Consultation
          </button>
        </div>
      </section>
    </div>
  )
}
