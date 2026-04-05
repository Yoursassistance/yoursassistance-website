'use client'

import { useState } from 'react'
import { Review, ReviewStatus } from '@/types'
import { formatDateShort } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

const FILTERS: { value: ReviewStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'hidden', label: 'Hidden' },
]

export function ReviewsClient({ reviews: initialReviews }: { reviews: Review[] }) {
  const [reviews, setReviews] = useState(initialReviews)
  const [filter, setFilter] = useState<ReviewStatus | 'all'>('pending')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')

  const filtered = reviews.filter((r) => filter === 'all' || r.status === filter)

  async function updateStatus(id: string, status: ReviewStatus) {
    const res = await fetch(`/api/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setReviews(reviews.map((r) => r.id === id ? { ...r, status } : r))
      toast.success(`Review ${status}`)
    } else {
      toast.error('Failed to update review')
    }
  }

  async function submitReply(id: string) {
    if (!replyText.trim()) return
    const res = await fetch(`/api/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ owner_reply: replyText.trim() }),
    })
    if (res.ok) {
      setReviews(reviews.map((r) => r.id === id ? { ...r, owner_reply: replyText.trim() } : r))
      setReplyingTo(null)
      setReplyText('')
      toast.success('Reply saved')
    } else {
      toast.error('Failed to save reply')
    }
  }

  const statusVariant = (status: ReviewStatus) => {
    if (status === 'approved') return 'success'
    if (status === 'pending') return 'warning'
    return 'neutral'
  }

  return (
    <div className="pb-20 sm:pb-0">
      <h1 className="text-2xl font-bold text-black mb-6">Reviews</h1>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === f.value ? 'bg-black text-white' : 'bg-white border border-neutral-300 text-neutral-600 hover:border-black'
            }`}
          >
            {f.label}
            {f.value === 'pending' && reviews.filter((r) => r.status === 'pending').length > 0 && (
              <span className="ml-1.5 bg-amber-400 text-black text-xs rounded-full w-4 h-4 inline-flex items-center justify-center font-semibold">
                {reviews.filter((r) => r.status === 'pending').length}
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="flex flex-col gap-4">
          {filtered.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl border border-neutral-200 p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} width={14} height={14} viewBox="0 0 24 24" fill={i < review.rating ? '#f59e0b' : 'transparent'} stroke="#f59e0b" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-black">{review.client_first_name}</p>
                  <p className="text-xs text-neutral-400">{formatDateShort(review.created_at)}</p>
                </div>
                <Badge variant={statusVariant(review.status)}>{review.status}</Badge>
              </div>

              <p className="text-sm text-neutral-700 mb-4 leading-relaxed">&ldquo;{review.text}&rdquo;</p>

              {review.owner_reply && (
                <div className="bg-neutral-50 rounded-xl p-3 mb-4">
                  <p className="text-xs font-medium text-neutral-500 mb-1">Your reply:</p>
                  <p className="text-sm text-neutral-700">{review.owner_reply}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                {review.status === 'pending' && (
                  <button
                    onClick={() => updateStatus(review.id, 'approved')}
                    className="text-xs font-medium px-3 py-1.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    Approve
                  </button>
                )}
                {review.status === 'approved' && (
                  <button
                    onClick={() => updateStatus(review.id, 'hidden')}
                    className="text-xs font-medium px-3 py-1.5 bg-neutral-100 text-neutral-600 rounded-lg hover:bg-neutral-200 transition-colors"
                  >
                    Hide
                  </button>
                )}
                {review.status === 'hidden' && (
                  <button
                    onClick={() => updateStatus(review.id, 'approved')}
                    className="text-xs font-medium px-3 py-1.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    Unhide
                  </button>
                )}
                <button
                  onClick={() => {
                    setReplyingTo(replyingTo === review.id ? null : review.id)
                    setReplyText(review.owner_reply || '')
                  }}
                  className="text-xs font-medium px-3 py-1.5 bg-neutral-100 text-neutral-600 rounded-lg hover:bg-neutral-200 transition-colors"
                >
                  {review.owner_reply ? 'Edit reply' : 'Reply'}
                </button>
              </div>

              {replyingTo === review.id && (
                <div className="mt-3 pt-3 border-t border-neutral-100">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a reply..."
                    rows={2}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none mb-2"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => submitReply(review.id)}
                      className="text-xs font-medium px-3 py-1.5 bg-black text-white rounded-lg hover:bg-neutral-800"
                    >
                      Save reply
                    </button>
                    <button
                      onClick={() => { setReplyingTo(null); setReplyText('') }}
                      className="text-xs text-neutral-500 hover:text-black px-2"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200">
          <p className="text-neutral-400">No reviews in this category</p>
        </div>
      )}
    </div>
  )
}
