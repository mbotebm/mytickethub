export type EventCategory = "football" | "concert" | "conference" | "exhibition" | "festival" | "theatre"

export type TicketTier = "standard" | "vip" | "vvip"
export type TicketPhase = "early_bird" | "normal" | "gate"
export type SpaceType = "trading_table" | "exhibition_booth"

export interface Vendor {
  id: string
  name: string
  logo: string
  description: string
  verified: boolean
  eventsCount: number
}

export interface TicketOption {
  id: string
  tier: TicketTier
  phase: TicketPhase
  priceUSD: number
  priceKES: number
  available: number
  total: number
  description: string
}

export interface Seat {
  id: string
  row: string
  number: number
  tier: TicketTier
  priceUSD: number
  priceKES: number
  status: "available" | "reserved" | "sold"
}

export interface SeatSection {
  id: string
  name: string
  tier: TicketTier
  rows: number
  seatsPerRow: number
  seats: Seat[]
}

export interface VendorSpace {
  id: string
  type: SpaceType
  name: string
  priceUSD: number
  priceKES: number
  status: "available" | "reserved" | "sold"
  size: string
  amenities: string[]
}

export interface Event {
  id: string
  title: string
  description: string
  category: EventCategory
  vendor: Vendor
  date: string
  time: string
  location: string
  city: string
  imageUrl: string
  hasSeatSelection: boolean
  seatSections?: SeatSection[]
  ticketOptions: TicketOption[]
  vendorSpaces?: VendorSpace[]
  featured: boolean
  soldOut: boolean
}

function generateSeats(sectionId: string, tier: TicketTier, rows: number, seatsPerRow: number, basePriceUSD: number, basePriceKES: number): Seat[] {
  const seats: Seat[] = []
  const rowLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  for (let r = 0; r < rows; r++) {
    for (let s = 1; s <= seatsPerRow; s++) {
      const statuses: Seat["status"][] = ["available", "available", "available", "sold", "available", "reserved", "available", "available"]
      seats.push({
        id: `${sectionId}-${rowLetters[r]}${s}`,
        row: rowLetters[r],
        number: s,
        tier,
        priceUSD: basePriceUSD,
        priceKES: basePriceKES,
        status: statuses[Math.floor(Math.random() * statuses.length)] || "available",
      })
    }
  }
  return seats
}

export const vendors: Vendor[] = [
  {
    id: "v1",
    name: "Safaricom Live",
    logo: "/vendors/safaricom.jpg",
    description: "East Africa's premier events company, bringing world-class entertainment to the region.",
    verified: true,
    eventsCount: 24,
  },
  {
    id: "v2",
    name: "Tusker Events",
    logo: "/vendors/tusker.jpg",
    description: "Bringing together sports and entertainment across Kenya and beyond.",
    verified: true,
    eventsCount: 18,
  },
  {
    id: "v3",
    name: "Nairobi Tech Week",
    logo: "/vendors/nairobitech.jpg",
    description: "Organizing Africa's leading tech conferences and exhibitions.",
    verified: true,
    eventsCount: 6,
  },
  {
    id: "v4",
    name: "Blankets & Wine",
    logo: "/vendors/blankets.jpg",
    description: "Curating premium outdoor music experiences since 2008.",
    verified: true,
    eventsCount: 12,
  },
]

const stadiumVIP: SeatSection = {
  id: "sec-vip",
  name: "VIP Grandstand",
  tier: "vip",
  rows: 5,
  seatsPerRow: 20,
  seats: generateSeats("sec-vip", "vip", 5, 20, 150, 19500),
}

const stadiumVVIP: SeatSection = {
  id: "sec-vvip",
  name: "VVIP Lounge",
  tier: "vvip",
  rows: 3,
  seatsPerRow: 12,
  seats: generateSeats("sec-vvip", "vvip", 3, 12, 300, 39000),
}

const stadiumStandard: SeatSection = {
  id: "sec-standard",
  name: "Main Stand",
  tier: "standard",
  rows: 10,
  seatsPerRow: 25,
  seats: generateSeats("sec-standard", "standard", 10, 25, 30, 3900),
}

const concertVIP: SeatSection = {
  id: "con-vip",
  name: "VIP Section",
  tier: "vip",
  rows: 4,
  seatsPerRow: 15,
  seats: generateSeats("con-vip", "vip", 4, 15, 200, 26000),
}

const concertVVIP: SeatSection = {
  id: "con-vvip",
  name: "VVIP Front Row",
  tier: "vvip",
  rows: 2,
  seatsPerRow: 10,
  seats: generateSeats("con-vvip", "vvip", 2, 10, 500, 65000),
}

const concertStandard: SeatSection = {
  id: "con-standard",
  name: "General Admission Seated",
  tier: "standard",
  rows: 8,
  seatsPerRow: 20,
  seats: generateSeats("con-standard", "standard", 8, 20, 50, 6500),
}

function generateVendorSpaces(): VendorSpace[] {
  const spaces: VendorSpace[] = []
  for (let i = 1; i <= 20; i++) {
    const statuses: VendorSpace["status"][] = ["available", "available", "sold", "available", "reserved"]
    spaces.push({
      id: `table-${i}`,
      type: "trading_table",
      name: `Table ${i}`,
      priceUSD: 200,
      priceKES: 26000,
      status: statuses[Math.floor(Math.random() * statuses.length)] || "available",
      size: "2m x 1m",
      amenities: ["Tablecloth", "2 Chairs", "Power Socket", "Wi-Fi"],
    })
  }
  for (let i = 1; i <= 12; i++) {
    const statuses: VendorSpace["status"][] = ["available", "available", "sold", "available"]
    spaces.push({
      id: `booth-${i}`,
      type: "exhibition_booth",
      name: `Booth ${String.fromCharCode(64 + i)}`,
      priceUSD: i <= 4 ? 1500 : i <= 8 ? 800 : 500,
      priceKES: i <= 4 ? 195000 : i <= 8 ? 104000 : 65000,
      status: statuses[Math.floor(Math.random() * statuses.length)] || "available",
      size: i <= 4 ? "6m x 4m" : i <= 8 ? "4m x 3m" : "3m x 2m",
      amenities: i <= 4
        ? ["Branding Wall", "4 Chairs", "Table", "Lighting", "Power", "Wi-Fi", "Storage"]
        : i <= 8
        ? ["Branding Wall", "2 Chairs", "Table", "Power", "Wi-Fi"]
        : ["Table", "2 Chairs", "Power"],
    })
  }
  return spaces
}

export const events: Event[] = [
  {
    id: "evt-1",
    title: "Kenya vs Tanzania - AFCON Qualifier",
    description: "The Harambee Stars take on the Taifa Stars in a crucial AFCON 2027 qualifying match. Experience the electric atmosphere of East African football rivalry at the iconic Kasarani Stadium. Gates open at 2:00 PM with pre-match entertainment.",
    category: "football",
    vendor: vendors[1],
    date: "2026-04-15",
    time: "4:00 PM",
    location: "Moi International Sports Centre, Kasarani",
    city: "Nairobi",
    imageUrl: "/events/football.jpg",
    hasSeatSelection: true,
    seatSections: [stadiumVVIP, stadiumVIP, stadiumStandard],
    ticketOptions: [
      { id: "t1", tier: "standard", phase: "early_bird", priceUSD: 20, priceKES: 2600, available: 200, total: 500, description: "Early bird standard access" },
      { id: "t2", tier: "standard", phase: "normal", priceUSD: 30, priceKES: 3900, available: 800, total: 1000, description: "Standard match day ticket" },
      { id: "t3", tier: "standard", phase: "gate", priceUSD: 40, priceKES: 5200, available: 500, total: 500, description: "Gate purchase standard" },
      { id: "t4", tier: "vip", phase: "early_bird", priceUSD: 100, priceKES: 13000, available: 50, total: 100, description: "Early bird VIP with lounge access" },
      { id: "t5", tier: "vip", phase: "normal", priceUSD: 150, priceKES: 19500, available: 100, total: 150, description: "VIP with premium viewing & lounge" },
      { id: "t6", tier: "vvip", phase: "early_bird", priceUSD: 250, priceKES: 32500, available: 10, total: 30, description: "Early bird VVIP hospitality suite" },
      { id: "t7", tier: "vvip", phase: "normal", priceUSD: 300, priceKES: 39000, available: 20, total: 30, description: "VVIP hospitality & meet the team" },
    ],
    vendorSpaces: undefined,
    featured: true,
    soldOut: false,
  },
  {
    id: "evt-2",
    title: "Nyashinski Live in Concert",
    description: "The one and only Nyashinski returns to the stage for an unforgettable night of hits spanning his legendary career. From 'Mungu Pekee' to 'Finesse', experience every anthem performed live with a full band and stunning visual production.",
    category: "concert",
    vendor: vendors[0],
    date: "2026-05-20",
    time: "6:00 PM",
    location: "Uhuru Gardens",
    city: "Nairobi",
    imageUrl: "/events/concert.jpg",
    hasSeatSelection: true,
    seatSections: [concertVVIP, concertVIP, concertStandard],
    ticketOptions: [
      { id: "t8", tier: "standard", phase: "early_bird", priceUSD: 30, priceKES: 3900, available: 500, total: 1000, description: "Early bird general admission" },
      { id: "t9", tier: "standard", phase: "normal", priceUSD: 50, priceKES: 6500, available: 1500, total: 2000, description: "General admission standing" },
      { id: "t10", tier: "standard", phase: "gate", priceUSD: 70, priceKES: 9100, available: 1000, total: 1000, description: "Gate entry general" },
      { id: "t11", tier: "vip", phase: "early_bird", priceUSD: 150, priceKES: 19500, available: 80, total: 200, description: "Early bird VIP seating & drinks" },
      { id: "t12", tier: "vip", phase: "normal", priceUSD: 200, priceKES: 26000, available: 150, total: 200, description: "VIP reserved seating & open bar" },
      { id: "t13", tier: "vvip", phase: "early_bird", priceUSD: 400, priceKES: 52000, available: 15, total: 50, description: "Early bird VVIP table & backstage" },
      { id: "t14", tier: "vvip", phase: "normal", priceUSD: 500, priceKES: 65000, available: 25, total: 50, description: "VVIP table, backstage & meet artist" },
    ],
    vendorSpaces: undefined,
    featured: true,
    soldOut: false,
  },
  {
    id: "evt-3",
    title: "Africa Tech Summit 2026",
    description: "Africa's largest tech conference returns with 100+ speakers, workshops, and networking opportunities. Topics include AI, fintech, blockchain, clean energy, and digital health. Connect with investors, founders, and developers shaping the future of African tech.",
    category: "conference",
    vendor: vendors[2],
    date: "2026-06-10",
    time: "8:00 AM",
    location: "Kenyatta International Convention Centre",
    city: "Nairobi",
    imageUrl: "/events/conference.jpg",
    hasSeatSelection: false,
    ticketOptions: [
      { id: "t15", tier: "standard", phase: "early_bird", priceUSD: 50, priceKES: 6500, available: 300, total: 500, description: "Early bird conference pass" },
      { id: "t16", tier: "standard", phase: "normal", priceUSD: 80, priceKES: 10400, available: 400, total: 500, description: "Standard conference pass" },
      { id: "t17", tier: "standard", phase: "gate", priceUSD: 100, priceKES: 13000, available: 200, total: 200, description: "Walk-in conference pass" },
      { id: "t18", tier: "vip", phase: "early_bird", priceUSD: 200, priceKES: 26000, available: 50, total: 100, description: "VIP pass with speaker dinner" },
      { id: "t19", tier: "vip", phase: "normal", priceUSD: 300, priceKES: 39000, available: 60, total: 100, description: "VIP all-access with workshops" },
      { id: "t20", tier: "vvip", phase: "normal", priceUSD: 800, priceKES: 104000, available: 15, total: 20, description: "VVIP with investor networking" },
    ],
    vendorSpaces: generateVendorSpaces(),
    featured: true,
    soldOut: false,
  },
  {
    id: "evt-4",
    title: "Blankets & Wine Festival",
    description: "The iconic outdoor music and lifestyle festival returns with an incredible lineup of artists from across Africa. Bring your blankets, baskets, and good vibes for a day of live music, gourmet food, and craft drinks under the Nairobi sun.",
    category: "festival",
    vendor: vendors[3],
    date: "2026-07-04",
    time: "11:00 AM",
    location: "Ngong Racecourse",
    city: "Nairobi",
    imageUrl: "/events/festival.jpg",
    hasSeatSelection: false,
    ticketOptions: [
      { id: "t21", tier: "standard", phase: "early_bird", priceUSD: 25, priceKES: 3250, available: 400, total: 800, description: "Early bird festival pass" },
      { id: "t22", tier: "standard", phase: "normal", priceUSD: 40, priceKES: 5200, available: 1200, total: 1500, description: "Standard festival entry" },
      { id: "t23", tier: "standard", phase: "gate", priceUSD: 55, priceKES: 7150, available: 500, total: 500, description: "Gate festival entry" },
      { id: "t24", tier: "vip", phase: "early_bird", priceUSD: 120, priceKES: 15600, available: 80, total: 150, description: "VIP lounge with premium bar" },
      { id: "t25", tier: "vip", phase: "normal", priceUSD: 160, priceKES: 20800, available: 100, total: 150, description: "VIP with shaded lounge area" },
      { id: "t26", tier: "vvip", phase: "normal", priceUSD: 350, priceKES: 45500, available: 20, total: 30, description: "VVIP cabana & all-inclusive" },
    ],
    vendorSpaces: undefined,
    featured: false,
    soldOut: false,
  },
  {
    id: "evt-5",
    title: "Gor Mahia vs AFC Leopards - Mashemeji Derby",
    description: "The biggest club rivalry in Kenyan football! Watch Gor Mahia and AFC Leopards battle it out in the legendary Mashemeji Derby. This is more than a match, it is a cultural event that unites and divides Nairobi in equal measure.",
    category: "football",
    vendor: vendors[1],
    date: "2026-04-28",
    time: "3:00 PM",
    location: "Nyayo National Stadium",
    city: "Nairobi",
    imageUrl: "/events/derby.jpg",
    hasSeatSelection: true,
    seatSections: [
      { ...stadiumVVIP, id: "derby-vvip", seats: generateSeats("derby-vvip", "vvip", 3, 12, 200, 26000) },
      { ...stadiumVIP, id: "derby-vip", seats: generateSeats("derby-vip", "vip", 5, 20, 80, 10400) },
      { ...stadiumStandard, id: "derby-std", seats: generateSeats("derby-std", "standard", 10, 25, 15, 1950) },
    ],
    ticketOptions: [
      { id: "t27", tier: "standard", phase: "early_bird", priceUSD: 10, priceKES: 1300, available: 500, total: 1000, description: "Early bird terraces" },
      { id: "t28", tier: "standard", phase: "normal", priceUSD: 15, priceKES: 1950, available: 1500, total: 2000, description: "Standard terraces" },
      { id: "t29", tier: "standard", phase: "gate", priceUSD: 20, priceKES: 2600, available: 1000, total: 1000, description: "Gate entry terraces" },
      { id: "t30", tier: "vip", phase: "normal", priceUSD: 80, priceKES: 10400, available: 100, total: 150, description: "VIP covered seating" },
      { id: "t31", tier: "vvip", phase: "normal", priceUSD: 200, priceKES: 26000, available: 20, total: 30, description: "VVIP box with catering" },
    ],
    vendorSpaces: undefined,
    featured: false,
    soldOut: false,
  },
  {
    id: "evt-6",
    title: "East Africa Trade Expo 2026",
    description: "The region's premier trade exhibition connecting businesses, entrepreneurs, and investors across East Africa. Over 200 exhibitors showcasing products and services in agriculture, manufacturing, technology, and consumer goods.",
    category: "exhibition",
    vendor: vendors[2],
    date: "2026-08-15",
    time: "9:00 AM",
    location: "Sarit Expo Centre",
    city: "Nairobi",
    imageUrl: "/events/expo.jpg",
    hasSeatSelection: false,
    ticketOptions: [
      { id: "t32", tier: "standard", phase: "early_bird", priceUSD: 15, priceKES: 1950, available: 500, total: 800, description: "Early bird visitor pass" },
      { id: "t33", tier: "standard", phase: "normal", priceUSD: 25, priceKES: 3250, available: 800, total: 1000, description: "Standard visitor pass (3 days)" },
      { id: "t34", tier: "vip", phase: "normal", priceUSD: 100, priceKES: 13000, available: 100, total: 150, description: "VIP networking pass" },
      { id: "t35", tier: "vvip", phase: "normal", priceUSD: 250, priceKES: 32500, available: 20, total: 30, description: "VVIP with private meetings" },
    ],
    vendorSpaces: generateVendorSpaces(),
    featured: true,
    soldOut: false,
  },
]

export function getEventById(id: string): Event | undefined {
  return events.find(e => e.id === id)
}

export function getEventsByCategory(category: EventCategory): Event[] {
  return events.filter(e => e.category === category)
}

export function getFeaturedEvents(): Event[] {
  return events.filter(e => e.featured)
}

export function getEventsByVendor(vendorId: string): Event[] {
  return events.filter(e => e.vendor.id === vendorId)
}

export const categoryLabels: Record<EventCategory, string> = {
  football: "Football",
  concert: "Concerts",
  conference: "Conferences",
  exhibition: "Exhibitions",
  festival: "Festivals",
  theatre: "Theatre",
}

export const tierLabels: Record<TicketTier, string> = {
  standard: "Standard",
  vip: "VIP",
  vvip: "VVIP",
}

export const phaseLabels: Record<TicketPhase, string> = {
  early_bird: "Early Bird",
  normal: "Normal",
  gate: "Gate",
}
