'use client'

import { Service } from '@/types'
import { TemplateTokens } from '@/types'
import { formatCurrency, formatDuration } from '@/lib/utils'

interface Props {
  services: Service[]
  selected: Service | null
  tokens: TemplateTokens
  onSelect: (service: Service) => void
}

export function BookingStepService({ services, selected, tokens, onSelect }: Props) {
  const visible = services.filter((s) => s.is_visible)

  return (
    <div className="flex flex-col gap-3">
      {visible.map((service) => (
        <button
          key={service.id}
          onClick={() => onSelect(service)}
          className="w-full text-left rounded-xl p-4 transition-all"
          style={{
            backgroundColor: selected?.id === service.id ? tokens.accent + '20' : tokens.card,
            border: `2px solid ${selected?.id === service.id ? tokens.accent : tokens.cardBorder}`,
            borderRadius: tokens.borderRadius,
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p style={{ color: tokens.text, fontSize: 15, fontWeight: 600 }}>{service.name}</p>
              <p style={{ color: tokens.muted, fontSize: 12, marginTop: 2 }}>
                {formatDuration(service.duration_minutes)}
              </p>
            </div>
            <div>
              <p style={{ color: tokens.accent, fontSize: 16, fontWeight: 700 }}>
                {formatCurrency(service.price_cents, service.currency)}
              </p>
              {service.deposit_cents && (
                <p style={{ color: tokens.muted, fontSize: 11 }}>
                  Deposit: {formatCurrency(service.deposit_cents, service.currency)}
                </p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
