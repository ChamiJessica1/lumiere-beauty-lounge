import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) return
    setError('')
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      const dest = user.role === 'admin' ? '/admin' : location.state?.from?.pathname || '/'
      navigate(dest, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader title="Welcome Back" subtitle="Log in to book your next appointment." />
      <section className="section-pad bg-surface">
        <div className="container-max max-w-md">
          <form onSubmit={handleSubmit}
            className="bg-surface-container-lowest rounded-lg shadow-card p-lg flex flex-col gap-md">
            <div>
              <label className="text-label-md text-on-surface block mb-2">Email</label>
              <input name="email" type="email" value={form.email} onChange={update}
                className="input-field" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-label-md text-on-surface block mb-2">Password</label>
              <input name="password" type="password" value={form.password} onChange={update}
                className="input-field" placeholder="••••••••" />
            </div>
            {error && <p className="text-body-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary self-start">
              {loading ? 'Logging in…' : 'Log In'}
            </button>
            <p className="text-body-sm text-on-surface-variant">
              Don't have an account? <Link to="/signup" className="text-primary font-semibold">Sign Up</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}
