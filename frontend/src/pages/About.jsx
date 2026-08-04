import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { staff, hours } from '../data/services.js'

export default function About() {
  return (
    <div>
      <PageHeader title="About Us" subtitle="The story behind your sanctuary of calm." />

      {/* Our Story */}
      <section className="section-pad bg-surface">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-lg items-center">
          <div className="rounded-lg overflow-hidden shadow-card aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80"
              alt="Lumière lounge interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-label-md text-primary mb-2 uppercase tracking-[1px]">Our Story</p>
            <h2 className="text-headline-md text-on-surface mb-md">
              The Essence of Radiant Tranquility
            </h2>
            <p className="text-body-md text-on-surface-variant mb-md">
              Lumière was born from a simple belief: that self-care should feel like an
              escape, not an errand. We created a space where classical elegance meets
              modern wellness — every detail chosen to soothe the senses.
            </p>
            <p className="text-body-md text-on-surface-variant mb-lg">
              From our carefully curated treatments to our ethically sourced products,
              we are devoted to revealing your natural radiance in an atmosphere of
              complete serenity.
            </p>
            <Link to="/services" className="btn-primary">Discover Our Philosophy</Link>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="section-pad bg-secondary-container/40">
        <div className="container-max">
          <div className="text-center mb-lg">
            <p className="text-label-md text-primary mb-2 uppercase tracking-[1px]">Our Artisans</p>
            <h2 className="text-headline-md text-on-surface">Meet the Team</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
            {staff.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-[140px] h-[140px] rounded-full mx-auto mb-md border-2 border-outline-variant bg-secondary-container/60 flex items-center justify-center">
                  <span className="text-headline-lg text-primary font-display">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-headline-sm text-on-surface">{member.name}</h3>
                <p className="text-label-md text-primary mb-2">{member.role}</p>
                <p className="text-body-sm text-on-surface-variant px-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="section-pad bg-surface">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div>
            <h2 className="text-headline-md text-on-surface mb-md">Hours &amp; Location</h2>
            <table className="w-full text-body-md">
              <tbody>
                {hours.map((h) => (
                  <tr key={h.day} className="border-b border-outline-variant">
                    <td className="py-sm text-on-surface font-medium">{h.day}</td>
                    <td className="py-sm text-on-surface-variant text-right">{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-body-sm text-on-surface-variant mt-md flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-base">location_on</span>
              Azmi Street, Mina, Tripoli, Lebanon
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-card bg-surface-container h-[300px] flex items-center justify-center">
            <div className="text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-5xl text-primary mb-2 block">map</span>
              <p className="text-body-sm">Map placeholder</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
