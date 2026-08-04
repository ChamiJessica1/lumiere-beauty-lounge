import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  const linkClass = ({ isActive }) =>
    `text-label-md tracking-[0.3px] transition-colors duration-200 ${
      isActive
        ? 'text-primary font-semibold border-b-2 border-primary'
        : 'text-on-surface-variant hover:text-primary'
    }`

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md shadow-sm h-[80px]">
      <nav className="flex justify-between items-center px-margin-mobile md:px-8 w-full max-w-container-max mx-auto h-full">
        <Link
          to="/"
          className="font-display text-headline-sm text-on-surface tracking-tight font-bold"
        >
          Lumière
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-lg">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-sm">
          {user ? (
            <div className="hidden md:flex items-center gap-md">
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" className={linkClass}>Admin</NavLink>
              )}
              <button onClick={handleLogout} className="text-label-md text-on-surface-variant hover:text-primary">
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-md">
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/signup" className={linkClass}>Sign Up</NavLink>
            </div>
          )}
          <Link to="/booking" className="hidden sm:inline-flex btn-primary h-[44px] px-6">
            Book Now
          </Link>
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-on-surface p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {open ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-margin-mobile py-md flex flex-col gap-md shadow-card">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-body-md py-2 ${isActive ? 'text-primary font-semibold' : 'text-on-surface-variant'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            onClick={() => setOpen(false)}
            className="btn-primary mt-sm"
          >
            Book Now
          </Link>
          {user ? (
            <div className="flex items-center justify-between pt-sm border-t border-outline-variant">
              <div className="flex items-center gap-md">
                <NavLink to="/dashboard" onClick={() => setOpen(false)} className="text-body-md text-on-surface-variant">
                  Dashboard
                </NavLink>
                {user.role === 'admin' && (
                  <NavLink to="/admin" onClick={() => setOpen(false)} className="text-body-md text-on-surface-variant">
                    Admin
                  </NavLink>
                )}
              </div>
              <button onClick={handleLogout} className="text-label-md text-primary font-semibold">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-md pt-sm border-t border-outline-variant">
              <NavLink to="/login" onClick={() => setOpen(false)} className="text-body-md text-on-surface-variant">
                Login
              </NavLink>
              <NavLink to="/signup" onClick={() => setOpen(false)} className="text-body-md text-on-surface-variant">
                Sign Up
              </NavLink>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
