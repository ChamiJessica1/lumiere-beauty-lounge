// Categories + staff/hours/time-slot reference data.
// Actual services now come from the backend API (GET /api/services) —
// see src/hooks/useServices.js. Images use Unsplash (free license).
//
// Pricing: kept in USD rather than converting to LBP. USD is widely quoted
// and accepted for services in Lebanon (including in Tripoli/Beirut salons),
// and it avoids baking in an exchange rate that would go stale immediately.

export const categories = [
  { id: 'face', label: 'Face', icon: 'face_retouching_natural' },
  { id: 'nails', label: 'Nails', icon: 'back_hand' },
  { id: 'body', label: 'Body', icon: 'spa' },
  { id: 'hair', label: 'Hair', icon: 'content_cut' },
]

// No photos — cards render initials instead (see About.jsx).
export const staff = [
  {
    name: 'Layal Haddad',
    role: 'Lead Aesthetician',
    bio: '15+ years experience in luxury skincare and holistic facial therapy.',
  },
  {
    name: 'Elie Sarkis',
    role: 'Master Stylist',
    bio: 'Renowned for precision cutting and avant-garde color techniques.',
  },
  {
    name: 'Maya Fakhoury',
    role: 'Nail Artisan',
    bio: 'Specialist in intricate organic nail art and restorative hand treatments.',
  },
  {
    name: 'Jad Khalil',
    role: 'Body Therapist',
    bio: 'Master of deep tissue therapy and aromatherapy-based rejuvenation.',
  },
]

export const hours = [
  { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

// Time slots for the booking flow. `available: false` renders as disabled.
export const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '1:00 PM', available: false },
  { time: '2:00 PM', available: true },
  { time: '3:00 PM', available: true },
  { time: '4:00 PM', available: true },
  { time: '5:00 PM', available: false },
  { time: '6:00 PM', available: true },
]
