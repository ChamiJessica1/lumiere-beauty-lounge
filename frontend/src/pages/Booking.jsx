import { useState, useMemo, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { categories, timeSlots } from '../data/services.js'
import { useServices } from '../hooks/useServices.js'
import { createBooking } from '../services/api.js'

const steps = ['Category', 'Service', 'Date & Time', 'Confirm']

export default function Booking() {
  const location = useLocation()
  const { services, loading: servicesLoading } = useServices()
  const [step, setStep] = useState(0)
  const [category, setCategory] = useState(null)
  const [service, setService] = useState(null)
  const [date, setDate] = useState(null)
  const [slot, setSlot] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // If arriving from a "Book This" click on the Services page, preselect.
  useEffect(() => {
    const pre = location.state?.serviceId
    if (pre && services.length) {
      const s = services.find((x) => x.id === pre)
      if (s) {
        setCategory(s.category)
        setService(s)
        setStep(2)
      }
    }
  }, [location.state, services])

  const filteredServices = useMemo(
    () => services.filter((s) => s.category === category),
    [category]
  )

  // Build the current month's calendar grid.
  const calendar = useMemo(() => {
    const today = new Date()
    const year = today.getFullYear()
    const month = today.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const cells = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) {
      const cellDate = new Date(year, month, d)
      const isPast = cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())
      cells.push({ day: d, date: cellDate, isPast })
    }
    return { cells, monthLabel: today.toLocaleString('default', { month: 'long', year: 'numeric' }) }
  }, [])

  const canNext =
    (step === 0 && category) ||
    (step === 1 && service) ||
    (step === 2 && date && slot)

  const goNext = () => {
    if (step < 3 && canNext) setStep(step + 1)
  }
  const goBack = () => {
    if (step > 0) setStep(step - 1)
  }

  const reset = () => {
    setStep(0); setCategory(null); setService(null)
    setDate(null); setSlot(null); setConfirmed(false)
  }

  const fmtDate = (d) =>
    d ? d.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' }) : ''

  const toISODate = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  const handleConfirm = async () => {
    setSubmitError('')
    setSubmitting(true)
    try {
      await createBooking(
        { service_id: service.id, booking_date: toISODate(date), booking_time: slot }
      )
      setConfirmed(true)
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  /* ---------- Confirmation screen ---------- */
  if (confirmed) {
    return (
      <div className="pt-[120px] pb-xl min-h-[80vh] bg-surface flex items-center">
        <div className="container-max px-margin-mobile md:px-8 w-full">
          <div className="max-w-md mx-auto text-center bg-surface-container-lowest rounded-lg shadow-card p-lg">
            <div className="w-20 h-20 rounded-full bg-tertiary-container/50 text-tertiary flex items-center justify-center mx-auto mb-md">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <h1 className="text-headline-md text-on-surface mb-sm">Booking Confirmed!</h1>
            <p className="text-body-md text-on-surface-variant mb-md">
              We can't wait to welcome you. A confirmation has been sent to your email.
            </p>
            <div className="text-left bg-surface-container rounded-md p-md mb-md space-y-2">
              <SummaryRow label="Service" value={service?.name} />
              <SummaryRow label="Date" value={fmtDate(date)} />
              <SummaryRow label="Time" value={slot} />
              <SummaryRow label="Duration" value={`${service?.duration} min`} />
              <SummaryRow label="Total" value={`$${service?.price}`} highlight />
            </div>
            <button onClick={reset} className="btn-outline w-full">Book Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface min-h-screen">
      {/* Header + step indicator */}
      <section className="bg-secondary-container/50 pt-[120px] pb-lg">
        <div className="container-max px-margin-mobile md:px-8">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-md text-on-surface text-center mb-lg">
            Book an Appointment
          </h1>
          {/* Step indicator */}
          <div className="flex items-center justify-center max-w-2xl mx-auto">
            {steps.map((label, i) => (
              <div key={label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-body-sm font-medium transition-colors
                      ${i < step ? 'bg-primary text-on-primary'
                        : i === step ? 'bg-primary text-on-primary ring-4 ring-primary/20'
                        : 'bg-surface border border-outline-variant text-on-surface-variant'}`}
                  >
                    {i < step
                      ? <span className="material-symbols-outlined text-base">check</span>
                      : i + 1}
                  </div>
                  <span className={`mt-1 text-caption hidden sm:block ${i === step ? 'text-primary font-medium' : 'text-on-surface-variant'}`}>
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-[1px] flex-1 mx-2 ${i < step ? 'bg-primary' : 'bg-outline-variant'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body: main column + summary */}
      <section className="section-pad">
        <div className="container-max grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {/* Main selection area */}
          <div className="lg:col-span-2">
            {/* STEP 1 — Category */}
            {step === 0 && (
              <div>
                <h2 className="text-headline-sm text-on-surface mb-md">Choose a Category</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-md">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setCategory(c.id); setService(null) }}
                      className={`flex flex-col items-center gap-2 p-md rounded-lg border-2 transition-all
                        ${category === c.id
                          ? 'border-primary bg-secondary-container/40'
                          : 'border-outline-variant bg-surface-container-lowest hover:border-primary/50'}`}
                    >
                      <span className="material-symbols-outlined text-3xl text-primary">{c.icon}</span>
                      <span className="text-label-md text-on-surface">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2 — Service */}
            {step === 1 && (
              <div>
                <h2 className="text-headline-sm text-on-surface mb-md">Select a Treatment</h2>
                {servicesLoading && (
                  <p className="text-body-sm text-on-surface-variant">Loading treatments…</p>
                )}
                <div className="flex flex-col gap-md">
                  {filteredServices.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setService(s)}
                      className={`flex items-center gap-md p-sm rounded-lg border-2 text-left transition-all
                        ${service?.id === s.id
                          ? 'border-primary bg-secondary-container/40'
                          : 'border-outline-variant bg-surface-container-lowest hover:border-primary/50'}`}
                    >
                      <img src={s.image} alt={s.name} className="w-20 h-20 rounded-md object-cover" />
                      <div className="flex-1">
                        <h3 className="text-headline-sm text-on-surface">{s.name}</h3>
                        <p className="text-body-sm text-on-surface-variant">{s.description}</p>
                        <div className="flex gap-md mt-1 text-body-sm text-on-surface-variant">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">schedule</span>{s.duration} min
                          </span>
                          <span className="text-primary font-semibold">${s.price}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3 — Date & Time */}
            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                {/* Calendar */}
                <div>
                  <h2 className="text-headline-sm text-on-surface mb-md">Select a Date</h2>
                  <div className="bg-surface-container-lowest rounded-lg shadow-card p-md">
                    <p className="text-label-md text-on-surface text-center mb-sm">{calendar.monthLabel}</p>
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['S','M','T','W','T','F','S'].map((d, i) => (
                        <span key={i} className="text-caption text-on-surface-variant py-1">{d}</span>
                      ))}
                      {calendar.cells.map((cell, i) =>
                        cell === null ? (
                          <span key={i} />
                        ) : (
                          <button
                            key={i}
                            disabled={cell.isPast}
                            onClick={() => setDate(cell.date)}
                            className={`aspect-square rounded-full text-body-sm transition-all
                              ${cell.isPast ? 'text-outline-variant cursor-not-allowed'
                                : date && date.getDate() === cell.day
                                  ? 'bg-primary text-on-primary'
                                  : 'text-on-surface hover:bg-secondary-container'}`}
                          >
                            {cell.day}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
                {/* Time slots */}
                <div>
                  <h2 className="text-headline-sm text-on-surface mb-md">Select a Time</h2>
                  <div className="grid grid-cols-2 gap-sm">
                    {timeSlots.map((t) => (
                      <button
                        key={t.time}
                        disabled={!t.available}
                        onClick={() => setSlot(t.time)}
                        className={`h-[44px] rounded-full text-body-sm transition-all border
                          ${!t.available
                            ? 'border-outline-variant text-outline-variant cursor-not-allowed bg-surface-container/50'
                            : slot === t.time
                              ? 'bg-primary text-on-primary border-primary'
                              : 'border-tertiary text-tertiary hover:bg-tertiary-container/30'}`}
                      >
                        {t.time}
                      </button>
                    ))}
                  </div>
                  <p className="text-caption text-on-surface-variant mt-md flex items-center gap-1">
                    <span className="inline-block w-3 h-3 rounded-full border border-tertiary" />
                    Available
                    <span className="inline-block w-3 h-3 rounded-full bg-surface-container border border-outline-variant ml-md" />
                    Unavailable
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4 — Confirm */}
            {step === 3 && (
              <div>
                <h2 className="text-headline-sm text-on-surface mb-md">Review &amp; Confirm</h2>
                <div className="bg-surface-container-lowest rounded-lg shadow-card p-lg space-y-3">
                  <SummaryRow label="Category" value={categories.find(c => c.id === category)?.label} />
                  <SummaryRow label="Service" value={service?.name} />
                  <SummaryRow label="Date" value={fmtDate(date)} />
                  <SummaryRow label="Time" value={slot} />
                  <SummaryRow label="Duration" value={`${service?.duration} min`} />
                  <div className="border-t border-outline-variant pt-3">
                    <SummaryRow label="Total" value={`$${service?.price}`} highlight />
                  </div>
                </div>
                <button
                  onClick={handleConfirm}
                  disabled={submitting}
                  className={`btn-primary w-full mt-md ${submitting ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  {submitting ? 'Confirming…' : 'Confirm Booking'}
                </button>
                {submitError && (
                  <p className="text-body-sm text-red-600 text-center mt-sm">{submitError}</p>
                )}
                <p className="text-caption text-on-surface-variant text-center mt-sm">
                  Free cancellation up to 24 hours before your appointment.
                </p>
              </div>
            )}

            {/* Nav buttons */}
            <div className="flex justify-between mt-lg">
              <button
                onClick={goBack}
                disabled={step === 0}
                className={`btn-outline ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
              >
                Back
              </button>
              {step < 3 && (
                <button
                  onClick={goNext}
                  disabled={!canNext}
                  className={`btn-primary ${!canNext ? 'opacity-40 pointer-events-none' : ''}`}
                >
                  Next Step
                </button>
              )}
            </div>
          </div>

          {/* Live summary sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-surface-container-lowest rounded-lg shadow-card p-md sticky top-[100px]">
              <h3 className="text-headline-sm text-on-surface mb-md">Booking Summary</h3>
              <div className="space-y-3">
                <SummaryRow label="Category"
                  value={category ? categories.find(c => c.id === category)?.label : '—'} />
                <SummaryRow label="Service" value={service?.name || '—'} />
                <SummaryRow label="Date" value={date ? fmtDate(date) : '—'} />
                <SummaryRow label="Time" value={slot || '—'} />
                {service && (
                  <div className="border-t border-outline-variant pt-3">
                    <SummaryRow label="Total" value={`$${service.price}`} highlight />
                  </div>
                )}
              </div>
              <p className="text-caption text-on-surface-variant mt-md">
                Free cancellation up to 24 hours before your scheduled appointment.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function SummaryRow({ label, value, highlight }) {
  return (
    <div className="flex justify-between items-baseline gap-md">
      <span className="text-body-sm text-on-surface-variant">{label}</span>
      <span className={`text-right ${highlight ? 'text-primary font-semibold text-body-lg' : 'text-body-md text-on-surface'}`}>
        {value}
      </span>
    </div>
  )
}
