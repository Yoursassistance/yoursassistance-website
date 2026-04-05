import { TemplateType, TemplateTokens } from '@/types'

export const TEMPLATES: Record<TemplateType, TemplateTokens> = {
  luxe: {
    name: 'Luxe',
    label: 'Luxe',
    description: 'Dark background, gold/champagne accents. For premium salons, clinics, luxury spas.',
    bg: '#0D0D0D',
    card: '#1A1A1A',
    accent: '#C9A96E',
    text: '#F5F0E8',
    muted: '#8A7A6A',
    btnText: '#0D0D0D',
    headingFont: 'Cormorant Garamond',
    bodyFont: 'DM Sans',
    borderRadius: '8px',
    cardBorder: '#2A2A2A',
  },
  soft_glow: {
    name: 'Soft Glow',
    label: 'Soft Glow',
    description: 'Warm blush/cream, rose accents. For lash techs, brow artists, beauty bars.',
    bg: '#FDF6F0',
    card: '#FFFFFF',
    accent: '#D4857A',
    text: '#2C1810',
    muted: '#9B7B74',
    btnText: '#FFFFFF',
    headingFont: 'Playfair Display',
    bodyFont: 'DM Sans',
    borderRadius: '16px',
    cardBorder: '#F0E0D6',
  },
  bold_studio: {
    name: 'Bold Studio',
    label: 'Bold Studio',
    description: 'Black background, vibrant coral accent. For barbers, nail artists, edgy brands.',
    bg: '#0A0A0A',
    card: '#141414',
    accent: '#FF5733',
    text: '#FFFFFF',
    muted: '#888888',
    btnText: '#FFFFFF',
    headingFont: 'Space Grotesk',
    bodyFont: 'Space Grotesk',
    borderRadius: '4px',
    cardBorder: '#222222',
  },
  serene: {
    name: 'Serene',
    label: 'Serene',
    description: 'Light off-white, sage green accents. For spas, wellness, massage, organic brands.',
    bg: '#F7F5F0',
    card: '#FFFFFF',
    accent: '#7A9E7E',
    text: '#2D3A2E',
    muted: '#8A9E8B',
    btnText: '#FFFFFF',
    headingFont: 'Cormorant Garamond',
    bodyFont: 'Outfit',
    borderRadius: '12px',
    cardBorder: '#E8EDE8',
  },
}

export function getTemplateTokens(
  template: TemplateType,
  accentOverride?: string | null
): TemplateTokens {
  const base = { ...TEMPLATES[template] }
  if (accentOverride && /^#[0-9A-Fa-f]{6}$/.test(accentOverride)) {
    base.accent = accentOverride
    base.btnText = isLightColor(accentOverride) ? '#000000' : '#FFFFFF'
  }
  return base
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  // Perceived luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5
}

export const TEMPLATE_ORDER: TemplateType[] = ['luxe', 'soft_glow', 'bold_studio', 'serene']
