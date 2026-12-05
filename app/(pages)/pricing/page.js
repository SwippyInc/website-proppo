import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import PricingCalculator from '@/components/PricingCalculator'
import FaqSection from '@/components/FaqSection'
import { PRICING_FAQ } from '@/lib/faq'
import { BASE_RATE, MODULES, FLOOR_BASE, FLOOR_WITH_CHANNEL, ENTERPRISE_ROOM_THRESHOLD, ANNUAL_DISCOUNT, formatINR } from '@/lib/pricing'

// Server component. The calculator is interactive (client); the rate card below it is
// static HTML with the same numbers (lib/pricing.js), so search engines and AI agents
// can read the full price list without operating the slider.
export default function Pricing() {
  return (
    <>
      <NavBar />
      <main>
        <PageHero
          title={<>Price it the way <span className="italic text-brand-primary">you&apos;ll actually run it.</span></>}
          sub="Pick your room count and the modules your property needs. No bundles you won't use."
        />

        <section className="py-12 md:py-20 bg-surface-bg">
          <div className="w_80_90 max-w-5xl">
            <PricingCalculator />
            <p className="text-center text-xs text-ink-muted mt-8">
              Estimate only · final pricing confirmed at onboarding · GST extra as applicable
            </p>
          </div>
        </section>

        <section id="rate-card" className="py-12 md:py-20 bg-surface-card scroll-mt-24">
          <div className="w_80_90 max-w-3xl">
            <div className="text-center mb-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">Rate card</p>
              <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
                Every price, <span className="italic text-brand-primary">in one table</span>
              </h2>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Proppo pricing per module, in Indian rupees, excluding GST</caption>
                <thead className="bg-surface-bg text-xs uppercase tracking-widest text-ink-muted">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Module</th>
                    <th scope="col" className="px-5 py-3 font-semibold">What it covers</th>
                    <th scope="col" className="px-5 py-3 font-semibold text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">Base PMS</th>
                    <td className="px-5 py-4 text-ink-secondary">Reservations, front office, availability, finance &amp; GST</td>
                    <td className="px-5 py-4 text-right font-mono text-ink whitespace-nowrap">₹{BASE_RATE} / room / month</td>
                  </tr>
                  {MODULES.map((m) => (
                    <tr key={m.id}>
                      <th scope="row" className="px-5 py-4 font-semibold text-ink">{m.title}</th>
                      <td className="px-5 py-4 text-ink-secondary">{m.desc}</td>
                      <td className="px-5 py-4 text-right font-mono text-ink whitespace-nowrap">
                        {m.flat ? `₹${formatINR(m.rate)} / month` : `+₹${m.rate} / room / month`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-ink-secondary sm:grid-cols-2">
              <li>Minimum billing: ₹{formatINR(FLOOR_BASE)}/month (₹{formatINR(FLOOR_WITH_CHANNEL)} with Channel Manager)</li>
              <li>Annual billing: {ANNUAL_DISCOUNT * 100}% off</li>
              <li>{ENTERPRISE_ROOM_THRESHOLD}+ rooms or multiple properties: custom pricing</li>
              <li>GST extra as applicable</li>
            </ul>
          </div>
        </section>

        <FaqSection title={<>Pricing, <span className="italic text-brand-primary">answered</span></>} items={PRICING_FAQ} />
      </main>
      <Footer />
    </>
  )
}
