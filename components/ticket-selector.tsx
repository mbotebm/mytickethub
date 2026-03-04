"use client"

import { useState } from "react"
import { Minus, Plus, ShoppingCart, Tag, Clock, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCurrency } from "@/lib/currency-context"
import { useCart } from "@/lib/cart-context"
import {
  tierLabels,
  phaseLabels,
  type TicketOption,
  type Event,
  type TicketTier,
  type TicketPhase,
} from "@/lib/data"
import { toast } from "sonner"

const tierOrder: TicketTier[] = ["standard", "vip", "vvip"]
const phaseOrder: TicketPhase[] = ["early_bird", "normal", "gate"]

const tierBorderColors: Record<TicketTier, string> = {
  standard: "border-chart-2/30",
  vip: "border-chart-1/30",
  vvip: "border-chart-5/30",
}

const tierBgColors: Record<TicketTier, string> = {
  standard: "bg-chart-2/5",
  vip: "bg-chart-1/5",
  vvip: "bg-chart-5/5",
}

const tierBadgeColors: Record<TicketTier, string> = {
  standard: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  vip: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  vvip: "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

const phaseIcons: Record<TicketPhase, typeof Tag> = {
  early_bird: Zap,
  normal: Tag,
  gate: Clock,
}

export function TicketSelector({ event }: { event: Event }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const { format } = useCurrency()
  const { addItem } = useCart()

  const setQuantity = (id: string, qty: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, Math.min(qty, 10)) }))
  }

  const addToCart = (ticket: TicketOption) => {
    const qty = quantities[ticket.id] || 0
    if (qty === 0) return
    addItem({
      id: `ticket-${ticket.id}`,
      eventId: event.id,
      eventTitle: event.title,
      type: "ticket",
      tier: ticket.tier,
      phase: ticket.phase,
      priceUSD: ticket.priceUSD,
      priceKES: ticket.priceKES,
      quantity: qty,
    })
    setQuantities((prev) => ({ ...prev, [ticket.id]: 0 }))
    toast.success(`${qty} ${tierLabels[ticket.tier]} ticket${qty > 1 ? "s" : ""} added to cart`)
  }

  const groupedByTier = tierOrder
    .map((tier) => ({
      tier,
      tickets: phaseOrder
        .map((phase) => event.ticketOptions.find((t) => t.tier === tier && t.phase === phase))
        .filter(Boolean) as TicketOption[],
    }))
    .filter((g) => g.tickets.length > 0)

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-foreground">Select Tickets</h3>
      {groupedByTier.map(({ tier, tickets }) => (
        <div
          key={tier}
          className={`rounded-xl border ${tierBorderColors[tier]} ${tierBgColors[tier]} overflow-hidden`}
        >
          <div className="flex items-center gap-2 border-b border-border/50 px-4 py-3">
            <Badge className={`${tierBadgeColors[tier]} border`}>
              {tierLabels[tier]}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {tickets.reduce((s, t) => s + t.available, 0)} tickets available
            </span>
          </div>
          <div className="flex flex-col divide-y divide-border/30">
            {tickets.map((ticket) => {
              const qty = quantities[ticket.id] || 0
              const PhaseIcon = phaseIcons[ticket.phase]
              const soldOut = ticket.available === 0
              return (
                <div
                  key={ticket.id}
                  className={`flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${
                    soldOut ? "opacity-50" : ""
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <PhaseIcon className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {phaseLabels[ticket.phase]}
                      </span>
                      {ticket.phase === "early_bird" && (
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5">
                          Save {Math.round((1 - ticket.priceUSD / (tickets.find(t => t.phase === "normal")?.priceUSD || ticket.priceUSD)) * 100)}%
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{ticket.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {ticket.available} of {ticket.total} remaining
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-foreground min-w-[80px] text-right">
                      {format(ticket.priceUSD, ticket.priceKES)}
                    </span>
                    {soldOut ? (
                      <Badge variant="secondary" className="text-xs">
                        Sold Out
                      </Badge>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 rounded-lg border border-border bg-card">
                          <button
                            onClick={() => setQuantity(ticket.id, qty - 1)}
                            className="flex h-8 w-8 items-center justify-center text-foreground hover:bg-secondary transition-colors rounded-l-lg"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="flex h-8 w-8 items-center justify-center text-sm font-medium text-foreground">
                            {qty}
                          </span>
                          <button
                            onClick={() => setQuantity(ticket.id, qty + 1)}
                            className="flex h-8 w-8 items-center justify-center text-foreground hover:bg-secondary transition-colors rounded-r-lg"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <Button
                          size="sm"
                          disabled={qty === 0}
                          onClick={() => addToCart(ticket)}
                          className="gap-1.5"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
