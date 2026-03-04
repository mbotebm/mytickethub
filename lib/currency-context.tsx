"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Currency = "USD" | "KES"

interface CurrencyContextType {
  currency: Currency
  setCurrency: (c: Currency) => void
  format: (usd: number, kes: number) => string
  symbol: string
  getPrice: (usd: number, kes: number) => number
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("USD")

  const symbol = currency === "USD" ? "$" : "KES "

  const format = (usd: number, kes: number) => {
    if (currency === "USD") {
      return `$${usd.toLocaleString()}`
    }
    return `KES ${kes.toLocaleString()}`
  }

  const getPrice = (usd: number, kes: number) => {
    return currency === "USD" ? usd : kes
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format, symbol, getPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider")
  return context
}
