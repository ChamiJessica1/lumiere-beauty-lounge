import { useState, useEffect, useCallback } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getMyBookings, cancelBooking, rescheduleBooking, deleteBooking } from '../services/api.js'

const DEADLINE_MS = 24 * 60 * 60 * 1000

// Mirrors the backend's own combineDateTime() parsing so the client's
// upcoming/past split matches exactly what the server will accept.
function combineDateTime(dateStr, timeStr) {
  const datePart = String(dateStr).slice(0, 10)
  const match = String(timeStr).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i)
  if (!match) return new Date(`${datePart}T00:00:00`)
  let [, h, m, ampm] = match
  h = parseInt(h, 10)
  if (ampm) {
    ampm = ampm.toUpperCase()
    if (ampm === 'PM' && h !== 12) h += 12
    if (ampm === 'AM' && h === 12) h = 0
  }
  return new Date(`${datePart}T${String(h).padStart(2, '0')}:${m}:00`)
}

export default function Dashboard() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [rescheduling, setRescheduling] = useState(null) // booking id being rescheduled
  const [rescheduleForm, setRescheduleForm] = useState({ booking_date: '', booking_time: '' })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getMyBookings()
      setBookings(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const now = Date.now()
  const withMeta = bookings.map((b) => {
    const apptTime = combineDateTime(b.booking_date, b.booking_time)
    const msAway = apptTime.getTime() - now
    return {
      ...b,
      isPast: msAway < 0,
      withinDeadline: msAway >= 0 && msAway < DEADLINE_MS,
    }
  })

  const upcoming = withMeta
    .filter((b) => !b.isPast && b.status !== 'cancelled')
    .sort((a, b) => a.booking_date.localeCompare(b.booking_date) || a.booking_time.localeCompare(b.booking_time))
  const past = withMeta
    .filter((b) => b.isPast || b.status === 'cancelled')
    .sort((a, b) => b.booking_date.localeCompare(a.booking_date) || b.booking_time.localeCompare(a.booking_time))

  const runAction = async (id, action) => {
    setActionError('')
    setBusyId(id)
    try {
      await action()
      await load()
      setRescheduling(null)
    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  const handleCancel = (id) => runAction(id, () => cancelBooking(id))
  const handleDelete = (id) => runAction(id, () => deleteBooking(id))
  const handleRescheduleSubmit = (id) =>
    runAction(id, () => rescheduleBooking(id, rescheduleForm))

  const startReschedule = (b) => {
    setRescheduling(b.id)
    setRescheduleForm({ booking_date: b.booking_date, booking_time: b.booking_time })
    setActionError('')
  }

  return (
    <div>
      <PageHeader title="My Bookings" subtitle={user ? `Welcome back, ${user.name}.` : ''} />

      <section className="section-pad bg-surface">
        <div className="container-max max-w-3xl">
          {loading && <p className="text-center text-on-surface-variant py-lg">Loading your bookings…</p>}
          {error && <p className="text-center text-red-600 py-lg">{error}</p>}

          {!loading && !error && (
            <>
              {actionError && (
                <p className="bg-red-50 text-red-600 text-body-sm rounded-md p-sm mb-md">{actionError}</p>
              )}

              <div className="mb-xl">
                <h2 className="text-headline-sm text-on-surface mb-md">Upcoming</h2>
                {upcoming.length === 0 && (
                  <p className="text-body-sm text-on-surface-variant">No upcoming appointments.</p>
                )}
                <div className="flex flex-col gap-md">
                  {upcoming.map((b) => (
                    <div key={b.id} className="bg-surface-container-lowest rounded-lg shadow-card p-md">
                      <BookingRow booking={b} />

                      {rescheduling === b.id ? (
                        <div className="mt-md flex flex-col sm:flex-row gap-sm items-start sm:items-end">
                          <div>
                            <label className="text-caption text-on-surface-variant block mb-1">Date</label>
                            <input
                              type="date"
                              className="input-field"
                              value={rescheduleForm.booking_date?.slice(0, 10) || ''}
                              onChange={(e) => setRescheduleForm({ ...rescheduleForm, booking_date: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="text-caption text-on-surface-variant block mb-1">Time</label>
                            <input
                              type="text"
                              placeholder="e.g. 10:00 AM"
                              className="input-field"
                              value={rescheduleForm.booking_time}
                              onChange={(e) => setRescheduleForm({ ...rescheduleForm, booking_time: e.target.value })}
                            />
                          </div>
                          <div className="flex gap-sm">
                            <button
                              disabled={busyId === b.id}
                              onClick={() => handleRescheduleSubmit(b.id)}
                              className="btn-primary h-[40px] px-4 text-label-md"
                            >
                              {busyId === b.id ? 'Saving…' : 'Save'}
                            </button>
                            <button
                              onClick={() => setRescheduling(null)}
                              className="btn-outline h-[40px] px-4 text-label-md"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-md flex gap-sm">
                          {b.withinDeadline ? (
                            <>
                              <span
                                title="Can't modify within 24 hours of the appointment."
                                className="text-caption text-on-surface-variant italic"
                              >
                                Locked — appointment is within 24 hours
                              </span>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => startReschedule(b)}
                                className="btn-outline h-[40px] px-4 text-label-md"
                              >
                                Reschedule
                              </button>
                              <button
                                disabled={busyId === b.id}
                                onClick={() => handleCancel(b.id)}
                                className="h-[40px] px-4 rounded-full text-label-md text-red-600 border border-red-200 hover:bg-red-50"
                              >
                                {busyId === b.id ? 'Cancelling…' : 'Cancel'}
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-headline-sm text-on-surface mb-md">Past &amp; Cancelled</h2>
                {past.length === 0 && (
                  <p className="text-body-sm text-on-surface-variant">Nothing here yet.</p>
                )}
                <div className="flex flex-col gap-md">
                  {past.map((b) => (
                    <div key={b.id} className="bg-surface-container-lowest rounded-lg shadow-card p-md opacity-80">
                      <BookingRow booking={b} />
                      <div className="mt-md">
                        <button
                          disabled={busyId === b.id}
                          onClick={() => handleDelete(b.id)}
                          className="h-[40px] px-4 rounded-full text-label-md text-red-600 border border-red-200 hover:bg-red-50"
                        >
                          {busyId === b.id ? 'Deleting…' : 'Delete'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

function BookingRow({ booking }) {
  return (
    <div className="flex justify-between items-start gap-md">
      <div>
        <h3 className="text-headline-sm text-on-surface">{booking.service_name}</h3>
        <p className="text-body-sm text-on-surface-variant">
          {booking.booking_date?.slice(0, 10)} at {booking.booking_time} · {booking.duration} min
        </p>
        <p className="text-body-sm text-primary font-semibold mt-1">${booking.price}</p>
      </div>
      <span
        className={`text-caption px-3 py-1 rounded-full capitalize
          ${booking.status === 'cancelled'
            ? 'bg-red-100 text-red-600'
            : booking.status === 'confirmed'
              ? 'bg-tertiary-container/50 text-tertiary'
              : 'bg-secondary-container text-on-secondary-container'}`}
      >
        {booking.status}
      </span>
    </div>
  )
}
