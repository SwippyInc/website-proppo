'use client'

/**
 * Proppo · Digital Guidebook explainer (route: /product/guidebook).
 * Ported from the design handoff (Guidebook.tsx). No extra dependencies.
 * Every section's "for your guest / for you" copy is in the HTML (inactive panels are
 * `hidden`), so search engines and AI agents read all of it, not just the active tab.
 */

import { useCallback, useState } from 'react'
import { useBookCallForm } from '@/hooks/useForm'
import { useAutoAdvance } from '@/hooks/useAutoAdvance'
import { Accent, BenefitCard, BTN_PRI, BTN_SEC, HERO_SECTION, HeroBadge, HeroTitle, PhoneFrame, SectionHeading } from '@/components/Explainer'

const LIVE_EXAMPLE = 'https://guidebook.proppo.in/PROP-6D6C5229?vt=property'
const HOTEL = 'Demo Hills Retreat'

/* ───────────────────────── icons ───────────────────────── */

const ICON_PATHS = {
  note: <><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10l-5 5H6a2 2 0 0 1-2-2V5Z" /><path d="M14 20v-5h6M8 8h8M8 12h5" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  wifi: <><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="19" r=".8" fill="currentColor" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></>,
  shield: <><path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z" /><path d="M12 9v4M12 16h.01" /></>,
  food: <><path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 21V3c-2 1-3 4-3 7h3" /></>,
  star: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" /></>,
  cloud: <><path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4V5Z" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></>,
  qr: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" /></>,
  check: <path d="m5 12 5 5L20 7" />,
  home: <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z" />,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01" /></>,
  bag: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
}

function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  )
}

/* ───────────────────────── phone screen pieces ───────────────────────── */

const Row = ({ t, s, right }) => (
  <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-white px-3 py-2">
    <div className="min-w-0">
      <p className="truncate text-[12px] font-semibold text-ink">{t}</p>
      {s && <p className="truncate text-[10.5px] text-ink-muted">{s}</p>}
    </div>
    {right && <span className="shrink-0 rounded-full bg-brand-primary/10 px-2 py-0.5 text-[10px] font-medium text-brand-primary">{right}</span>}
  </div>
)

const Head = ({ t, s }) => (
  <div className="mb-3">
    <p className="font-display text-lg leading-tight text-ink">{t}</p>
    <p className="text-[11px] text-ink-muted">{s}</p>
  </div>
)

const Label = ({ children }) => <p className="mb-1.5 mt-3 text-[10px] font-semibold uppercase tracking-widest text-ink-muted">{children}</p>

const SECTIONS = [
  {
    id: 'note',
    icon: 'note',
    title: 'Host note & story',
    sub: 'A welcome in your own words',
    guest: "A warm hello from a real person before they arrive, plus the story of the place they're about to stay in.",
    owner: 'Your personality shows up before the guest does. Independent properties win on warmth, and this is where it starts.',
    screen: () => (
      <>
        <Head t="A note from your host" s={`Welcome to ${HOTEL}`} />
        <div className="rounded-xl border border-line bg-white p-3 text-[12px] italic leading-relaxed text-ink-secondary">
          &ldquo;We&apos;re so happy you&apos;re here. Settle in, slow down and let the mountains do the rest. Everything you need is in
          this guide, and we&apos;re only ever a call away!&rdquo;
          <p className="mt-2 not-italic text-ink-muted">Your host</p>
        </div>
        <Label>Our story</Label>
        <div className="h-24 rounded-xl bg-gradient-to-br from-brand-primary/25 to-[#2f7a4f]/25" />
        <p className="mt-2 text-[11.5px] leading-relaxed text-ink-secondary">How an old family orchard home became a six room retreat in the hills.</p>
      </>
    ),
  },
  {
    id: 'getting',
    icon: 'compass',
    title: 'Getting here',
    sub: 'Directions from bus, taxi, airport',
    guest: "Step by step directions for however they're travelling: flight, bus, train, taxi or self drive, with the right stop to get off at.",
    owner: "Far fewer 'where are you exactly?' calls. Guests are told to ring the caretaker 30 minutes out, so someone is at the gate.",
    screen: () => (
      <>
        <Head t="Getting here & around" s="Directions and fares to reach the property" />
        <div className="flex flex-wrap gap-1.5">
          {['Airport', 'Bus', 'Self drive', 'Taxi', 'Train'].map((m, i) => (
            <span key={m} className={`rounded-full px-2.5 py-1 text-[10.5px] ${i === 1 ? 'bg-brand-primary text-ink-inverse' : 'border border-line bg-white text-ink-secondary'}`}>
              {m}
            </span>
          ))}
        </div>
        <Label>By bus</Label>
        <div className="flex flex-col gap-1.5">
          <Row t="Bus towards Manali" s="Get off at the village stop, 500 m from us" right="Nearest" />
          <Row t="Bus to Kullu" s="Ask the driver to go on to our stop" />
        </div>
        <div className="mt-3 rounded-xl bg-[#fff6e5] p-3 text-[11px] leading-relaxed text-[#7a5a1e]">
          Almost here? Call our caretaker 30 minutes before you reach. We&apos;ll send a photo of the gate on WhatsApp.
        </div>
      </>
    ),
  },
  {
    id: 'wifi',
    icon: 'wifi',
    title: 'WiFi & contacts',
    sub: 'Connection and key numbers',
    guest: 'WiFi names in one place, and a directory that tells them exactly who to call for what.',
    owner: 'No more WiFi password calls at 11 pm. Breakfast questions go to the cook, emergencies to the right person.',
    screen: () => (
      <>
        <Head t="WiFi & contacts" s="Stay connected and reach us anytime" />
        <div className="grid grid-cols-2 gap-1.5">
          <span className="flex items-center justify-center gap-1 rounded-xl bg-brand-primary py-2 text-[11px] text-ink-inverse"><Icon name="phone" className="h-3.5 w-3.5" />Call host</span>
          <span className="flex items-center justify-center gap-1 rounded-xl bg-[#25D366] py-2 text-[11px] text-white"><Icon name="chat" className="h-3.5 w-3.5" />WhatsApp</span>
        </div>
        <Label>WiFi networks</Label>
        <div className="flex flex-col gap-1.5">
          <Row t="DemoHills_5G" s="Password shared at check in" />
          <Row t="DemoHills_4G" s="Password shared at check in" />
        </div>
        <Label>Directory</Label>
        <div className="flex flex-col gap-1.5">
          <Row t="Caretaker" s="Arrival, rooms, anything urgent" />
          <Row t="Kitchen" s="Breakfast and meals" />
        </div>
      </>
    ),
  },
  {
    id: 'manual',
    icon: 'book',
    title: 'House manual',
    sub: 'Controls, rules, services',
    guest: 'Check in and checkout times, how the heater and geyser work, laundry, extra bedding and house rules, before they need to ask.',
    owner: "Rules are in writing before the stay starts, so quiet hours, smoking and damage aren't awkward conversations later. ID rules for KYC are explained too.",
    screen: () => (
      <>
        <Head t="House manual" s="Everything you need during your stay" />
        {[
          ['Arrival & access', 'Check in · Checkout · ID for KYC'],
          ['Room controls', 'Heater · Geyser · TV'],
          ['Utilities', 'Power backup · Drinking water'],
          ['Services', 'Laundry · Extra bedding · Towels'],
          ['House rules', 'Quiet hours · Smoking · Lost keys'],
        ].map(([t, s], i) => (
          <div key={t} className={`mb-1.5 rounded-xl border bg-white px-3 py-2 ${i === 1 ? 'border-brand-primary/40' : 'border-line'}`}>
            <p className="text-[12px] font-semibold text-ink">{t}</p>
            <p className="text-[10.5px] text-ink-muted">{s}</p>
            {i === 1 && (
              <p className="mt-1.5 border-t border-line pt-1.5 text-[10.5px] leading-relaxed text-ink-secondary">
                The geyser switch is outside the bathroom. Give it 15 minutes for hot water.
              </p>
            )}
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'sos',
    icon: 'shield',
    title: 'Safety & SOS',
    sub: 'Numbers, hospital, pharmacy',
    guest: 'One tap to an ambulance, police or the caretaker, plus the nearest hospital, pharmacy and even a vet, with distance and hours.',
    owner: 'Real peace of mind for guests in the hills, and proof you take care of them. Local safety notes cover things like dark evenings and monsoon roads.',
    screen: () => (
      <>
        <Head t="Safety & SOS" s="Help, close by" />
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ['108', 'Ambulance'],
            ['100', 'Police'],
            ['On site', 'Caretaker'],
          ].map(([n, l]) => (
            <div key={l} className="rounded-xl bg-[#fdecec] py-2 text-center">
              <p className="text-[13px] font-semibold text-[#b42318]">{n}</p>
              <p className="text-[10px] text-[#b42318]/80">{l}</p>
            </div>
          ))}
        </div>
        <Label>Nearby medical</Label>
        <div className="flex flex-col gap-1.5">
          <Row t="District hospital" s="16 km · 30 min by car" right="24 hrs" />
          <Row t="Medical store" s="450 m · 9 min walk" />
          <Row t="Pet clinic" s="13 km · 20 min by car" />
        </div>
        <Label>Local notes</Label>
        <p className="text-[11px] text-ink-secondary">Dark evenings · The river in monsoon · Keep the hills clean</p>
      </>
    ),
  },
  {
    id: 'food',
    icon: 'food',
    title: 'Food nearby',
    sub: 'Your kitchen first, then local spots',
    guest: "What's served in house, plus trusted cafes, dhabas and grocery stores nearby, with how far each one is.",
    owner: 'Your own breakfast and meals are listed first, so guests eat in before they go looking. The rest saves you recommending the same places on every call.',
    screen: () => (
      <>
        <Head t="Food & dining" s="Eat well, close by" />
        <div className="rounded-xl border border-brand-primary/40 bg-brand-primary/[0.06] p-3">
          <p className="text-[12px] font-semibold text-ink">Breakfast at {HOTEL}</p>
          <p className="text-[10.5px] text-ink-secondary">Home style, served 8 to 10 am · order the night before</p>
        </div>
        <Label>Cafes & restaurants</Label>
        <div className="flex flex-col gap-1.5">
          <Row t="Orchard cafe" s="3.7 km · 10 min by car" />
          <Row t="Cafe & bookstore" s="8.6 km · 20 min by car" />
          <Row t="Local dhaba" s="1 km · 12 min walk" />
        </div>
        <Label>Groceries</Label>
        <Row t="General store" s="400 m · open till 9 pm" />
      </>
    ),
  },
  {
    id: 'todo',
    icon: 'star',
    title: 'Things to do',
    sub: 'In house and nearby',
    guest: 'Experiences at the property and around it, with prices, timings and how to book.',
    owner: 'Your shop window. Bonfires, candlelight dinners, games and tours sit right where guests are planning their evening, which means extra revenue per stay.',
    screen: () => (
      <>
        <Head t="Things to do" s="Make the most of your stay" />
        <div className="mb-2 grid grid-cols-2 gap-1 rounded-full border border-line bg-white p-0.5 text-center text-[10.5px]">
          <span className="rounded-full bg-brand-primary py-1 text-ink-inverse">In house (5)</span>
          <span className="py-1 text-ink-secondary">Nearby (5)</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <Row t="Bonfire evening" s="Evenings, on prior booking" right="₹500" />
          <Row t="Candlelight dinner" s="Bonfire included" right="₹1,500" />
          <Row t="Pickleball court" s="All day" right="Free" />
          <Row t="Walk to the river" s="15 minutes downhill" right="Free" />
        </div>
      </>
    ),
  },
  {
    id: 'weather',
    icon: 'cloud',
    title: 'Weather & packing',
    sub: 'Live forecast, what to bring',
    guest: "Today's weather and the next five days, plus what to pack for the season they're coming in.",
    owner: 'Guests who pack right complain less. Nobody shows up in sneakers and a hoodie for a snowy week.',
    screen: () => (
      <>
        <Head t="Weather & packing" s="Right now near the property" />
        <div className="rounded-xl bg-gradient-to-br from-[#5b8def] to-[#6840ff] p-3 text-white">
          <p className="text-3xl font-light">8°C</p>
          <p className="text-[11px] opacity-85">Broken clouds · feels like 6°C</p>
        </div>
        <div className="mt-2 grid grid-cols-5 gap-1 text-center">
          {[
            ['Today', '14°'],
            ['Sat', '7°'],
            ['Sun', '10°'],
            ['Mon', '10°'],
            ['Tue', '9°'],
          ].map(([d, t]) => (
            <div key={d} className="rounded-lg border border-line bg-white py-1.5">
              <p className="text-[9.5px] text-ink-muted">{d}</p>
              <p className="text-[12px] font-semibold text-ink">{t}</p>
            </div>
          ))}
        </div>
        <Label>What to pack · winter</Label>
        <p className="text-[11px] leading-relaxed text-ink-secondary">Layers and a warm jacket · cap, gloves, warm socks · moisturiser and lip balm</p>
      </>
    ),
  },
]

/* ───────────────────────── phone ───────────────────────── */

function Phone({ active, onPick }) {
  const section = SECTIONS.find((s) => s.id === active)
  return (
    <PhoneFrame>
      <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[2.1rem] bg-[#f7f6fb]">
        <div className="flex items-center gap-2.5 border-b border-line bg-white px-4 pb-3 pt-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary/10 font-display text-[12px] text-brand-primary">DH</div>
          <div className="leading-tight">
            <p className="text-[13px] font-semibold text-ink">{HOTEL}</p>
            <p className="text-[10.5px] text-brand-primary">Welcome, Riya!</p>
          </div>
        </div>

        <div className="flex-1 overflow-hidden px-3.5 py-3">
          {section ? (
            <div key={section.id} className="gb-slide">{section.screen()}</div>
          ) : (
            <div key="home" className="gb-slide">
              <div className="rounded-xl border border-line bg-white p-3">
                <p className="text-[12px] font-semibold text-ink">A note from your host</p>
                <p className="mt-1 text-[11px] italic leading-snug text-ink-secondary">&ldquo;Settle in, slow down and let the mountains do the rest…&rdquo;</p>
              </div>
              <button
                type="button"
                tabIndex={onPick ? 0 : -1}
                onClick={() => onPick?.('getting')}
                className="mt-2 flex w-full items-center justify-between rounded-xl bg-brand-primary/10 px-3 py-2.5 text-left"
              >
                <span>
                  <span className="block text-[12px] font-semibold text-ink">Getting here and around</span>
                  <span className="block text-[10.5px] text-ink-muted">Directions from bus, taxi, airport</span>
                </span>
                <span className="text-brand-primary">›</span>
              </button>
              <p className="mb-1.5 mt-3 text-[12px] font-semibold text-ink">Explore the guide</p>
              <div className="grid grid-cols-2 gap-1.5">
                {SECTIONS.filter((s) => !['note', 'getting'].includes(s.id)).map((s) => (
                  <button key={s.id} type="button" tabIndex={onPick ? 0 : -1} onClick={() => onPick?.(s.id)} className="rounded-xl border border-line bg-white p-2.5 text-left">
                    <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                      <Icon name={s.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="block text-[11px] font-semibold leading-tight text-ink">{s.title}</span>
                    <span className="block truncate text-[9.5px] text-ink-muted">{s.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 border-t border-line bg-white py-2 text-center text-[9.5px] text-ink-muted">
          {[
            ['home', 'Home'],
            ['bag', 'Essentials'],
            ['book', 'Manual'],
            ['help', 'Help'],
          ].map(([i, l], k) => (
            <span key={l} className={`flex flex-col items-center gap-0.5 ${k === 0 && !section ? 'text-brand-primary' : ''}`}>
              <Icon name={i} className="h-4 w-4" />
              {l}
            </span>
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}

const HERO_ORDER = [null, 'getting', 'wifi', 'todo', 'weather']

// Hero phone cycles through a few screens on its own (own state, so the page doesn't re-render)
function HeroPhone() {
  const [i, setI] = useState(0)
  const next = useCallback(() => setI((x) => (x + 1) % HERO_ORDER.length), [])
  const ref = useAutoAdvance(next, 2800)
  return (
    <div ref={ref} aria-hidden="true">
      <Phone active={HERO_ORDER[i]} />
    </div>
  )
}

function SectionExplorer() {
  const [active, setActive] = useState('getting')
  const [auto, setAuto] = useState(true)
  const next = useCallback(() => setActive((a) => SECTIONS[(SECTIONS.findIndex((s) => s.id === a) + 1) % SECTIONS.length].id), [])
  const ref = useAutoAdvance(next, 5000, auto)
  const pick = (id) => {
    setActive(id)
    setAuto(false)
  }

  return (
    <div ref={ref} className="grid items-start gap-8 lg:grid-cols-[260px_300px_1fr]">
      <div role="tablist" aria-label="Guidebook sections" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`gb-tab-${s.id}`}
            aria-selected={s.id === active}
            aria-controls={`gb-panel-${s.id}`}
            onClick={() => pick(s.id)}
            className={`flex shrink-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
              s.id === active ? 'border-brand-primary bg-surface-card shadow-md' : 'border-transparent hover:border-line hover:bg-surface-card'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                s.id === active ? 'bg-brand-primary text-ink-inverse' : 'bg-brand-primary/10 text-brand-primary'
              }`}
            >
              <Icon name={s.icon} className="h-4 w-4" />
            </span>
            <span>
              <span className="block whitespace-nowrap text-sm font-semibold text-ink">{s.title}</span>
              <span className="hidden text-xs text-ink-muted lg:block">{s.sub}</span>
            </span>
          </button>
        ))}
      </div>

      <Phone active={active} onPick={pick} />

      <div>
        {SECTIONS.map((s) => (
          <div
            key={s.id}
            role="tabpanel"
            id={`gb-panel-${s.id}`}
            aria-labelledby={`gb-tab-${s.id}`}
            hidden={s.id !== active}
            className="gb-slide flex flex-col gap-4"
          >
            <h3 className="font-display text-3xl text-ink">{s.title}</h3>
            <div className="rounded-2xl border border-line bg-surface-card p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-ink-muted">For your guest</p>
              <p className="leading-relaxed text-ink-secondary">{s.guest}</p>
            </div>
            <div className="rounded-2xl border border-brand-primary/30 bg-brand-primary/[0.05] p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-primary">For you</p>
              <p className="leading-relaxed text-ink">{s.owner}</p>
            </div>
          </div>
        ))}
        {auto && <p className="mt-4 text-xs text-ink-muted">Moving through sections on its own. Tap any to stop.</p>}
      </div>
    </div>
  )
}

/* ───────────────────────── page ───────────────────────── */

const MOMENTS = [
  { icon: 'check', when: 'Booking confirmed', what: "The guide link goes out on WhatsApp with the confirmation, personalised with the guest's name." },
  { icon: 'compass', when: 'Before arrival', what: 'Guests plan the trip: how to get there, what to pack, what to book in advance, web check in and ID.' },
  { icon: 'qr', when: 'In the room', what: "A QR code on the welcome card opens the same guide, for anyone in the group who didn't get the link." },
  { icon: 'home', when: 'During the stay', what: 'WiFi, the heater, breakfast timings, a bonfire for tonight, the nearest pharmacy. All answered without a call.' },
  { icon: 'chat', when: 'After checkout', what: "The same link turns into a short feedback page, open for 14 days, so you hear about the stay while it's fresh." },
]

const OWNER_BENEFITS = [
  ['phone', 'Fewer calls', 'The WiFi password, directions, checkout time and the geyser stop being phone calls.'],
  ['star', 'More revenue', 'Bonfires, dinners and experiences are on sale right where guests plan their evening.'],
  ['book', 'Same answer every time', 'New staff, night shift or the owner on leave, every guest gets the same correct information.'],
  ['check', 'Change it in seconds', "Update a timing or a number in Proppo and every guest's link shows it straight away. Nothing to reprint."],
]

export default function Guidebook() {
  const { renderCBForm, CBFComp } = useBookCallForm()

  return (
    <main className="text-ink">
      {CBFComp}

      {/* HERO */}
      <section className={HERO_SECTION}>
        <div className="w_80_90 grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <HeroBadge>Digital Guidebook</HeroBadge>
            <HeroTitle>
              Answer every guest question <Accent>before they ask.</Accent>
            </HeroTitle>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary">
              Directions, WiFi, house rules, the heater, breakfast, things to do, emergency numbers. One link on WhatsApp and one QR
              in the room. Guests feel looked after, and your phone stops ringing for the same ten questions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={LIVE_EXAMPLE} target="_blank" rel="noopener noreferrer" className={BTN_PRI}>
                Open a live guidebook
              </a>
              <button type="button" onClick={renderCBForm} className={BTN_SEC}>
                Book a demo
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-muted">Live example: INUKSUKH, a homestay near Raison in Kullu.</p>
          </div>
          <HeroPhone />
        </div>
      </section>

      {/* WHEN IT SHOWS UP */}
      <section className="bg-surface-card py-12 md:py-24">
        <div className="w_80_90">
          <SectionHeading eyebrow="When it shows up" title={<>One link that <Accent>follows the whole stay</Accent></>} />
          <ol className="relative grid gap-5 md:grid-cols-5">
            <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-line md:block">
              <span className="gb-travel absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-brand-primary" />
            </span>
            {MOMENTS.map((m) => (
              <li key={m.when} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-card text-brand-primary shadow-sm">
                  <Icon name={m.icon} />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{m.when}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{m.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION BY SECTION */}
      <section className="bg-surface-bg-alt py-12 md:py-24">
        <div className="w_80_90">
          <SectionHeading
            eyebrow="Section by section"
            title={<>What&apos;s inside, <Accent>and why it&apos;s there</Accent></>}
            sub="Tap a section to see what the guest sees, and what it does for you."
          />
          <SectionExplorer />
        </div>
      </section>

      {/* OWNER BENEFITS */}
      <section className="bg-surface-card py-12 md:py-24">
        <div className="w_80_90">
          <SectionHeading eyebrow="For owners" title={<>Write it once. <Accent>Every guest gets it.</Accent></>} />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {OWNER_BENEFITS.map(([i, t, d]) => (
              <BenefitCard key={t} icon={<Icon name={i} />} title={t} body={d} />
            ))}
          </div>
        </div>
      </section>

      {/* TWO WAYS TO OPEN */}
      <section className="bg-surface-bg py-12 md:py-24">
        <div className="w_80_90 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface-card p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">Personal link</p>
            <h3 className="mt-3 font-display text-2xl text-ink">One per booking</h3>
            <p className="mt-3 text-ink-secondary">
              Sent on WhatsApp with the booking. It greets the guest by name and, after checkout, becomes their feedback page.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface-card p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">Property link</p>
            <h3 className="mt-3 font-display text-2xl text-ink">One for the property</h3>
            <p className="mt-3 text-ink-secondary">
              The same guide without booking details. Print it as a QR on welcome cards and room doors, or paste it into your Airbnb
              messages.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-bg-alt py-12 md:py-24">
        <div className="w_80_90 flex max-w-3xl flex-col items-center text-center">
          <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
            Give your guests <Accent>a guide they&apos;ll actually use</Accent>
          </h2>
          <p className="mt-5 text-ink-secondary">The guidebook comes with Proppo. Send us your details and we&apos;ll set up the first version with you.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={renderCBForm} className={BTN_PRI}>
              Book a demo
            </button>
            <a href={LIVE_EXAMPLE} target="_blank" rel="noopener noreferrer" className={BTN_SEC}>
              See a live guidebook
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
