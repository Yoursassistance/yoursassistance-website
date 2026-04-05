import { redirect } from 'next/navigation'

// Redirect /[slug]/book to /[slug] (booking modal opens from there)
export default function BookPage({ params }: { params: { slug: string } }) {
  redirect(`/${params.slug}`)
}
