"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  ShoppingCart,
  CheckCircle2,
  Ticket,
  MapPin,
  Mail,
  User,
  Phone,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/lib/cart-context"
import { useCurrency } from "@/lib/currency-context"
import { tierLabels, phaseLabels } from "@/lib/data"
import { toast } from "sonner"

type PaymentMethod = "card" | "mpesa"
type CheckoutStep = "details" | "payment" | "confirmation"

export function CheckoutPage() {
  const { items, totalUSD, totalKES, clearCart, itemCount } = useCart()
  const { format, currency } = useCurrency()
  const [step, setStep] = useState<CheckoutStep>("details")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error("Please fill in all required fields")
      return
    }
    setStep("payment")
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("confirmation")
    clearCart()
    toast.success("Booking confirmed!")
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-20">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
          <ShoppingCart className="h-10 w-10 text-muted-foreground" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">Your cart is empty</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse events to find tickets, seats, or vendor spaces.
          </p>
        </div>
        <Link href="/">
          <Button className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Browse Events
          </Button>
        </Link>
      </div>
    )
  }

  if (step === "confirmation") {
    return (
      <div className="mx-auto max-w-lg flex flex-col items-center gap-6 py-16 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-chart-2/10">
          <CheckCircle2 className="h-10 w-10 text-chart-2" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Booking Confirmed!</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your tickets and booking details have been sent to{" "}
            <span className="font-medium text-foreground">{formData.email}</span>
          </p>
        </div>
        <div className="w-full rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Booking Reference</span>
            <span className="font-mono text-sm font-bold text-foreground">
              TH-{Math.random().toString(36).substring(2, 8).toUpperCase()}
            </span>
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Payment Method</span>
            <span className="text-sm text-foreground">
              {paymentMethod === "card" ? "Credit/Debit Card" : "M-Pesa"}
            </span>
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20 border">
              Confirmed
            </Badge>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Browse More Events
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Checkout</h1>
        </div>

        <div className="flex items-center gap-2 mb-8">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
              step === "details"
                ? "bg-primary text-primary-foreground"
                : "bg-chart-2/10 text-chart-2"
            }`}
          >
            1
          </div>
          <div className={`h-0.5 w-8 ${step === "payment" ? "bg-primary" : "bg-border"}`} />
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
              step === "payment"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            2
          </div>
        </div>

        {step === "details" && (
          <form onSubmit={handleDetailsSubmit} className="flex flex-col gap-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Attendee Information
              </h2>
              <p className="text-sm text-muted-foreground">
                Enter your details for the booking confirmation
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="firstName" className="text-sm font-medium text-foreground">
                  First Name *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="lastName" className="text-sm font-medium text-foreground">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address *
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  placeholder="+254 700 000 000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="pl-9"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-2 w-full sm:w-auto">
              Continue to Payment
            </Button>
          </form>
        )}

        {step === "payment" && (
          <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-5">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">Payment</h2>
              <p className="text-sm text-muted-foreground">Choose your preferred payment method</p>
            </div>

            <RadioGroup
              value={paymentMethod}
              onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
              className="flex flex-col gap-3"
            >
              <label
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
                  paymentMethod === "card"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/20"
                }`}
              >
                <RadioGroupItem value="card" />
                <CreditCard className="h-5 w-5 text-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Credit / Debit Card</p>
                  <p className="text-xs text-muted-foreground">Visa, Mastercard, Amex</p>
                </div>
              </label>
              <label
                className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all ${
                  paymentMethod === "mpesa"
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border hover:border-primary/20"
                }`}
              >
                <RadioGroupItem value="mpesa" />
                <Smartphone className="h-5 w-5 text-foreground" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">M-Pesa</p>
                  <p className="text-xs text-muted-foreground">Pay via M-Pesa mobile money</p>
                </div>
              </label>
            </RadioGroup>

            {paymentMethod === "card" && (
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm font-medium text-foreground">Card Number</Label>
                  <Input placeholder="4242 4242 4242 4242" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm font-medium text-foreground">Expiry</Label>
                    <Input placeholder="MM/YY" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label className="text-sm font-medium text-foreground">CVC</Label>
                    <Input placeholder="123" />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "mpesa" && (
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex flex-col gap-1.5">
                  <Label className="text-sm font-medium text-foreground">M-Pesa Phone Number</Label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="+254 7XX XXX XXX"
                      className="pl-9"
                      defaultValue={formData.phone}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    You will receive an STK push to confirm the payment
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-4 w-4 text-chart-2" />
              <span>Your payment information is encrypted and secure</span>
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep("details")}>
                Back
              </Button>
              <Button type="submit" size="lg" className="flex-1 gap-2">
                <CreditCard className="h-4 w-4" />
                Pay {format(totalUSD, totalKES)}
              </Button>
            </div>
          </form>
        )}
      </div>

      <div className="w-full lg:w-96 lg:shrink-0">
        <div className="sticky top-24 rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>

          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground leading-tight">
                    {item.eventTitle}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    {item.type === "ticket" && (
                      <>
                        <Badge variant="secondary" className="text-[10px] py-0">
                          {tierLabels[item.tier!]}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] py-0">
                          {phaseLabels[item.phase!]}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground">x{item.quantity}</span>
                      </>
                    )}
                    {item.type === "seat" && (
                      <span className="text-xs text-muted-foreground">
                        Seat {item.seatLabel}
                      </span>
                    )}
                    {item.type === "space" && (
                      <span className="text-xs text-muted-foreground">{item.spaceName}</span>
                    )}
                  </div>
                </div>
                <span className="text-sm font-semibold text-foreground whitespace-nowrap">
                  {format(item.priceUSD * item.quantity, item.priceKES * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal ({itemCount} items)</span>
              <span className="text-sm text-foreground">{format(totalUSD, totalKES)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Service Fee</span>
              <span className="text-sm text-foreground">
                {format(Math.round(totalUSD * 0.05), Math.round(totalKES * 0.05))}
              </span>
            </div>
            <Separator className="my-1" />
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-foreground">Total</span>
              <span className="text-lg font-bold text-foreground">
                {format(
                  Math.round(totalUSD * 1.05),
                  Math.round(totalKES * 1.05)
                )}
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-secondary/50 p-3">
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Ticket className="h-3.5 w-3.5" />
              Tickets will be emailed as QR codes after payment
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
