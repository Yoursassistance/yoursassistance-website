import { BusinessType, PrefilledService } from '@/types'

export const PREFILLED_SERVICES: Record<BusinessType, PrefilledService[]> = {
  hair: [
    { name: 'Cut & Style', price_cents: 7500, duration_minutes: 60, deposit_cents: null },
    { name: 'Colour & Highlights', price_cents: 15000, duration_minutes: 150, deposit_cents: 2000 },
    { name: 'Blowdry', price_cents: 4500, duration_minutes: 45, deposit_cents: null },
  ],
  nails: [
    { name: 'Gel Manicure', price_cents: 4500, duration_minutes: 60, deposit_cents: null },
    { name: 'Acrylic Full Set', price_cents: 6500, duration_minutes: 90, deposit_cents: null },
    { name: 'Pedicure', price_cents: 5000, duration_minutes: 60, deposit_cents: null },
  ],
  lashes: [
    { name: 'Classic Full Set', price_cents: 5500, duration_minutes: 90, deposit_cents: 1500 },
    { name: 'Volume Full Set', price_cents: 8500, duration_minutes: 120, deposit_cents: 2000 },
    { name: 'Lash Infills', price_cents: 3000, duration_minutes: 60, deposit_cents: null },
  ],
  brows: [
    { name: 'Brow Shape & Tint', price_cents: 3500, duration_minutes: 30, deposit_cents: null },
    { name: 'Brow Lamination', price_cents: 5500, duration_minutes: 60, deposit_cents: null },
    { name: 'HD Brows', price_cents: 4500, duration_minutes: 45, deposit_cents: null },
  ],
  spa: [
    { name: 'Swedish Massage (60 min)', price_cents: 9000, duration_minutes: 60, deposit_cents: 2000 },
    { name: 'Deep Tissue Massage (90 min)', price_cents: 13000, duration_minutes: 90, deposit_cents: 3000 },
    { name: 'Luxury Facial', price_cents: 8500, duration_minutes: 75, deposit_cents: 2000 },
  ],
  barber: [
    { name: 'Cut & Beard Trim', price_cents: 3500, duration_minutes: 45, deposit_cents: null },
    { name: 'Haircut', price_cents: 2500, duration_minutes: 30, deposit_cents: null },
    { name: 'Hot Towel Shave', price_cents: 3000, duration_minutes: 30, deposit_cents: null },
  ],
  skincare: [
    { name: 'Express Facial (30 min)', price_cents: 5500, duration_minutes: 30, deposit_cents: null },
    { name: 'Signature Facial (60 min)', price_cents: 9500, duration_minutes: 60, deposit_cents: 2000 },
    { name: 'Chemical Peel', price_cents: 12000, duration_minutes: 60, deposit_cents: 3000 },
  ],
  makeup: [
    { name: 'Bridal Makeup', price_cents: 25000, duration_minutes: 120, deposit_cents: 5000 },
    { name: 'Evening Makeup', price_cents: 9000, duration_minutes: 60, deposit_cents: 2000 },
    { name: 'Natural / Day Look', price_cents: 6500, duration_minutes: 45, deposit_cents: null },
  ],
  massage: [
    { name: 'Relaxation Massage (60 min)', price_cents: 8500, duration_minutes: 60, deposit_cents: null },
    { name: 'Sports Massage (90 min)', price_cents: 12000, duration_minutes: 90, deposit_cents: null },
    { name: 'Couples Massage (60 min)', price_cents: 17000, duration_minutes: 60, deposit_cents: 3000 },
  ],
  other: [
    { name: 'Consultation', price_cents: 5000, duration_minutes: 30, deposit_cents: null },
    { name: 'Main Service', price_cents: 10000, duration_minutes: 60, deposit_cents: null },
    { name: 'Follow-up Treatment', price_cents: 7500, duration_minutes: 45, deposit_cents: null },
  ],
}

export const BUSINESS_TYPE_LABELS: Record<BusinessType, string> = {
  hair: 'Hair',
  nails: 'Nails',
  lashes: 'Lashes',
  brows: 'Brows',
  spa: 'Spa',
  barber: 'Barber',
  skincare: 'Skincare',
  makeup: 'Makeup',
  massage: 'Massage',
  other: 'Other',
}

export const BUSINESS_TYPE_ICONS: Record<BusinessType, string> = {
  hair: '✂️',
  nails: '💅',
  lashes: '👁️',
  brows: '🪮',
  spa: '🧖',
  barber: '💈',
  skincare: '✨',
  makeup: '💄',
  massage: '🫧',
  other: '⭐',
}

export const BUSINESS_TYPE_BIO_PLACEHOLDERS: Record<BusinessType, string> = {
  hair: 'Award-winning hair stylist specialising in balayage, colour, and precision cuts. Based in the heart of the city.',
  nails: 'Nail artist obsessed with the details. Specialising in gel, acrylics, and nail art. Book your transformation today.',
  lashes: 'Certified lash technician creating the most natural, fluffy sets in town. Your eyes, elevated.',
  brows: 'Brow shaping specialist helping you achieve your perfect arch. Lamination, tinting, and HD brows.',
  spa: 'A sanctuary for the senses. Premium spa treatments tailored to your needs — relax, restore, radiate.',
  barber: 'Sharp cuts, clean fades, and fresh lineups. Premium barbering with attention to every detail.',
  skincare: 'Licensed aesthetician dedicated to healthy, glowing skin. Personalised facials and skincare treatments.',
  makeup: 'Professional makeup artist for bridal, editorial, and special occasions. Bringing your vision to life.',
  massage: 'Qualified massage therapist offering therapeutic and relaxation massage. Your body will thank you.',
  other: 'Professional beauty services tailored to you. Book your appointment today.',
}
