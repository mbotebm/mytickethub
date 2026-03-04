"use client"

import type { ReactNode } from "react"
import { CurrencyProvider } from "@/lib/currency-context"
import { CartProvider } from "@/lib/cart-context"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CurrencyProvider>
      <CartProvider>{children}</CartProvider>
    </CurrencyProvider>
  )
}
