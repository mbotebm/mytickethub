"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
import {
  Calendar,
  MapPin,
  Clock,
  ArrowLeft,
  Shield,
  Users,
  Star,
  Store,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { getEventById, categoryLabels, tierLabels } from "@/lib/data"
import { TicketSelector } from "@/components/ticket-selector"
import { SeatMap } from "@/components/seat-map"
import { VendorSpaceSelector } from "@/components/vendor-space-selector"

export function EventDetail({ eventId }: { eventId: string }) {
  const event = getEventById(eventId)

  if (!event) {
    notFound()
  }

  const hasTabs =
    event.hasSeatSelection || (event.vendorSpaces && event.vendorSpaces.length > 0)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Button>
        </Link>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
        <div className="flex-1">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-secondary to-accent/20">
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
              <div className="flex gap-2">
                <Badge className="bg-card/90 text-card-foreground border-0">
                  {categoryLabels[event.category]}
                </Badge>
                {event.hasSeatSelection && (
                  <Badge className="bg-primary/90 text-primary-foreground border-0">
                    Seat Selection Available
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <h1 className="text-3xl font-bold text-foreground tracking-tight text-balance">
              {event.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4">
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
                <Clock className="h-4 w-4 text-primary" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{event.location}, {event.city}</span>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Store className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">{event.vendor.name}</p>
                  {event.vendor.verified && (
                    <Shield className="h-4 w-4 text-chart-2" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {event.vendor.eventsCount} events hosted
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                {event.vendor.verified ? "Verified Vendor" : "Vendor"}
              </Badge>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">About this event</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {event.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {event.ticketOptions.reduce((s, t) => s + t.available, 0).toLocaleString()} tickets available
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
                <Star className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {Array.from(new Set(event.ticketOptions.map((t) => t.tier)))
                    .map((t) => tierLabels[t])
                    .join(", ")} tiers
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[480px] lg:shrink-0">
          {hasTabs ? (
            <Tabs defaultValue="tickets" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="tickets" className="flex-1">
                  Tickets
                </TabsTrigger>
                {event.hasSeatSelection && (
                  <TabsTrigger value="seats" className="flex-1">
                    Seat Selection
                  </TabsTrigger>
                )}
                {event.vendorSpaces && event.vendorSpaces.length > 0 && (
                  <TabsTrigger value="spaces" className="flex-1">
                    Vendor Spaces
                  </TabsTrigger>
                )}
              </TabsList>
              <TabsContent value="tickets" className="mt-4">
                <TicketSelector event={event} />
              </TabsContent>
              {event.hasSeatSelection && event.seatSections && (
                <TabsContent value="seats" className="mt-4">
                  <SeatMap sections={event.seatSections} event={event} />
                </TabsContent>
              )}
              {event.vendorSpaces && event.vendorSpaces.length > 0 && (
                <TabsContent value="spaces" className="mt-4">
                  <VendorSpaceSelector spaces={event.vendorSpaces} event={event} />
                </TabsContent>
              )}
            </Tabs>
          ) : (
            <TicketSelector event={event} />
          )}
        </div>
      </div>
    </div>
  )
}
