export type BusinessType =
  | 'hair'
  | 'nails'
  | 'lashes'
  | 'brows'
  | 'spa'
  | 'barber'
  | 'skincare'
  | 'makeup'
  | 'massage'
  | 'other'

export type TemplateType = 'luxe' | 'soft_glow' | 'bold_studio' | 'serene'

export type BookingStatus = 'confirmed' | 'cancelled' | 'completed'

export type ReviewStatus = 'pending' | 'approved' | 'hidden'

export interface Owner {
  id: string
  email: string
  created_at: string
}

export interface Business {
  id: string
  owner_id: string
  slug: string
  name: string
  bio: string
  location: string
  business_type: BusinessType
  template: TemplateType
  accent_color_override: string | null
  logo_url: string | null
  hours: BusinessHours
  social_instagram: string | null
  social_tiktok: string | null
  social_whatsapp: string | null
  is_published: boolean
  created_at: string
}

export interface BusinessHours {
  monday?: DayHours
  tuesday?: DayHours
  wednesday?: DayHours
  thursday?: DayHours
  friday?: DayHours
  saturday?: DayHours
  sunday?: DayHours
  message_for_availability?: boolean
}

export interface DayHours {
  open: boolean
  from: string // "09:00"
  to: string   // "18:00"
}

export interface Service {
  id: string
  business_id: string
  name: string
  price_cents: number
  currency: string
  duration_minutes: number
  deposit_cents: number | null
  sort_order: number
  is_visible: boolean
  created_at: string
}

export interface Booking {
  id: string
  business_id: string
  service_id: string
  client_first_name: string
  client_last_name: string
  client_email: string
  client_phone: string
  notes: string | null
  booking_date: string
  booking_time: string
  status: BookingStatus
  review_requested: boolean
  created_at: string
  service?: Service
}

export interface Review {
  id: string
  business_id: string
  booking_id: string | null
  client_first_name: string
  rating: number
  text: string
  status: ReviewStatus
  owner_reply: string | null
  created_at: string
}

// Template tokens
export interface TemplateTokens {
  bg: string
  card: string
  accent: string
  text: string
  muted: string
  btnText: string
  headingFont: string
  bodyFont: string
  borderRadius: string
  cardBorder: string
  name: string
  label: string
  description: string
}

// Onboarding state
export interface OnboardingState {
  step: number
  businessType: BusinessType | null
  services: OnboardingService[]
  template: TemplateType | null
  profilePhoto: File | null
  profilePhotoUrl: string | null
  businessName: string
  bio: string
  location: string
  hours: BusinessHours
  socialInstagram: string
  socialTiktok: string
  socialWhatsapp: string
  accentColorOverride: string
  slug: string
}

export interface OnboardingService {
  id: string
  name: string
  price_cents: number
  duration_minutes: number
  deposit_cents: number | null
}

// Pre-filled service examples per business type
export type PrefilledService = {
  name: string
  price_cents: number
  duration_minutes: number
  deposit_cents: number | null
}
