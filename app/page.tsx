import { EventsListing } from "@/components/events-listing"

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const params = await searchParams
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <EventsListing initialCategory={params.category} />
    </main>
  )
}
