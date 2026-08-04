import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface">
      <div className="container-max px-margin-mobile md:px-8 py-xl grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div>
          <h3 className="font-display text-headline-sm mb-md text-inverse-on-surface">Lumière</h3>
          <p className="text-body-sm text-inverse-on-surface/70 max-w-xs">
            Where beauty meets serenity. A premium sanctuary for refined,
            personalized care.
          </p>
        </div>

        <div>
          <p className="text-label-md uppercase tracking-[1px] mb-md text-primary-fixed-dim">
            Quick Links
          </p>
          <ul className="flex flex-col gap-sm text-body-sm text-inverse-on-surface/80">
            <li><Link to="/" className="hover:text-primary-fixed-dim transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary-fixed-dim transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-primary-fixed-dim transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-primary-fixed-dim transition-colors">Contact</Link></li>
            <li><Link to="/booking" className="hover:text-primary-fixed-dim transition-colors">Book an Appointment</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-label-md uppercase tracking-[1px] mb-md text-primary-fixed-dim">
            Visit Us
          </p>
          <ul className="flex flex-col gap-sm text-body-sm text-inverse-on-surface/80">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary-fixed-dim">location_on</span>
              Azmi Street, Mina, Tripoli, Lebanon
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary-fixed-dim">call</span>
              +961 6 443 210
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary-fixed-dim">mail</span>
              hello@lumierebeauty.com.lb
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-inverse-on-surface/10">
        <div className="container-max px-margin-mobile md:px-8 py-md text-caption text-inverse-on-surface/60 text-center">
          © {new Date().getFullYear()} Lumière Beauty Lounge. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
