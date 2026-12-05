// Single source of truth for Proppo pricing.
// Used by the interactive PricingCalculator, the static rate card on /pricing,
// the SoftwareApplication JSON-LD offer, and the generated /llms.txt + /llms-full.txt,
// so a price change here updates every human- and machine-readable surface at once.

export const CURRENCY = 'INR'
export const BASE_RATE = 75 // ₹ per room per month, base PMS (incl. financial & GST)
export const FLOOR_BASE = 1500 // ₹ minimum monthly billing
export const FLOOR_WITH_CHANNEL = 2000 // ₹ minimum monthly billing when Channel Manager is on
export const WEBSITE_FLAT = 799 // ₹ per month, flat, not room-based
export const ENTERPRISE_ROOM_THRESHOLD = 50 // rooms at or above this get custom pricing
export const ANNUAL_DISCOUNT = 0.1 // 10% off when billed annually

export const MODULES = [
  { id: 'channel', title: 'Channel Manager', desc: 'Booking.com, Agoda, Airbnb, Expedia, MakeMyTrip, Trip.com sync', rate: 75, flat: false, defaultOn: true },
  { id: 'pos', title: 'Restaurant POS', desc: 'F&B and restaurant revenue reporting', rate: 40, flat: false, defaultOn: false },
  { id: 'whatsapp', title: 'WhatsApp Guest Messaging', desc: 'Automated confirmations, reminders, check-in alerts', rate: 10, flat: false, defaultOn: false },
  { id: 'booking', title: 'Booking Engine', desc: 'Direct booking widget for your website', rate: 50, flat: false, defaultOn: false },
  { id: 'website', title: 'Website', desc: 'Marketing site build and hosting, flat fee, not room-based', rate: WEBSITE_FLAT, flat: true, defaultOn: false },
]

export const formatINR = (v) => Math.round(v).toLocaleString('en-IN')

// Monthly estimate for a room count and a set of active module ids (pre-GST, pre-annual-discount).
export function estimateMonthly(rooms, activeIds = []) {
  const active = new Set(activeIds)
  const base = rooms * BASE_RATE
  const addons = MODULES.filter((m) => active.has(m.id) && !m.flat).reduce((s, m) => s + rooms * m.rate, 0)
  const floor = active.has('channel') ? FLOOR_WITH_CHANNEL : FLOOR_BASE
  const raw = base + addons
  return Math.max(raw, floor) + (active.has('website') ? WEBSITE_FLAT : 0)
}

// Plain-language pricing rules, reused on the /pricing rate card and in llms-full.txt.
export const PRICING_RULES = [
  `Base PMS: ₹${BASE_RATE} per room per month, includes reservations, front office, finance and GST reporting.`,
  ...MODULES.map((m) => (m.flat ? `${m.title}: ₹${formatINR(m.rate)} per month, flat (not room-based).` : `${m.title}: +₹${m.rate} per room per month.`)),
  `Minimum billing: ₹${formatINR(FLOOR_BASE)} per month, or ₹${formatINR(FLOOR_WITH_CHANNEL)} per month when the Channel Manager is included.`,
  `Annual billing: ${ANNUAL_DISCOUNT * 100}% off the monthly total.`,
  `${ENTERPRISE_ROOM_THRESHOLD}+ rooms or multi-property / chain accounts: custom enterprise pricing.`,
  'GST is extra as applicable. Figures are estimates; final pricing is confirmed at onboarding.',
]
