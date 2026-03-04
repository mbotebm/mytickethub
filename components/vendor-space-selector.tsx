"use client"

import { useState } from "react"
import { Store, LayoutGrid, Check, Info, ShoppingCart, Wifi, Plug, ChairOffice } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCurrency } from "@/lib/currency-context"
import { useCart } from "@/lib/cart-context"
import { type VendorSpace, type Event } from "@/lib/data"
import { toast } from "sonner"

export function VendorSpaceSelector({
  spaces,
  event,
}: {
  spaces: VendorSpace[]
  event: Event
}) {
  const [selectedType, setSelectedType] = useState<"all" | "trading_table" | "exhibition_booth">("all")
  const [selectedSpaces, setSelectedSpaces] = useState<VendorSpace[]>([])
  const { format } = useCurrency()
  const { addItem } = useCart()

  const tables = spaces.filter((s) => s.type === "trading_table")
  const booths = spaces.filter((s) => s.type === "exhibition_booth")

  const filteredSpaces =
    selectedType === "all"
      ? spaces
      : spaces.filter((s) => s.type === selectedType)

  const toggleSpace = (space: VendorSpace) => {
    if (space.status !== "available") return
    setSelectedSpaces((prev) => {
      const exists = prev.find((s) => s.id === space.id)
      if (exists) return prev.filter((s) => s.id !== space.id)
      return [...prev, space]
    })
  }

  const addSelectedToCart = () => {
    if (selectedSpaces.length === 0) return
    selectedSpaces.forEach((space) => {
      addItem({
        id: `space-${space.id}`,
        eventId: event.id,
        eventTitle: event.title,
        type: "space",
        spaceType: space.type,
        spaceName: `${space.name} (${space.type === "trading_table" ? "Table" : "Booth"})`,
        priceUSD: space.priceUSD,
        priceKES: space.priceKES,
        quantity: 1,
      })
    })
    toast.success(
      `${selectedSpaces.length} space${selectedSpaces.length > 1 ? "s" : ""} added to cart`
    )
    setSelectedSpaces([])
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Vendor Spaces</h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-chart-2/50" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-primary" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-sm bg-muted" />
            <span>Taken</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant={selectedType === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedType("all")}
        >
          All ({spaces.length})
        </Button>
        <Button
          variant={selectedType === "trading_table" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedType("trading_table")}
          className="gap-1.5"
        >
          <Store className="h-3.5 w-3.5" />
          Tables ({tables.length})
        </Button>
        <Button
          variant={selectedType === "exhibition_booth" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedType("exhibition_booth")}
          className="gap-1.5"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          Booths ({booths.length})
        </Button>
      </div>

      {(selectedType === "all" || selectedType === "trading_table") && (
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Trading Tables</h4>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {(selectedType === "all" ? tables : filteredSpaces.filter(s => s.type === "trading_table")).map((space) => {
              const isSelected = selectedSpaces.some((s) => s.id === space.id)
              return (
                <button
                  key={space.id}
                  onClick={() => toggleSpace(space)}
                  disabled={space.status !== "available"}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-center transition-all
                    ${
                      isSelected
                        ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                        : space.status === "available"
                        ? "border-border bg-chart-2/5 hover:border-primary/30 hover:bg-primary/5 cursor-pointer"
                        : "border-border bg-muted cursor-not-allowed opacity-50"
                    }`}
                  aria-label={`${space.name}, ${space.status}`}
                >
                  <Store
                    className={`h-4 w-4 ${
                      isSelected
                        ? "text-primary"
                        : space.status === "available"
                        ? "text-chart-2"
                        : "text-muted-foreground"
                    }`}
                  />
                  <span className="text-[10px] font-medium text-foreground">{space.name}</span>
                  <span className="text-[9px] text-muted-foreground">
                    {format(space.priceUSD, space.priceKES)}
                  </span>
                  {isSelected && (
                    <Check className="h-3 w-3 text-primary" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {(selectedType === "all" || selectedType === "exhibition_booth") && (
        <div>
          <h4 className="mb-2 text-sm font-medium text-foreground">Exhibition Booths</h4>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {(selectedType === "all" ? booths : filteredSpaces.filter(s => s.type === "exhibition_booth")).map((space) => {
              const isSelected = selectedSpaces.some((s) => s.id === space.id)
              return (
                <button
                  key={space.id}
                  onClick={() => toggleSpace(space)}
                  disabled={space.status !== "available"}
                  className={`flex flex-col gap-2 rounded-xl border p-3 text-left transition-all
                    ${
                      isSelected
                        ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                        : space.status === "available"
                        ? "border-border bg-chart-2/5 hover:border-primary/30 cursor-pointer"
                        : "border-border bg-muted cursor-not-allowed opacity-50"
                    }`}
                  aria-label={`${space.name}, ${space.size}, ${space.status}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <LayoutGrid
                        className={`h-4 w-4 ${
                          isSelected ? "text-primary" : "text-chart-1"
                        }`}
                      />
                      <span className="text-sm font-medium text-foreground">
                        {space.name}
                      </span>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] py-0">
                      {space.size}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {space.amenities.slice(0, 3).map((a) => (
                      <span
                        key={a}
                        className="text-[9px] text-muted-foreground bg-secondary rounded px-1.5 py-0.5"
                      >
                        {a}
                      </span>
                    ))}
                    {space.amenities.length > 3 && (
                      <span className="text-[9px] text-muted-foreground">
                        +{space.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-bold text-foreground">
                    {format(space.priceUSD, space.priceKES)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {selectedSpaces.length > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                {selectedSpaces.length} space{selectedSpaces.length > 1 ? "s" : ""} selected
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedSpaces.map((s) => s.name).join(", ")}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">
                {format(
                  selectedSpaces.reduce((sum, s) => sum + s.priceUSD, 0),
                  selectedSpaces.reduce((sum, s) => sum + s.priceKES, 0)
                )}
              </p>
              <p className="text-xs text-muted-foreground">total</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={addSelectedToCart} className="flex-1 gap-2">
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button variant="outline" onClick={() => setSelectedSpaces([])}>
              Clear
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
