// FAQ copy shared by the visible <FaqSection> blocks, their FAQPage JSON-LD,
// and /llms-full.txt. Answers only restate facts published elsewhere on the site.

import { OTAS } from '@/constants'
import { BASE_RATE, FLOOR_BASE, FLOOR_WITH_CHANNEL, ENTERPRISE_ROOM_THRESHOLD, ANNUAL_DISCOUNT, MODULES, formatINR } from '@/lib/pricing'

const otaList = OTAS.map((o) => o.name).join(', ')
const addonList = MODULES.map((m) => (m.flat ? `${m.title} (₹${formatINR(m.rate)}/month flat)` : `${m.title} (+₹${m.rate}/room)`)).join(', ')

export const HOME_FAQ = [
  {
    q: 'What is Proppo?',
    a: 'Proppo is an all-in-one property management system (PMS) for hotels, resorts, villas, vacation rentals and homestays in India. Reservations, the OTA channel manager, a direct booking engine, guest messaging on WhatsApp, the restaurant, housekeeping and GST-ready finance all run from one login, on the web and on iOS and Android.',
  },
  {
    q: 'How much does Proppo cost?',
    a: `Pricing starts at ₹${BASE_RATE} per room per month for the PMS, with optional add-ons you switch on as needed. The minimum bill is ₹${formatINR(FLOOR_BASE)} a month (₹${formatINR(FLOOR_WITH_CHANNEL)} with the channel manager), annual billing is ${ANNUAL_DISCOUNT * 100}% off, and properties with ${ENTERPRISE_ROOM_THRESHOLD}+ rooms or several properties get custom pricing. GST is extra.`,
  },
  {
    q: 'Which OTAs does the Proppo channel manager connect to?',
    a: `Proppo connects directly to ${otaList}, with 300+ OTA connectivity in total. Rates, availability, restrictions (Stop Sell, Min/Max Stay, Closed to Arrival/Departure) and bookings sync in real time.`,
  },
  {
    q: 'Can I sell a villa as a whole and room by room at the same time?',
    a: 'Yes. Virtual inventory lets you list an entire villa, each room inside it and any combination of rooms at once. When one is booked, every listing that shares those rooms closes on every channel automatically, so the same bed is never sold twice.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'Most properties are fully onboarded within a week, OTA connections included.',
  },
  {
    q: 'Does Proppo have a mobile app?',
    a: 'Yes. The Proppo app for iOS and Android has full feature parity with the web dashboard, including bookings, check-ins, rate and inventory management, revenue overview and real-time notifications.',
  },
  {
    q: 'Is Proppo GST-ready?',
    a: 'Yes. Proppo produces GST invoices and a GST-ready monthly export with an HSN/SAC-wise breakdown and a B2B invoice summary, alongside revenue, payment and outstanding reports.',
  },
  {
    q: 'Can I use Proppo with an AI assistant like Claude or ChatGPT?',
    a: 'Proppo has native support for AI agents, and connecting Claude directly to your Proppo account is coming soon. You will be able to ask about arrivals, free rooms or revenue in plain words and get answers from your own Proppo data.',
  },
  {
    q: 'Can I manage more than one property?',
    a: 'Yes. Switch between properties from the same login, or use the Command Center to see cumulative performance across your whole portfolio, with separate inventory, staff and reports per property.',
  },
]

export const PRICING_FAQ = [
  {
    q: 'What is included in the base price?',
    a: `The base PMS at ₹${BASE_RATE} per room per month includes reservations and the booking calendar, front office, availability management, finance and GST reporting.`,
  },
  {
    q: 'What add-on modules are available?',
    a: `${addonList}. Turn on only what your property needs.`,
  },
  {
    q: 'Is there a minimum monthly bill?',
    a: `Yes. If the per-room total comes to less, a minimum of ₹${formatINR(FLOOR_BASE)} per month applies, or ₹${formatINR(FLOOR_WITH_CHANNEL)} per month when the Channel Manager is included.`,
  },
  {
    q: 'Is there a discount for paying annually?',
    a: `Yes. Annual billing is ${ANNUAL_DISCOUNT * 100}% off the monthly total.`,
  },
  {
    q: 'What about large properties and hotel chains?',
    a: `Properties with ${ENTERPRISE_ROOM_THRESHOLD} or more rooms, and multi-property or chain accounts, get custom enterprise pricing with tailored onboarding and support.`,
  },
  {
    q: 'Are prices inclusive of GST?',
    a: 'No. GST is extra as applicable. The calculator gives an estimate; final pricing is confirmed at onboarding.',
  },
]

export const VIRTUAL_INVENTORY_FAQ = [
  {
    q: 'What if two guests try to book at the same moment?',
    a: 'Proppo sees every booking come in and closes the overlapping listings on every channel straight away. That sync is what keeps a villa and its rooms from being sold twice.',
  },
  {
    q: 'What happens when a booking is cancelled?',
    a: 'The rooms free up and every listing that depended on them opens again on its own. Nobody has to remember to go back to Airbnb and unblock dates.',
  },
  {
    q: 'Can a combo have its own price?',
    a: 'Yes. Each listing is priced on its own, so a full villa can cost less than its rooms added up, or more on a long weekend.',
  },
  {
    q: 'Does it work with Airbnb?',
    a: 'Yes. Airbnb usually lists whole homes, hotel sites usually list rooms. Virtual inventory lets you do both from the same rooms, which is exactly where most double bookings happen.',
  },
  {
    q: 'Can one room sit inside many combos?',
    a: 'As many as you like. Maple 2018 at Cedar Cottages is part of the Upper Villa, Both Villas and Full Property combos, and still sells on its own too.',
  },
]
