import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categories } from '../data/services.js'
import { useAuth } from '../context/AuthContext.jsx'
import { STATUS_STYLES } from '../constants/bookingStatus.js'
import {
  getAllBookingsAdmin,
  updateBookingStatusAdmin,
  getServices,
  createService,
  updateService,
  deleteService,
} from '../services/api.js'

const emptyForm = { id: '', name: '', category: 'face', description: '', duration: '', price: '', image: '' }
const STATUS_OPTIONS = ['pending', 'confirmed', 'completed', 'cancelled']

export default function Admin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const [bookings, setBookings] = useState([])
  const [bookingsLoading, setBookingsLoading] = useState(true)
  const [bookingsError, setBookingsError] = useState('')
  const [statusBusyId, setStatusBusyId] = useState(null)

  const [services, setServices] = useState([])
  const [servicesLoading, setServicesLoading] = useState(true)
  const [servicesError, setServicesError] = useState('')

  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState(null) // null = not editing, 'new' = creating
  const [form, setForm] = useState(emptyForm)

  const loadBookings = useCallback(async () => {
    setBookingsLoading(true)
    setBookingsError('')
    try {
      setBookings(await getAllBookingsAdmin())
    } catch (err) {
      setBookingsError(err.message)
    } finally {
      setBookingsLoading(false)
    }
  }, [])

  const handleStatusChange = async (id, status) => {
    setStatusBusyId(id)
    setBookingsError('')
    try {
      await updateBookingStatusAdmin(id, status)
      await loadBookings()
    } catch (err) {
      setBookingsError(err.message)
    } finally {
      setStatusBusyId(null)
    }
  }

  const loadServices = useCallback(async () => {
    setServicesLoading(true)
    setServicesError('')
    try {
      setServices(await getServices())
    } catch (err) {
      setServicesError(err.message)
    } finally {
      setServicesLoading(false)
    }
  }, [])

  useEffect(() => { loadBookings() }, [loadBookings])
  useEffect(() => { loadServices() }, [loadServices])

  const startCreate = () => {
    setEditingId('new')
    setForm(emptyForm)
    setFormError('')
  }

  const startEdit = (s) => {
    setEditingId(s.id)
    setForm({
      id: s.id,
      name: s.name,
      category: s.category,
      description: s.description,
      duration: s.duration,
      price: s.price,
      image: s.image || '',
    })
    setFormError('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
  }

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSaving(true)
    try {
      const payload = {
        name: form.name,
        category: form.category,
        description: form.description,
        duration: Number(form.duration),
        price: Number(form.price),
        image: form.image,
      }
      if (editingId === 'new') {
        await createService({ id: form.id, ...payload })
      } else {
        await updateService(editingId, payload)
      }
      await loadServices()
      cancelEdit()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service? This cannot be undone.')) return
    setFormError('')
    try {
      await deleteService(id)
      await loadServices()
    } catch (err) {
      setFormError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Standalone admin top bar — intentionally not the site Navbar/Footer */}
      <header className="bg-inverse-surface text-inverse-on-surface">
        <div className="container-max px-margin-mobile md:px-8 h-[72px] flex items-center justify-between">
          <div>
            <p className="font-display text-headline-sm">Lumière Admin</p>
            <p className="text-caption text-inverse-on-surface/70">{user?.name}</p>
          </div>
          <div className="flex items-center gap-md">
            <Link to="/" className="text-label-md text-inverse-on-surface/80 hover:text-inverse-on-surface">
              View Site
            </Link>
            <button onClick={handleLogout} className="text-label-md text-inverse-on-surface/80 hover:text-inverse-on-surface">
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="section-pad bg-surface">
        <div className="container-max max-w-4xl">
          {/* All bookings */}
          <div className="mb-xl">
            <h2 className="text-headline-sm text-on-surface mb-md">All Bookings</h2>
            {bookingsLoading && <p className="text-body-sm text-on-surface-variant">Loading…</p>}
            {bookingsError && <p className="text-body-sm text-red-600">{bookingsError}</p>}
            {!bookingsLoading && !bookingsError && (
              <div className="overflow-x-auto bg-surface-container-lowest rounded-lg shadow-card">
                <table className="w-full text-body-sm">
                  <thead>
                    <tr className="text-left text-caption text-on-surface-variant uppercase tracking-[0.5px] border-b border-outline-variant">
                      <th className="p-sm">User</th>
                      <th className="p-sm">Service</th>
                      <th className="p-sm">Date</th>
                      <th className="p-sm">Time</th>
                      <th className="p-sm">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id} className="border-b border-outline-variant last:border-0">
                        <td className="p-sm">
                          <div className="text-on-surface">{b.user_name}</div>
                          <div className="text-caption text-on-surface-variant">{b.user_email}</div>
                        </td>
                        <td className="p-sm text-on-surface">{b.service_name}</td>
                        <td className="p-sm text-on-surface-variant">{b.booking_date?.slice(0, 10)}</td>
                        <td className="p-sm text-on-surface-variant">{b.booking_time}</td>
                        <td className="p-sm">
                          <select
                            value={b.status}
                            disabled={statusBusyId === b.id}
                            onChange={(e) => handleStatusChange(b.id, e.target.value)}
                            className={`text-caption pl-2 pr-6 py-1 rounded-full capitalize border-0 cursor-pointer
                              ${STATUS_STYLES[b.status] || STATUS_STYLES.pending}`}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {bookings.length === 0 && (
                  <p className="text-body-sm text-on-surface-variant p-md">No bookings yet.</p>
                )}
              </div>
            )}
          </div>

          {/* Manage services */}
          <div>
            <div className="flex items-center justify-between mb-md">
              <h2 className="text-headline-sm text-on-surface">Manage Services</h2>
              {editingId === null && (
                <button onClick={startCreate} className="btn-primary h-[40px] px-4 text-label-md">
                  Add Service
                </button>
              )}
            </div>

            {editingId !== null && (
              <form onSubmit={handleSubmit}
                className="bg-surface-container-lowest rounded-lg shadow-card p-lg mb-md flex flex-col gap-md">
                <h3 className="text-headline-sm text-on-surface">
                  {editingId === 'new' ? 'New Service' : `Edit "${form.name}"`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {editingId === 'new' && (
                    <div>
                      <label className="text-label-md text-on-surface block mb-2">
                        ID (slug, e.g. "hot-stone")
                      </label>
                      <input name="id" value={form.id} onChange={update} className="input-field" required />
                    </div>
                  )}
                  <div>
                    <label className="text-label-md text-on-surface block mb-2">Name</label>
                    <input name="name" value={form.name} onChange={update} className="input-field" required />
                  </div>
                  <div>
                    <label className="text-label-md text-on-surface block mb-2">Category</label>
                    <select name="category" value={form.category} onChange={update} className="input-field">
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-label-md text-on-surface block mb-2">Duration (min)</label>
                    <input name="duration" type="number" min="1" value={form.duration} onChange={update} className="input-field" required />
                  </div>
                  <div>
                    <label className="text-label-md text-on-surface block mb-2">Price ($)</label>
                    <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={update} className="input-field" required />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-label-md text-on-surface block mb-2">Image URL</label>
                    <input name="image" value={form.image} onChange={update} className="input-field" placeholder="https://…" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-label-md text-on-surface block mb-2">Description</label>
                    <textarea name="description" value={form.description} onChange={update}
                      rows={3} className="input-field !h-auto py-md resize-none" required />
                  </div>
                </div>
                {formError && <p className="text-body-sm text-red-600">{formError}</p>}
                <div className="flex gap-sm">
                  <button type="submit" disabled={saving} className="btn-primary h-[44px] px-6">
                    {saving ? 'Saving…' : 'Save'}
                  </button>
                  <button type="button" onClick={cancelEdit} className="btn-outline h-[44px] px-6">
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {formError && editingId === null && (
              <p className="text-body-sm text-red-600 mb-md">{formError}</p>
            )}

            {servicesLoading && <p className="text-body-sm text-on-surface-variant">Loading…</p>}
            {servicesError && <p className="text-body-sm text-red-600">{servicesError}</p>}
            {!servicesLoading && !servicesError && (
              <div className="flex flex-col gap-sm">
                {services.map((s) => (
                  <div key={s.id} className="bg-surface-container-lowest rounded-lg shadow-card p-md flex items-center justify-between gap-md">
                    <div>
                      <h3 className="text-body-md text-on-surface font-semibold">{s.name}</h3>
                      <p className="text-caption text-on-surface-variant capitalize">
                        {s.category} · {s.duration} min · ${s.price}
                      </p>
                    </div>
                    <div className="flex gap-sm shrink-0">
                      <button onClick={() => startEdit(s)} className="btn-outline h-[36px] px-3 text-label-md">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="h-[36px] px-3 rounded-full text-label-md text-red-600 border border-red-200 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
