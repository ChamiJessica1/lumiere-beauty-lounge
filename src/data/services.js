// Single source of truth for services + staff.
// Used by Services page, Booking flow, and Home featured section.
// Images use Unsplash (free license). Swap any URL for your own later.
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

export const services = [
  {
    id: 'signature-facial',
    name: 'Signature Facial',
    category: 'face',
    description: 'A deeply restorative facial tailored to your skin’s needs.',
    duration: 60,
    price: 90,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'deep-cleanse',
    name: 'Deep Cleanse',
    category: 'face',
    description: 'Purifying treatment that detoxifies and refreshes the skin.',
    duration: 45,
    price: 70,
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hydra-plump',
    name: 'Hydra-Plump Infusion',
    category: 'face',
    description: 'Intense hydration to restore a plump, dewy glow.',
    duration: 50,
    price: 85,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    category: 'nails',
    description: 'Long-lasting, high-shine gel finish with meticulous care.',
    duration: 45,
    price: 45,
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'luxury-pedicure',
    name: 'Luxury Pedicure',
    category: 'nails',
    description: 'A pampering soak, scrub, and polish for weary feet.',
    duration: 60,
    price: 55,
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'full-body-massage',
    name: 'Full Body Massage',
    category: 'body',
    description: 'A relaxing full-body massage to release tension.',
    duration: 90,
    price: 120,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hot-stone',
    name: 'Hot Stone Therapy',
    category: 'body',
    description: 'Warm stones melt away deep-seated muscle tension.',
    duration: 75,
    price: 110,
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'luxury-waxing',
    name: 'Luxury Waxing',
    category: 'body',
    description: 'Gentle, precise waxing for smooth, radiant skin.',
    duration: 30,
    price: 40,
    image: 'https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'signature-blowout',
    name: 'Signature Blowout',
    category: 'hair',
    description: 'A voluminous, salon-perfect blowout that lasts.',
    duration: 45,
    price: 50,
    image: 'https://images.unsplash.com/photo-1619218533116-f050e7d91d91?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'keratin-treatment',
    name: 'Keratin Treatment',
    category: 'hair',
    description: 'Smoothing keratin therapy for sleek, frizz-free hair.',
    duration: 120,
    price: 150,
    image: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'classic-manicure',
    name: 'Classic Manicure',
    category: 'nails',
    description: 'Shape, cuticle care, and a polish of your choice for a clean, timeless look.',
    duration: 30,
    price: 30,
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'french-manicure',
    name: 'French Manicure',
    category: 'nails',
    description: 'The classic soft nude base with a crisp, elegant white tip.',
    duration: 40,
    price: 38,
    image: 'https://images.unsplash.com/photo-1735264143075-9694eb02ad86?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'nail-art-design',
    name: 'Nail Art Design',
    category: 'nails',
    description: 'Custom hand-painted designs and accents for a one-of-a-kind manicure.',
    duration: 60,
    price: 55,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'acrylic-extensions',
    name: 'Acrylic Extensions',
    category: 'nails',
    description: 'Full-set sculpted acrylic extensions for added length and durability.',
    duration: 75,
    price: 65,
    image: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'gel-removal-care',
    name: 'Gel Removal & Care',
    category: 'nails',
    description: 'Gentle soak-off removal followed by a nourishing cuticle and hand treatment.',
    duration: 30,
    price: 25,
    image: 'https://images.unsplash.com/photo-1690749138086-7422f71dc159?auto=format&fit=crop&w=800&q=80',
  },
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
