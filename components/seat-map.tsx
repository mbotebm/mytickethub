"use client"

import { useState } from "react"
import { Check, X, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCurrency } from "@/lib/currency-context"
import { useCart } from "@/lib/cart-context"
import { tierLabels, type SeatSection, type Seat, type Event } from "@/lib/data"
import { toast } from "sonner"

export function SeatMap({
  sections,
  event,
}: {
  sections: SeatSection[]
  event: Event
}) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "")
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
  const { format } = useCurrency()
  const { addItem } = useCart()

  const currentSection = sections.find((s) => s.id === activeSection)

  const toggleSeat = (seat: Seat) => {
    if (seat.status !== "available") return
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.id === seat.id)
      if (exists) return prev.filter((s) => s.id !== seat.id)
      if (prev.length >= 10) {
        toast.error("Maximum 10 seats per booking")
        return prev
      }
      return [...prev, seat]
    })
  }

  const addSelectedToCart = () => {
    if (selectedSeats.length === 0) return
    selectedSeats.forEach((seat) => {
      const section = sections.find((s) => s.seats.some((ss) => ss.id === seat.id))
      addItem({
        id: `seat-${seat.id}`,
        eventId: event.id,
        eventTitle: event.title,
        type: "seat",
        tier: seat.tier,
        seatLabel: `${seat.row}${seat.number}`,
        sectionName: section?.name || "",
        priceUSD: seat.priceUSD,
        priceKES: seat.priceKES,
        quantity: 1,
      })
    })
    toast.success(`${selectedSeats.length} seat${selectedSeats.length > 1 ? "s" : ""} added to cart`)
    setSelectedSeats([])
  }

  const tierColors: Record<string, string> = {
    vvip: "bg-chart-5",
    vip: "bg-chart-1",
    standard: "bg-chart-2",
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Select Your Seats</h3>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-chart-2" />
            <span className="text-xs text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-primary" />
            <span className="text-xs text-muted-foreground">Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-muted" />
            <span className="text-xs text-muted-foreground">Taken</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <Button
            key={section.id}
            variant={activeSection === section.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveSection(section.id)}
            className="gap-2"
          >
            <div className={`h-2.5 w-2.5 rounded-full ${tierColors[section.tier]}`} />
            {section.name}
            <span className="text-xs opacity-70">
              ({format(section.seats.find(s => s.status === "available")?.priceUSD || 0, section.seats.find(s => s.status === "available")?.priceKES || 0)})
            </span>
          </Button>
        ))}
      </div>

      {currentSection && (
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="mb-4 flex items-center justify-center">
            <div className="rounded-lg bg-secondary px-12 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {event.category === "football" ? "Pitch" : "Stage"}
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 overflow-x-auto pb-2">
            {Array.from({ length: currentSection.rows }).map((_, rowIdx) => {
              const rowLetter = String.fromCharCode(65 + rowIdx)
              const rowSeats = currentSection.seats.filter((s) => s.row === rowLetter)
              return (
                <div key={rowLetter} className="flex items-center gap-1">
                  <span className="w-6 text-right text-xs font-medium text-muted-foreground">
                    {rowLetter}
                  </span>
                  <div className="flex gap-0.5">
                    {rowSeats.map((seat) => {
                      const isSelected = selectedSeats.some((s) => s.id === seat.id)
                      return (
                        <button
                          key={seat.id}
                          onClick={() => toggleSeat(seat)}
                          disabled={seat.status !== "available"}
                          className={`flex h-6 w-6 items-center justify-center rounded-[3px] text-[9px] font-medium transition-all
                            ${
                              isSelected
                                ? "bg-primary text-primary-foreground ring-2 ring-primary/30"
                                : seat.status === "available"
                                ? `${tierColors[seat.tier]} text-accent-foreground hover:ring-2 hover:ring-primary/30 cursor-pointer opacity-80 hover:opacity-100`
                                : seat.status === "sold"
                                ? "bg-muted text-muted-foreground cursor-not-allowed"
                                : "bg-muted/50 text-muted-foreground cursor-not-allowed"
                            }`}
                          title={`${seat.row}${seat.number} - ${
                            seat.status === "available"
                              ? format(seat.priceUSD, seat.priceKES)
                              : seat.status
                          }`}
                          aria-label={`Seat ${seat.row}${seat.number}, ${seat.status}`}
                        >
                          {isSelected ? (
                            <Check className="h-3 w-3" />
                          ) : seat.status === "sold" || seat.status === "reserved" ? (
                            <X className="h-3 w-3" />
                          ) : (
                            seat.number
                          )}
                        </button>
                      )
                    })}
                  </div>
                  <span className="w-6 text-xs font-medium text-muted-foreground">
                    {rowLetter}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {selectedSeats.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                {selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} selected
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedSeats.map((s) => `${s.row}${s.number}`).join(", ")}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">
                {format(
                  selectedSeats.reduce((sum, s) => sum + s.priceUSD, 0),
                  selectedSeats.reduce((sum, s) => sum + s.priceKES, 0)
                )}
              </p>
              <p className="text-xs text-muted-foreground">total</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={addSelectedToCart} className="flex-1 gap-2">
              Add to Cart
            </Button>
            <Button variant="outline" onClick={() => setSelectedSeats([])}>
              Clear
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
