'use client'
import Button from './Button'
import { useBookCallForm } from '@/hooks/useForm'
import AnimatedCalendar from './AnimatedCalendar'
import BrowserFrame from './BrowserFrame'
import { Check, RefreshCw } from 'lucide-react'
import { BASE_RATE } from '@/lib/pricing'

// Above the fold: entrance animations are CSS-only (.hero-in / .hero-in-delay in globals.css)
// so the headline paints from the static HTML before hydration (framer-motion's initial
// state would ship it at opacity 0 and push LCP behind JavaScript).

function scrollToPillars() {
  document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { renderCBForm, CBFComp } = useBookCallForm()
  return (
    <>
    {CBFComp}
    <section className="relative min-h-screen flex items-center bg-surface-bg overflow-hidden">
      {/* soft brand wash behind the visual side */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(60% 50% at 75% 30%, rgba(28,75,66,0.08) 0%, transparent 70%)' }}
      />
      <div className="w_80_90 grid md:grid-cols-[1.05fr_1fr] gap-12 md:gap-10 items-center pt-28 pb-16 md:pt-24 md:pb-0 relative">
        <div className="flex flex-col items-center md:items-start gap-5 text-center md:text-left hero-in">
          <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface-card px-3 py-1 text-xs font-medium text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            Property Management System
          </span>
          <h1 className="font-display font-medium text-ink text-[34px] leading-[1.1] md:text-[44px] lg:text-[56px]">
            One system for every property, from a <span className="italic text-brand-primary">single cottage</span> to a <span className="italic text-brand-primary">full resort</span>.
          </h1>
          <p className="text-base md:text-lg text-ink-secondary max-w-xl">
            Proppo brings bookings, OTAs, payments, and guest communication into one place, built for hosts who run everything themselves, and for teams running full-service hotels.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full sm:w-auto">
            <Button styles="btn_v2_pri text-base px-7 py-3 w-full sm:w-auto" onClick={renderCBForm}>Book a demo</Button>
            <Button styles="btn_v2_sec text-base px-7 py-3 w-full sm:w-auto" onClick={scrollToPillars}>Explore the product</Button>
          </div>
          {/* quick facts: price, time to go live, platforms (same facts as /pricing and the FAQ) */}
          <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm text-ink-secondary">
            {[`From ₹${BASE_RATE}/room/month`, 'Live within a week', 'Web, iOS & Android'].map((fact) => (
              <li key={fact} className="flex items-center gap-1.5">
                <Check size={15} className="text-semantic-success" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* product visual: placeholder framed as a live app window */}
        <div className="relative hero-in-delay">
          <BrowserFrame url="pms.proppo.in/calendar">
            <AnimatedCalendar />
          </BrowserFrame>
          <div className="absolute -bottom-5 left-4 md:-left-6 flex items-center gap-3 bg-surface-card border border-line rounded-xl shadow-lg px-4 py-3">
            <span className="h-8 w-8 rounded-lg bg-brand-primary/10 flex items-center justify-center">
              <RefreshCw size={15} className="text-brand-primary" />
            </span>
            <span>
              <span className="block text-xs font-semibold text-ink">Real-time OTA sync</span>
              <span className="block text-[10px] text-ink-muted">300+ channels connected</span>
            </span>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
