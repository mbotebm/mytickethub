"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { TicketTier, TicketPhase, SpaceType } from "@/lib/data"

export interface CartItem {
  id: string
  eventId: string
  eventTitle: string
  type: "ticket" | "seat" | "space"
  tier?: TicketTier
  phase?: TicketPhase
  spaceType?: SpaceType
  spaceName?: string
  seatLabel?: string
  sectionName?: string
  priceUSD: number
  priceKES: number
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalUSD: number
  totalKES: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (item: CartItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        )
      }
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }
    setItems(prev => prev.map(i => (i.id === id ? { ...i, quantity } : i)))
  }

  const clearCart = () => setItems([])

  const totalUSD = items.reduce((sum, i) => sum + i.priceUSD * i.quantity, 0)
  const totalKES = items.reduce((sum, i) => sum + i.priceKES * i.quantity, 0)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalUSD, totalKES, itemCount }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
