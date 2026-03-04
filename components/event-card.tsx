"use client"

import Link from "next/link"
import { Calendar, MapPin, Users, Tag } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useCurrency } from "@/lib/currency-context"
import { categoryLabels, type Event } from "@/lib/data"

function getCategoryColor(category: string) {
  const colors: Record<string, string> = {
    football: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    concert: "bg-chart-5/10 text-chart-5 border-chart-5/20",
    conference: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    exhibition: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    festival: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    theatre: "bg-primary/10 text-primary border-primary/20",
  }
  return colors[category] || "bg-secondary text-secondary-foreground"
}

export function EventCard({ event }: { event: Event }) {
  const { format } = useCurrency()

  const lowestTicket = event.ticketOptions.reduce(
    (min, t) => (t.priceUSD < min.priceUSD ? t : min),
    event.ticketOptions[0]
  )

  const totalAvailable = event.ticketOptions.reduce((sum, t) => sum + t.available, 0)

  return (
    <Link
      href={`/events/${event.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/0 via-foreground/0 to-foreground/60 z-10" />
        <div className="h-full w-full bg-gradient-to-br from-primary/20 via-secondary to-accent/20 transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute top-3 left-3 z-20 flex gap-2">
          <Badge className={`${getCategoryColor(event.category)} border`}>
            {categoryLabels[event.category]}
          </Badge>
          {event.featured && (
            <Badge className="bg-chart-4/90 text-chart-4-foreground border-chart-4/20 border text-foreground">
              Featured
            </Badge>
          )}
        </div>
        {event.hasSeatSelection && (
          <div className="absolute top-3 right-3 z-20">
            <Badge variant="outline" className="border-card/30 bg-card/20 text-card backdrop-blur-sm">
              Seat Selection
            </Badge>
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 z-20">
          <p className="text-sm font-medium text-card/80">{event.vendor.name}</p>
          <h3 className="text-lg font-bold text-card leading-tight text-pretty">{event.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>
              {new Date(event.date).toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}{" "}
              at {event.time}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              From {format(lowestTicket.priceUSD, lowestTicket.priceKES)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>{totalAvailable.toLocaleString()} left</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
