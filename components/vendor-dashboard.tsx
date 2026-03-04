"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BarChart3,
  Calendar,
  DollarSign,
  Eye,
  Plus,
  Settings,
  Ticket,
  TrendingUp,
  Users,
  Store,
  LayoutGrid,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { useCurrency } from "@/lib/currency-context"
import { events, vendors, categoryLabels, tierLabels } from "@/lib/data"

const vendor = vendors[0]
const vendorEvents = events.filter((e) => e.vendor.id === vendor.id)

const stats = {
  totalRevenue: { usd: 128500, kes: 16705000 },
  ticketsSold: 3420,
  activeEvents: vendorEvents.length,
  conversionRate: 68,
}

const recentBookings = [
  { id: "BK001", name: "James Mwangi", event: "Nyashinski Live in Concert", tier: "vip" as const, amount: { usd: 200, kes: 26000 }, date: "2026-03-02" },
  { id: "BK002", name: "Amina Hassan", event: "Nyashinski Live in Concert", tier: "vvip" as const, amount: { usd: 500, kes: 65000 }, date: "2026-03-02" },
  { id: "BK003", name: "David Ochieng", event: "Nyashinski Live in Concert", tier: "standard" as const, amount: { usd: 50, kes: 6500 }, date: "2026-03-01" },
  { id: "BK004", name: "Grace Wanjiku", event: "Nyashinski Live in Concert", tier: "standard" as const, amount: { usd: 30, kes: 3900 }, date: "2026-03-01" },
  { id: "BK005", name: "Peter Kimani", event: "Nyashinski Live in Concert", tier: "vip" as const, amount: { usd: 150, kes: 19500 }, date: "2026-02-28" },
]

export function VendorDashboard() {
  const { format } = useCurrency()

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Store className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight">
                {vendor.name}
              </h1>
              <p className="text-sm text-muted-foreground">Vendor Dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Create Event
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Revenue
            </span>
            <DollarSign className="h-4 w-4 text-chart-2" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {format(stats.totalRevenue.usd, stats.totalRevenue.kes)}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-chart-2">
            <TrendingUp className="h-3 w-3" />
            +12% from last month
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Tickets Sold
            </span>
            <Ticket className="h-4 w-4 text-chart-1" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {stats.ticketsSold.toLocaleString()}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-chart-2">
            <TrendingUp className="h-3 w-3" />
            +8% from last month
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Events
            </span>
            <Calendar className="h-4 w-4 text-chart-3" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">{stats.activeEvents}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {vendorEvents.length} total events
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Conversion
            </span>
            <BarChart3 className="h-4 w-4 text-chart-5" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">{stats.conversionRate}%</p>
          <Progress value={stats.conversionRate} className="mt-2 h-1.5" />
        </div>
      </div>

      <Tabs defaultValue="events" className="w-full">
        <TabsList>
          <TabsTrigger value="events">My Events</TabsTrigger>
          <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="mt-4">
          <div className="flex flex-col gap-4">
            {vendorEvents.map((event) => {
              const totalTickets = event.ticketOptions.reduce((s, t) => s + t.total, 0)
              const soldTickets = event.ticketOptions.reduce(
                (s, t) => s + (t.total - t.available),
                0
              )
              const soldPercentage = Math.round((soldTickets / totalTickets) * 100)

              return (
                <div
                  key={event.id}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                    <Ticket className="h-7 w-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{event.title}</h3>
                      <Badge variant="outline" className="text-[10px]">
                        {categoryLabels[event.category]}
                      </Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span>{event.location}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex-1 max-w-48">
                        <Progress value={soldPercentage} className="h-1.5" />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {soldTickets}/{totalTickets} sold ({soldPercentage}%)
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/events/${event.id}`}>
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <Settings className="h-3.5 w-3.5" />
                      Manage
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="mt-4">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Booking
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                      Tier
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-4 py-3">
                        <p className="text-xs font-mono text-muted-foreground">
                          {booking.id}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {new Date(booking.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-foreground">{booking.name}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-32">
                          {booking.event}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Badge variant="outline" className="text-xs">
                          {tierLabels[booking.tier]}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-sm font-semibold text-foreground">
                          {format(booking.amount.usd, booking.amount.kes)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Revenue by Ticket Tier
              </h3>
              <div className="flex flex-col gap-3">
                {(["vvip", "vip", "standard"] as const).map((tier) => {
                  const pct = tier === "vvip" ? 45 : tier === "vip" ? 35 : 20
                  return (
                    <div key={tier} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{tierLabels[tier]}</span>
                        <span className="text-sm font-semibold text-foreground">{pct}%</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Sales by Phase
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Early Bird", pct: 55, count: 1881 },
                  { label: "Normal", pct: 35, count: 1197 },
                  { label: "Gate", pct: 10, count: 342 },
                ].map((phase) => (
                  <div key={phase.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">{phase.label}</span>
                      <span className="text-xs text-muted-foreground">
                        {phase.count} tickets ({phase.pct}%)
                      </span>
                    </div>
                    <Progress value={phase.pct} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 md:col-span-2">
              <h3 className="text-sm font-semibold text-foreground mb-4">
                Monthly Revenue Trend
              </h3>
              <div className="flex items-end gap-2 h-32">
                {[
                  { month: "Oct", value: 45 },
                  { month: "Nov", value: 62 },
                  { month: "Dec", value: 78 },
                  { month: "Jan", value: 55 },
                  { month: "Feb", value: 88 },
                  { month: "Mar", value: 100 },
                ].map((item) => (
                  <div key={item.month} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-primary/20 hover:bg-primary/40 transition-colors"
                      style={{ height: `${item.value}%` }}
                    />
                    <span className="text-[10px] text-muted-foreground">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
