// Shared building blocks for the product deep-dive pages
// (/product/virtual-inventory, /product/whatsapp-automation, /product/guidebook).
// No hooks, so they work from server and client components alike.

export const BTN_PRI = 'btn btn_v2_pri inline-flex items-center justify-center gap-2 px-7 py-3 text-base'
export const BTN_SEC = 'btn btn_v2_sec inline-flex items-center justify-center gap-2 bg-surface-card px-7 py-3 text-base'

// Hero top padding clears the fixed NavBar
export const HERO_SECTION = 'relative overflow-hidden bg-surface-bg pt-28 pb-16 md:pt-36 md:pb-24'

export function HeroBadge({ children }) {
  return (
    <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-3 py-1 text-xs text-ink-secondary">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
      {children}
    </span>
  )
}

export function HeroTitle({ children }) {
  return <h1 className="font-display text-[34px] font-medium leading-[1.1] text-ink md:text-[44px] lg:text-[56px]">{children}</h1>
}

export function SectionHeading({ eyebrow, title, sub, className = 'mb-12' }) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">{title}</h2>
      {sub && <p className="mt-5 text-ink-secondary">{sub}</p>}
    </div>
  )
}

export function Accent({ children }) {
  return <em className="text-brand-primary">{children}</em>
}

export function BenefitCard({ icon, title, body }) {
  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">{icon}</div>
      <div>
        <h3 className="mb-1 font-semibold leading-snug text-ink">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-secondary">{body}</p>
      </div>
    </div>
  )
}

// A phone outline for the in-page product mockups
export function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`relative mx-auto w-[300px] max-w-full rounded-[2.6rem] border border-line bg-ink p-2.5 shadow-2xl ${className}`}>
      {children}
    </div>
  )
}
