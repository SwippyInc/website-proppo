import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { PRODUCT_CATEGORIES, FEATURED_PRODUCTS, SOLUTIONS } from '@/constants'

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

// Branded 404: keeps visitors (and agents) moving instead of hitting a dead end.
export default function NotFound() {
  const links = [
    { name: 'Home', href: '/' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'All products', href: '/product' },
    ...FEATURED_PRODUCTS,
    ...SOLUTIONS,
    { name: 'Blog', href: '/resources/blog' },
  ]
  return (
    <>
      <NavBar />
      <main className="bg-surface-bg">
        <div className="w_80_90 max-w-3xl pt-32 pb-20 text-center md:pt-44 md:pb-28">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">Error 404</p>
          <h1 className="mt-4 font-display text-[34px] font-medium leading-[1.1] text-ink md:text-[52px]">
            This page checked out <span className="italic text-brand-primary">early.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-secondary">
            The link may be old or mistyped. Here are the places most people are looking for.
          </p>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-center justify-between rounded-xl border border-line bg-surface-card px-4 py-3 text-sm font-medium text-ink transition hover:border-brand-primary/40">
                  {l.name}
                  <ArrowRight size={14} className="text-brand-primary transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-muted">
            Looking for a product area? {PRODUCT_CATEGORIES.map((c, i) => (
              <span key={c.href}>{i > 0 && ' · '}<Link href={c.href} className="hover:text-brand-primary">{c.name}</Link></span>
            ))}
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
