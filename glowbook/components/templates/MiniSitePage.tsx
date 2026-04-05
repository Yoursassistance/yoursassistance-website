'use client'

import { useState } from 'react'
import { Business, Service, Review } from '@/types'
import { MiniSitePreview } from './MiniSitePreview'
import { BookingModal } from '@/components/booking/BookingModal'

interface Props {
  business: Business
  services: Service[]
  reviews: Review[]
}

export function MiniSitePage({ business, services, reviews }: Props) {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  function handleBookService(service: Service) {
    setSelectedService(service)
    setBookingOpen(true)
  }

  function handleBookNow() {
    setSelectedService(null)
    setBookingOpen(true)
  }

  return (
    <>
      <MiniSitePreview
        business={business}
        services={services}
        reviews={reviews}
        onBookService={handleBookService}
        onBookNow={handleBookNow}
      />
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        business={business}
        services={services}
        initialService={selectedService}
      />
    </>
  )
}
