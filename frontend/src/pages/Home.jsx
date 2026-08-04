import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import { useServices } from '../hooks/useServices.js'

const perks = [
  { icon: 'workspace_premium', title: 'Expert Therapists', text: 'Certified artisans with years of dedicated experience.' },
  { icon: 'diamond', title: 'Premium Products', text: 'Only the finest, ethically sourced ingredients.' },
  { icon: 'self_improvement', title: 'Relaxing Ambiance', text: 'A tranquil sanctuary designed for total calm.' },
  { icon: 'event_available', title: 'Easy Booking', text: 'Reserve your ritual online in just a few taps.' },
]

const testimonials = [
  { quote: 'An absolute haven. I left feeling completely renewed — the attention to detail is unmatched.', name: 'Amelia R.' },
  { quote: 'The most luxurious facial I have ever experienced. Layal is a true artist.', name: 'Clara M.' },
  { quote: 'From the ambiance to the service, every moment felt intentional and calming.', name: 'Yara K.' },
]

export default function Home() {
  const { services, loading } = useServices()
  const featured = services.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-[80px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-surface-bright/95 via-surface-bright/50 to-transparent z-10" />
          <img
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1600&q=80"
            alt="Serene luxury spa interior"
          />
        </div>
        <div className="relative z-20 w-full container-max px-margin-mobile md:px-8">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="text-label-md text-primary tracking-[2px] uppercase mb-md">
              Welcome to Lumière
            </p>
            <h1 className="text-headline-lg-mobile md:text-headline-lg text-on-surface mb-md">
              Where beauty meets serenity
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-lg">
              Indulge in a world of refined tranquility. Our expert therapists blend
              classical techniques with modern innovation to reveal your natural radiance.
            </p>
            <div className="flex flex-wrap gap-md">
              <Link to="/booking" className="btn-primary">Book Appointment</Link>
              <Link to="/services" className="btn-secondary">View Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section-pad bg-surface">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-lg">
            <div>
              <p className="text-label-md text-primary mb-2 uppercase tracking-[1px]">
                Curated Collections
              </p>
              <h2 className="text-headline-md text-on-surface">Signature Treatments</h2>
            </div>
            <Link to="/services" className="mt-md md:mt-0 text-label-md text-primary hover:underline">
              Explore All Services →
            </Link>
          </div>
          {loading ? (
            <p className="text-center text-on-surface-variant py-lg">Loading services…</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {featured.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-pad bg-secondary-container/40">
        <div className="container-max">
          <div className="text-center mb-lg">
            <h2 className="text-headline-md text-on-surface">Why Choose Lumière</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {perks.map((p) => (
              <div key={p.title} className="text-center px-md">
                <div className="w-16 h-16 rounded-full bg-primary-container/40 text-primary flex items-center justify-center mx-auto mb-md">
                  <span className="material-symbols-outlined text-3xl">{p.icon}</span>
                </div>
                <h3 className="text-headline-sm text-on-surface mb-2">{p.title}</h3>
                <p className="text-body-sm text-on-surface-variant">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-pad bg-surface">
        <div className="container-max">
          <div className="text-center mb-lg">
            <p className="text-label-md text-primary mb-2 uppercase tracking-[1px]">Kind Words</p>
            <h2 className="text-headline-md text-on-surface">Loved by Our Guests</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-surface-container-lowest rounded-lg p-lg shadow-card">
                <div className="flex gap-1 text-primary-container mb-md">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-body-md text-on-surface-variant italic mb-md">“{t.quote}”</p>
                <p className="text-label-md text-on-surface font-semibold">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-primary text-on-primary py-xl">
        <div className="container-max px-margin-mobile md:px-8 flex flex-col md:flex-row items-center justify-between gap-md text-center md:text-left">
          <div>
            <h2 className="font-display text-headline-md mb-2">Ready to treat yourself?</h2>
            <p className="text-body-md text-on-primary/80">
              Book your ritual today and step into serenity.
            </p>
          </div>
          <Link
            to="/booking"
            className="bg-on-primary text-primary h-[48px] px-lg rounded-full font-body text-label-md
              tracking-[0.3px] font-medium inline-flex items-center hover:opacity-90 active:scale-95 transition-all"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </div>
  )
}
