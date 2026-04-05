'use client'

import { useState } from 'react'
import { Plus, Trash2, Eye, EyeOff, ChevronUp, ChevronDown } from 'lucide-react'
import { Service } from '@/types'
import { formatCurrency, formatDuration } from '@/lib/utils'
import { toast } from 'sonner'

interface Props {
  businessId: string
  services: Service[]
}

export function ServicesClient({ businessId, services: initialServices }: Props) {
  const [services, setServices] = useState(initialServices)
  const [adding, setAdding] = useState(false)
  const [newService, setNewService] = useState({ name: '', price_cents: 5000, duration_minutes: 60, deposit_cents: '' })
  const [saving, setSaving] = useState(false)

  async function handleAdd() {
    if (!newService.name.trim()) { toast.error('Service name is required'); return }
    setSaving(true)
    const res = await fetch('/api/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        business_id: businessId,
        name: newService.name,
        price_cents: newService.price_cents,
        duration_minutes: newService.duration_minutes,
        deposit_cents: newService.deposit_cents ? parseInt(newService.deposit_cents) * 100 : null,
        sort_order: services.length,
        is_visible: true,
      }),
    })
    const data = await res.json()
    if (!res.ok) { toast.error('Failed to add service'); setSaving(false); return }
    setServices([...services, data])
    setNewService({ name: '', price_cents: 5000, duration_minutes: 60, deposit_cents: '' })
    setAdding(false)
    setSaving(false)
    toast.success('Service added')
  }

  async function handleToggleVisibility(service: Service) {
    const res = await fetch(`/api/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_visible: !service.is_visible }),
    })
    if (res.ok) {
      setServices(services.map((s) => s.id === service.id ? { ...s, is_visible: !s.is_visible } : s))
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this service?')) return
    const res = await fetch(`/api/services/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setServices(services.filter((s) => s.id !== id))
      toast.success('Service deleted')
    } else {
      toast.error('Failed to delete')
    }
  }

  async function handleMove(id: string, dir: 'up' | 'down') {
    const idx = services.findIndex((s) => s.id === id)
    if (dir === 'up' && idx === 0) return
    if (dir === 'down' && idx === services.length - 1) return
    const newServices = [...services]
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1
    ;[newServices[idx], newServices[swapIdx]] = [newServices[swapIdx], newServices[idx]]
    setServices(newServices)
    // Update sort orders
    await Promise.all(
      newServices.map((s, i) =>
        fetch(`/api/services/${s.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sort_order: i }),
        })
      )
    )
  }

  return (
    <div className="pb-20 sm:pb-0">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-black">Services</h1>
        <button
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-1.5 bg-black text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          <Plus size={14} /> Add service
        </button>
      </div>

      {/* Add new service form */}
      {adding && (
        <div className="bg-white rounded-2xl border border-black p-5 mb-4">
          <h3 className="font-semibold text-black mb-4">New service</h3>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Service name"
              value={newService.name}
              onChange={(e) => setNewService({ ...newService, name: e.target.value })}
              className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-neutral-500 mb-1 block">Price ($)</label>
                <input
                  type="number"
                  min={0}
                  value={newService.price_cents / 100}
                  onChange={(e) => setNewService({ ...newService, price_cents: Math.round(parseFloat(e.target.value || '0') * 100) })}
                  className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-500 mb-1 block">Duration (min)</label>
                <input
                  type="number"
                  min={15}
                  step={15}
                  value={newService.duration_minutes}
                  onChange={(e) => setNewService({ ...newService, duration_minutes: parseInt(e.target.value || '30') })}
                  className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-neutral-500 mb-1 block">Deposit ($, optional)</label>
              <input
                type="number"
                min={0}
                value={newService.deposit_cents}
                placeholder="No deposit"
                onChange={(e) => setNewService({ ...newService, deposit_cents: e.target.value })}
                className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={handleAdd} disabled={saving} className="flex-1 h-10 bg-black text-white text-sm font-medium rounded-lg hover:bg-neutral-800 disabled:opacity-50">
                {saving ? 'Saving...' : 'Add service'}
              </button>
              <button onClick={() => setAdding(false)} className="h-10 px-4 border border-neutral-300 rounded-lg text-sm text-neutral-600 hover:bg-neutral-50">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {services.length > 0 ? (
        <div className="flex flex-col gap-3">
          {services.map((service, idx) => (
            <div key={service.id} className={`bg-white rounded-2xl border p-4 ${service.is_visible ? 'border-neutral-200' : 'border-neutral-100 opacity-60'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-black">{service.name}</p>
                  <p className="text-sm text-neutral-500 mt-0.5">
                    {formatCurrency(service.price_cents, service.currency)} · {formatDuration(service.duration_minutes)}
                    {service.deposit_cents ? ` · Deposit: ${formatCurrency(service.deposit_cents, service.currency)}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleMove(service.id, 'up')} disabled={idx === 0} className="w-7 h-7 flex items-center justify-center rounded text-neutral-400 hover:text-black disabled:opacity-30">
                    <ChevronUp size={14} />
                  </button>
                  <button onClick={() => handleMove(service.id, 'down')} disabled={idx === services.length - 1} className="w-7 h-7 flex items-center justify-center rounded text-neutral-400 hover:text-black disabled:opacity-30">
                    <ChevronDown size={14} />
                  </button>
                  <button onClick={() => handleToggleVisibility(service)} className="w-7 h-7 flex items-center justify-center rounded text-neutral-400 hover:text-black">
                    {service.is_visible ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                  <button onClick={() => handleDelete(service.id)} className="w-7 h-7 flex items-center justify-center rounded text-neutral-400 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200">
          <p className="text-neutral-400 mb-4">No services yet</p>
          <button onClick={() => setAdding(true)} className="text-sm font-medium text-black hover:underline">
            Add your first service →
          </button>
        </div>
      )}
    </div>
  )
}
