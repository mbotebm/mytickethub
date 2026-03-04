"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EventCard } from "@/components/event-card"
import { HeroBanner } from "@/components/hero-banner"
import { events, categoryLabels, type EventCategory } from "@/lib/data"

const allCategories: (EventCategory | "all")[] = [
  "all",
  "football",
  "concert",
  "conference",
  "exhibition",
  "festival",
  "theatre",
]

export function EventsListing({ initialCategory }: { initialCategory?: string }) {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "all">(
    (initialCategory as EventCategory) || "all"
  )

  const featuredEvent = events.find((e) => e.featured)

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === "all" || event.category === selectedCategory
      const matchesSearch =
        search === "" ||
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase()) ||
        event.vendor.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, search])

  return (
    <div className="flex flex-col gap-8">
      {featuredEvent && selectedCategory === "all" && !search && (
        <HeroBanner event={featuredEvent} />
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">
            {selectedCategory === "all"
              ? "All Events"
              : categoryLabels[selectedCategory]}
          </h2>
          <p className="text-sm text-muted-foreground">
            {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} available
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search events, venues..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {allCategories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(cat)}
            className="rounded-full"
          >
            {cat === "all" ? "All Events" : categoryLabels[cat]}
          </Button>
        ))}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
          <SlidersHorizontal className="h-10 w-10 text-muted-foreground" />
          <p className="text-lg font-medium text-foreground">No events found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
          <Button variant="outline" onClick={() => { setSearch(""); setSelectedCategory("all") }}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  )
}
