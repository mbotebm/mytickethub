"use client"

import Link from "next/link"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCurrency } from "@/lib/currency-context"
import { type Event, categoryLabels } from "@/lib/data"

export function HeroBanner({ event }: { event: Event }) {
  const { format } = useCurrency()

  const lowestPrice = event.ticketOptions.reduce(
    (min, t) => (t.priceUSD < min.priceUSD ? t : min),
    event.ticketOptions[0]
  )

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-card to-accent/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,var(--primary)_0%,transparent_50%)] opacity-[0.07]" />
      <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-center md:gap-12 md:p-10">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary border-primary/20 border">
              Featured Event
            </Badge>
            <Badge variant="outline">{categoryLabels[event.category]}</Badge>
          </div>
          <h1 className="text-3xl font-bold text-foreground leading-tight tracking-tight md:text-4xl text-balance">
            {event.title}
          </h1>
          <p className="max-w-lg text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {event.description}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              <span>
                {new Date(event.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{event.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <Link href={`/events/${event.id}`}>
              <Button size="lg" className="gap-2">
                Get Tickets
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <span className="text-sm text-muted-foreground">
              Starting from{" "}
              <span className="font-semibold text-foreground">
                {format(lowestPrice.priceUSD, lowestPrice.priceKES)}
              </span>
            </span>
          </div>
        </div>
        <div className="hidden w-72 shrink-0 md:block lg:w-80">
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-br from-primary/30 via-primary/10 to-accent/30 shadow-lg" />
        </div>
      </div>
    </section>
  )
}
