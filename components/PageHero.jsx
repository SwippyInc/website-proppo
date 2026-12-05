import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

// Shared inner-page header: breadcrumb + display headline + sub, on the v2 paper background.
// The entrance is CSS-only (.hero-in in globals.css), so the headline paints from the static
// HTML before hydration; a framer-motion initial state would ship it at opacity 0 (slow LCP).
export default function PageHero({ crumb, title, sub }) {
  return (
    <div className="pt-28 md:pt-40 pb-12 md:pb-20 bg-surface-bg relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(55% 60% at 50% 0%, rgba(28,75,66,0.07) 0%, transparent 70%)' }}
      />
      <div className="w_80_90 text-center relative hero-in">
        {crumb && (
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1 text-xs md:text-sm text-ink-muted mb-5">
            <Link href={crumb.href} className="hover:text-brand-primary transition-colors">{crumb.label}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-ink-secondary" aria-current="page">{crumb.current}</span>
          </nav>
        )}
        <h1 className="font-display font-medium text-[34px] leading-[1.1] md:text-[56px] text-ink">{title}</h1>
        {sub && <p className="max-w-2xl mx-auto mt-6 text-base md:text-lg text-ink-secondary">{sub}</p>}
      </div>
    </div>
  )
}
