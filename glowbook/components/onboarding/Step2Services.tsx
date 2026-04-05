'use client'

import { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { BusinessType, OnboardingService } from '@/types'
import { PREFILLED_SERVICES } from '@/lib/prefilled-services'
import { formatCurrency, formatDuration } from '@/lib/utils'

interface Props {
  businessType: BusinessType
  services: OnboardingService[]
  onUpdate: (services: OnboardingService[]) => void
  onNext: () => void
  onBack: () => void
}

function generateId() {
  return Math.random().toString(36).slice(2)
}

export function Step2Services({ businessType, services, onUpdate, onNext, onBack }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [initialized, setInitialized] = useState(services.length > 0)

  if (!initialized) {
    const prefilled = PREFILLED_SERVICES[businessType].map((s) => ({ ...s, id: generateId() }))
    onUpdate(prefilled)
    setInitialized(true)
  }

  function addService() {
    const newService: OnboardingService = {
      id: generateId(),
      name: '',
      price_cents: 5000,
      duration_minutes: 60,
      deposit_cents: null,
    }
    onUpdate([...services, newService])
    setEditingId(newService.id)
  }

  function updateService(id: string, updates: Partial<OnboardingService>) {
    onUpdate(services.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  function deleteService(id: string) {
    onUpdate(services.filter((s) => s.id !== id))
  }

  const canProceed = services.length > 0 && services.every((s) => s.name.trim().length > 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black mb-2">Your services</h1>
        <p className="text-neutral-500 text-sm">We&apos;ve pre-filled some popular services for you. Edit, remove, or add your own.</p>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isEditing={editingId === service.id}
            onToggleEdit={() => setEditingId(editingId === service.id ? null : service.id)}
            onUpdate={(updates) => updateService(service.id, updates)}
            onDelete={() => deleteService(service.id)}
          />
        ))}
      </div>

      <button
        onClick={addService}
        className="w-full h-11 border-2 border-dashed border-neutral-300 rounded-xl text-sm font-medium text-neutral-500 hover:border-black hover:text-black transition-all flex items-center justify-center gap-2 mb-8"
      >
        <Plus size={16} /> Add a service
      </button>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="h-12 px-6 border border-neutral-300 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="flex-1 h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}

interface ServiceCardProps {
  service: OnboardingService
  isEditing: boolean
  onToggleEdit: () => void
  onUpdate: (updates: Partial<OnboardingService>) => void
  onDelete: () => void
}

function ServiceCard({ service, isEditing, onToggleEdit, onUpdate, onDelete }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
      {/* Header row */}
      <div className="flex items-center gap-3 p-4">
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              autoFocus
              value={service.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              placeholder="Service name"
              className="w-full text-sm font-semibold text-black bg-transparent border-b border-neutral-300 focus:border-black outline-none pb-0.5"
            />
          ) : (
            <p className="text-sm font-semibold text-black truncate">{service.name || 'New service'}</p>
          )}
          <p className="text-xs text-neutral-500 mt-0.5">
            {formatCurrency(service.price_cents)} · {formatDuration(service.duration_minutes)}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleEdit}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
          >
            {isEditing ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button
            onClick={onDelete}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Edit form */}
      {isEditing && (
        <div className="px-4 pb-4 border-t border-neutral-100 pt-3 grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-neutral-600 mb-1 block">Price (AUD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400">$</span>
              <input
                type="number"
                min={0}
                value={service.price_cents / 100}
                onChange={(e) => onUpdate({ price_cents: Math.round(parseFloat(e.target.value || '0') * 100) })}
                className="w-full h-9 pl-6 pr-3 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-neutral-600 mb-1 block">Duration (min)</label>
            <input
              type="number"
              min={15}
              step={15}
              value={service.duration_minutes}
              onChange={(e) => onUpdate({ duration_minutes: parseInt(e.target.value || '30') })}
              className="w-full h-9 px-3 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <div className="col-span-2">
            <label className="text-xs font-medium text-neutral-600 mb-1 block">Deposit (optional, AUD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-400">$</span>
              <input
                type="number"
                min={0}
                value={service.deposit_cents ? service.deposit_cents / 100 : ''}
                placeholder="No deposit"
                onChange={(e) => {
                  const val = e.target.value
                  onUpdate({ deposit_cents: val ? Math.round(parseFloat(val) * 100) : null })
                }}
                className="w-full h-9 pl-6 pr-3 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
