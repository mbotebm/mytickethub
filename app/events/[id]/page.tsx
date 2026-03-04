import { EventDetail } from "@/components/event-detail"

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <EventDetail eventId={id} />
    </main>
  )
}
