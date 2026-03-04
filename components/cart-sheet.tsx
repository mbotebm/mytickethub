"use client"

import { ShoppingCart, Trash2, Minus, Plus, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCart } from "@/lib/cart-context"
import { useCurrency } from "@/lib/currency-context"
import { tierLabels, phaseLabels } from "@/lib/data"
import Link from "next/link"
import type { ReactNode } from "react"

export function CartSheet({ children }: { children: ReactNode }) {
  const { items, removeItem, updateQuantity, totalUSD, totalKES, itemCount, clearCart } = useCart()
  const { format } = useCurrency()

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Your Cart ({itemCount})
          </SheetTitle>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <ShoppingCart className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Your cart is empty</p>
            <p className="text-xs text-muted-foreground">Browse events and add tickets to get started</p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-4">
              <div className="flex flex-col gap-3 py-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 rounded-lg border border-border bg-secondary/30 p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground leading-tight">
                          {item.eventTitle}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          {item.type === "ticket" && (
                            <>
                              <Badge variant="secondary" className="text-xs">
                                {tierLabels[item.tier!]}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {phaseLabels[item.phase!]}
                              </Badge>
                            </>
                          )}
                          {item.type === "seat" && (
                            <>
                              <Badge variant="secondary" className="text-xs">
                                {item.sectionName}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Seat {item.seatLabel}
                              </Badge>
                            </>
                          )}
                          {item.type === "space" && (
                            <Badge variant="secondary" className="text-xs">
                              {item.spaceName}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-md p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                        aria-label={`Remove ${item.eventTitle} from cart`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      {item.type === "ticket" ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground hover:bg-secondary transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground hover:bg-secondary transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </span>
                      )}
                      <span className="text-sm font-semibold text-foreground">
                        {format(item.priceUSD * item.quantity, item.priceKES * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="flex flex-col gap-3 border-t border-border pt-4">
              <div className="flex items-center justify-between px-4">
                <span className="text-sm font-medium text-muted-foreground">Total</span>
                <span className="text-lg font-bold text-foreground">
                  {format(totalUSD, totalKES)}
                </span>
              </div>
              <div className="flex flex-col gap-2 px-4">
                <Link href="/checkout">
                  <Button className="w-full gap-2">
                    Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={clearCart}>
                  Clear Cart
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
