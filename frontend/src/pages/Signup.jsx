import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) return
    setError('')
    setLoading(true)
    try {
      await signup(form.name, form.email, form.password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader title="Create an Account" subtitle="Join us to book and manage your appointments." />
      <section className="section-pad bg-surface">
        <div className="container-max max-w-md">
          <form onSubmit={handleSubmit}
            className="bg-surface-container-lowest rounded-lg shadow-card p-lg flex flex-col gap-md">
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
              <label className="text-label-md text-on-surface block mb-2">Password</label>
              <input name="password" type="password" value={form.password} onChange={update}
                className="input-field" placeholder="At least 6 characters" minLength={6} />
            </div>
            {error && <p className="text-body-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary self-start">
              {loading ? 'Creating account…' : 'Sign Up'}
            </button>
            <p className="text-body-sm text-on-surface-variant">
              Already have an account? <Link to="/login" className="text-primary font-semibold">Log In</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}
