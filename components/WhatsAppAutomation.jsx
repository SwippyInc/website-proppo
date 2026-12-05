'use client'

/**
 * Proppo · WhatsApp Automation page with a live demo (route: /product/whatsapp-automation).
 * Ported from the design handoff (WhatsAppAutomation.tsx); see docs/whatsapp-demo.md for the bot side.
 *
 * Env (inlined at build time):
 *   NEXT_PUBLIC_PROPPO_DEMO_WA        demo WhatsApp number, digits only with country code, e.g. 919876543210.
 *                                     Use a dedicated demo number, never the production one. While unset, the
 *                                     live-demo card offers a guided demo instead of a dead WhatsApp link.
 *   NEXT_PUBLIC_PROPPO_DEMO_SESSION   optional endpoint that stores {code, name, flow, source} so the bot can greet by name
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useBookCallForm } from '@/hooks/useForm'
import { useAutoAdvance } from '@/hooks/useAutoAdvance'
import { Accent, BenefitCard, BTN_PRI, BTN_SEC, HERO_SECTION, HeroBadge, HeroTitle, PhoneFrame, SectionHeading } from '@/components/Explainer'

/* ───────────────────────── config ───────────────────────── */

const DEMO_WA_NUMBER = (process.env.NEXT_PUBLIC_PROPPO_DEMO_WA ?? '').replace(/\D/g, '')
const SESSION_ENDPOINT = process.env.NEXT_PUBLIC_PROPPO_DEMO_SESSION ?? ''
const DEMO_HOTEL = 'Demo Hills Retreat'

const PROPOSAL_STAGE = {
  key: 'proposal',
  label: 'Proposal',
  when: 'Before booking',
  text: (n) =>
    `Hi ${n}, here's your stay proposal from ${DEMO_HOTEL} 🏡\n\n2 nights · Deluxe Valley View · 2 guests\n₹8,000 + GST, breakfast included\n\nThis rate is held for 48 hours.`,
  buttons: ['Confirm & pay', 'Talk to us'],
}

const STAGES = [
  {
    key: 'confirm',
    label: 'Confirmation',
    when: 'Instantly',
    text: (n) => `Hi ${n}! 🎉 Your stay at ${DEMO_HOTEL} is confirmed.\n\n📅 12 to 14 Dec · Deluxe Valley View\n👥 2 guests · Booking ID DHR1042`,
    buttons: ['View booking', 'Get directions'],
  },
  {
    key: 'checkin',
    label: 'Web check in',
    when: '2 days before',
    text: () => `Your trip is 2 days away! ⛰️\n\nSkip the wait at the desk. Upload your ID and check in online, it takes under a minute.`,
    buttons: ['Check in online'],
  },
  {
    key: 'upsell',
    label: 'Upsell',
    when: 'Day of arrival',
    text: () => `Want to make it special? ✨\n\n🔥 Bonfire evening · ₹800\n🕑 Late checkout till 2 pm · ₹500\n🍳 Breakfast in bed · ₹350`,
    buttons: ['Add bonfire', 'Late checkout'],
  },
  {
    key: 'checkout',
    label: 'Checkout',
    when: 'On departure',
    text: (n) => `Thank you for staying with us, ${n} 🙏\n\nYour GST invoice for ₹9,440 is ready. Safe travels!`,
    buttons: ['Download invoice', 'Leave a review'],
  },
  {
    key: 'remarket',
    label: 'Remarket',
    when: 'Weeks later',
    text: (n) =>
      `Snow season is here ❄️\n\n${n}, as a returning guest you get 15% off when you book direct with us in January. No OTA fees, best rate guaranteed.`,
    buttons: ['Book again'],
  },
]

const JOURNEY = [PROPOSAL_STAGE, ...STAGES]

// One-line summary of what each message does, so the journey reads as text (and for crawlers/agents)
const STAGE_SUMMARY = {
  proposal: 'A priced stay proposal with a hold on the rate and a one-tap confirm.',
  confirm: 'A branded confirmation with dates, room, guests and booking ID.',
  checkin: 'The web check-in link, so guests upload ID before they arrive.',
  upsell: 'Bonfires, late checkout and meals offered at the right moment.',
  checkout: 'A thank-you with the GST invoice and a review request.',
  remarket: 'A book-direct offer that brings past guests back.',
}

const BENEFITS = [
  {
    icon: 'bolt',
    title: 'Instant, branded confirmations',
    body: "Every booking gets a WhatsApp message in your property's name within seconds. Guests feel taken care of before they even pack.",
  },
  {
    icon: 'rupee',
    title: 'Extra revenue on autopilot',
    body: 'Bonfires, late checkouts, meals and transfers offered at the right moment. Guests tap a button, you earn more per stay.',
  },
  {
    icon: 'star',
    title: 'More reviews, more repeat guests',
    body: 'A friendly nudge after checkout brings in reviews, and timely offers bring past guests back to book direct.',
  },
  {
    icon: 'clock',
    title: 'Nobody on your team types a thing',
    body: 'Messages go out from Proppo on their own, triggered by bookings, check ins and checkouts. Your staff stays free for guests.',
  },
]

/* ───────────────────────── helpers ───────────────────────── */

function cleanName(raw) {
  return raw.replace(/[^\p{L}\s.]/gu, '').replace(/\s+/g, ' ').slice(0, 25)
}

function makeCode(flow) {
  const n = new Uint32Array(1)
  crypto.getRandomValues(n)
  return `${flow === 'proposal' ? 'P' : 'B'}${(n[0] % 9000) + 1000}`
}

function isMobile() {
  return typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
}

function waLink(code) {
  const text = `Hi Proppo! Show me the WhatsApp demo 👋\nCode: ${code}`
  return `https://wa.me/${DEMO_WA_NUMBER}?text=${encodeURIComponent(text)}`
}

/* ───────────────────────── icons ───────────────────────── */

function Icon({ name, className = 'h-5 w-5' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  switch (name) {
    case 'bolt':
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
    case 'rupee':
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l9 7" /></svg>
    case 'star':
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z" /></svg>
    case 'clock':
      return <svg viewBox="0 0 24 24" className={className} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
    case 'shield':
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
    case 'arrow':
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    case 'wa':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
        </svg>
      )
    default:
      return null
  }
}

/* ───────────────────────── QR (library loaded only when a QR is shown) ───────────────────────── */

function QrCode({ value, size = 176 }) {
  const [svg, setSvg] = useState('')
  useEffect(() => {
    let live = true
    import('qrcode-generator').then(({ default: qrcode }) => {
      const qr = qrcode(0, 'M')
      qr.addData(value)
      qr.make()
      if (live) setSvg(qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }))
    })
    return () => {
      live = false
    }
  }, [value])
  return (
    <div
      aria-label="QR code that opens WhatsApp with your demo message"
      role="img"
      style={{ width: size, height: size }}
      className="[&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

/* ───────────────────────── phone mockup ───────────────────────── */

function ChatBubble({ stage, name }) {
  return (
    <div className="wa-pop max-w-[88%] self-start">
      <div className="rounded-lg rounded-tl-none bg-white px-3 py-2 text-[13px] leading-snug text-[#111b21] shadow-sm">
        <p className="whitespace-pre-line">{stage.text(name)}</p>
        <p className="mt-1 text-right text-[10px] text-[#667781]">10:42</p>
      </div>
      <div className="mt-0.5 flex flex-col gap-0.5">
        {stage.buttons.map((b) => (
          <div key={b} className="rounded-lg bg-white py-1.5 text-center text-[13px] font-medium text-[#027eb5] shadow-sm">
            {b}
          </div>
        ))}
      </div>
    </div>
  )
}

function PhoneMockup({ stage, name }) {
  return (
    <PhoneFrame>
      <div className="overflow-hidden rounded-[2.1rem] bg-[#efeae2]">
        <div className="flex items-center gap-3 bg-[#008069] px-4 pb-3 pt-6 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 font-display text-sm">DH</div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{DEMO_HOTEL}</p>
            <p className="text-[11px] text-white/75">Business account · via Proppo</p>
          </div>
        </div>
        <div className="flex h-[400px] flex-col gap-2 overflow-hidden px-3 py-4" aria-live="polite">
          <div className="self-center rounded-md bg-[#ffeecd] px-2.5 py-1 text-[10px] text-[#54656f]">{stage.when}</div>
          <ChatBubble key={stage.key} stage={stage} name={name} />
        </div>
      </div>
    </PhoneFrame>
  )
}

// Self-playing hero phone; its own state so the 3.8 s ticks don't re-render the page.
function HeroDemo({ stages, name }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = useCallback(() => setActive((a) => (a + 1) % stages.length), [stages.length])
  const ref = useAutoAdvance(next, 3800, !paused)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <PhoneMockup stage={stages[active]} name={name} />
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Show a stage of the guest journey">
        {stages.map((s, i) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i)
              setPaused(true)
            }}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              i === active
                ? 'border-brand-primary bg-brand-primary text-ink-inverse'
                : 'border-line bg-surface-card text-ink-secondary hover:border-brand-primary/40'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── live demo card ───────────────────────── */

function LiveDemoCard({ flow, setFlow, name, setName, onBookDemo }) {
  const [code, setCode] = useState(null)
  const [mobile, setMobile] = useState(false)

  function startDemo() {
    const c = makeCode(flow)
    const m = isMobile()
    setMobile(m)
    setCode(c)
    if (SESSION_ENDPOINT) {
      fetch(SESSION_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: c, name: cleanName(name).trim(), flow, source: 'website' }),
        keepalive: true,
      }).catch(() => {})
    }
    if (m) window.location.href = waLink(c)
  }

  if (!DEMO_WA_NUMBER) {
    // Demo number not configured for this deployment: offer a guided demo instead of a broken link
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface-card p-6 text-center shadow-lg md:p-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1a9e4b]">
          <Icon name="wa" className="h-6 w-6" />
        </div>
        <p className="font-display text-2xl font-medium text-ink">See it on a call</p>
        <p className="mt-2 max-w-sm text-sm text-ink-secondary">
          Book a demo and we&apos;ll send the full guest journey to your WhatsApp while we walk you through it.
        </p>
        <button type="button" onClick={onBookDemo} className={`${BTN_PRI} mt-6`}>
          Book a demo
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col justify-center rounded-2xl border border-line bg-surface-card p-6 shadow-lg md:p-8">
      {!code ? (
        <>
          <p id="demo-flow-label" className="mb-3 text-sm font-semibold text-ink">Start the demo with</p>
          <div role="radiogroup" aria-labelledby="demo-flow-label" className="mb-6 grid grid-cols-2 gap-1 rounded-full border border-line bg-surface-bg p-1">
            {[
              ['booking', 'A booking confirmation'],
              ['proposal', 'A sales proposal'],
            ].map(([f, label]) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={flow === f}
                onClick={() => setFlow(f)}
                className={`rounded-full px-3 py-2 text-sm transition ${flow === f ? 'bg-brand-primary text-ink-inverse' : 'text-ink-secondary hover:text-ink'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <label htmlFor="demo-name" className="mb-2 block text-sm font-semibold text-ink">
            Your first name <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id="demo-name"
            value={name}
            onChange={(e) => setName(cleanName(e.target.value))}
            maxLength={25}
            autoComplete="given-name"
            placeholder="So the messages greet you by name"
            className="w-full rounded-xl border border-line bg-surface-card px-4 py-3 text-ink outline-none transition placeholder:text-ink-muted focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10"
          />

          <button
            type="button"
            onClick={startDemo}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-7 py-3.5 text-base font-medium text-white transition hover:opacity-90"
          >
            <Icon name="wa" className="h-5 w-5" />
            Try it on WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-ink-muted">No forms, no OTP. Your number is shared only when you send the message.</p>
        </>
      ) : (
        <div className="flex flex-col items-center text-center" aria-live="polite">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1a9e4b]">
            <Icon name="wa" className="h-6 w-6" />
          </div>
          <p className="font-display text-2xl font-medium text-ink">{mobile ? 'Opening WhatsApp…' : 'Scan with your phone'}</p>
          <p className="mt-2 max-w-sm text-sm text-ink-secondary">
            {mobile
              ? "If WhatsApp didn't open, tap the button below. Then just hit send."
              : 'Open your phone camera and point it at the code. WhatsApp opens with your message ready to send.'}
          </p>

          {!mobile && (
            <div className="mt-6 rounded-2xl border border-line bg-white p-4">
              <QrCode value={waLink(code)} />
            </div>
          )}

          <p className="mt-5 text-xs uppercase tracking-widest text-ink-muted">Your demo code</p>
          <p className="mt-1 font-mono text-lg font-semibold tracking-wider text-ink">{code}</p>

          <a
            href={waLink(code)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-6 py-2.5 text-sm text-ink transition hover:border-brand-primary/40"
          >
            {mobile ? 'Open WhatsApp' : 'Or open WhatsApp on this computer'}
            <Icon name="arrow" className="h-4 w-4" />
          </a>
          <button type="button" onClick={() => setCode(null)} className="mt-4 text-xs text-ink-muted underline underline-offset-4 hover:text-ink">
            Start over
          </button>
        </div>
      )}
    </div>
  )
}

/* ───────────────────────── page ───────────────────────── */

export default function WhatsAppAutomation() {
  const { renderCBForm, CBFComp } = useBookCallForm()
  const [flow, setFlow] = useState('booking')
  const [name, setName] = useState('')
  const demoRef = useRef(null)

  const stages = flow === 'proposal' ? JOURNEY : STAGES
  const displayName = name.trim() || 'Riya'

  return (
    <main className="text-ink">
      {CBFComp}

      {/* HERO */}
      <section className={HERO_SECTION}>
        <div className="w_80_90 grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <HeroBadge>WhatsApp Automation</HeroBadge>
            <HeroTitle>
              Your guests live on WhatsApp. <Accent>Meet them there.</Accent>
            </HeroTitle>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary">
              Proppo sends confirmations, check in links, offers, invoices and return visit deals in your property&apos;s name, at
              exactly the right moment. Your hotel feels personal and premium, and nobody has to type a single message.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => demoRef.current?.scrollIntoView({ behavior: 'smooth' })} className={BTN_PRI}>
                Try it on your phone <Icon name="arrow" className="h-4 w-4" />
              </button>
              <button type="button" onClick={renderCBForm} className={BTN_SEC}>
                Book a demo
              </button>
            </div>
          </div>

          {/* key resets the step-through when the visitor switches flow below */}
          <HeroDemo key={flow} stages={stages} name={displayName} />
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-surface-card py-12 md:py-24">
        <div className="w_80_90">
          <SectionHeading
            eyebrow="Why it matters"
            title={<>The small property that <Accent>feels like a big brand</Accent></>}
            sub="Guests judge a stay long before they arrive. Quick, warm, well timed messages make your property stand out from the ones that go quiet after the OTA booking."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <BenefitCard key={b.title} icon={<Icon name={b.icon} />} title={b.title} body={b.body} />
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="bg-surface-bg-alt py-12 md:py-24">
        <div className="w_80_90">
          <SectionHeading eyebrow="The guest journey" title={<>One booking, <Accent>six perfect moments</Accent></>} />
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {JOURNEY.map((s, i) => (
              <li key={s.key} className="relative rounded-2xl border border-line bg-surface-card p-5">
                <span aria-hidden="true" className="font-display text-3xl text-line-strong">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-semibold text-ink">{s.label}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink-muted">{s.when}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{STAGE_SUMMARY[s.key]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* LIVE DEMO */}
      <section ref={demoRef} id="live-demo" className="scroll-mt-24 bg-surface-card py-12 md:py-24">
        <div className="w_80_90 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">Live demo</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              Be the guest. <Accent>See it on your own WhatsApp.</Accent>
            </h2>
            <p className="mt-5 text-ink-secondary">
              Send us one message and you&apos;ll get the real messages your guests would get, from a demo property. Tap the buttons
              to move through every stage at your own pace.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                ['Send the message', 'WhatsApp opens with your demo code already typed in. Just hit send.'],
                ['Get your first message', `${DEMO_HOTEL} replies within seconds.`],
                ['Tap through the stay', 'Move from booking to checkout to the return visit offer.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-semibold text-brand-primary">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="text-sm text-ink-secondary">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-surface-bg p-4 text-sm text-ink-secondary">
              <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
              <p>
                We only message you after you message us. {DEMO_HOTEL} is a demo property, so nothing you see is a real booking or a
                real payment. Reply STOP at any time.
              </p>
            </div>
          </div>

          <LiveDemoCard flow={flow} setFlow={setFlow} name={name} setName={setName} onBookDemo={renderCBForm} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-bg py-12 md:py-24">
        <div className="w_80_90 flex max-w-3xl flex-col items-center text-center">
          <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
            Want this running for <Accent>your property?</Accent>
          </h2>
          <p className="mt-5 text-ink-secondary">
            WhatsApp automation comes built into Proppo. We set it up with your property name and your messages.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={renderCBForm} className={BTN_PRI}>
              Book a demo
            </button>
            <Link href="/pricing" className={BTN_SEC}>
              See pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
