import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Footer from "@/components/Footer"
import NavBar from "@/components/NavBar"
import PageHero from "@/components/PageHero"
import { FinalCTABand } from "@/components/Sections"
import { PRODUCT_CATEGORIES, FEATURED_PRODUCTS } from "@/constants"

// Product overview (server component). Categories + interactive deep dives come from constants.js.
export default function Product() {
  return (
    <>
      <NavBar />
      <main>
        <PageHero
          crumb={{ href: '/', label: 'Home', current: 'Product' }}
          title={<>Every tool a property <span className="italic text-brand-primary">runs on</span></>}
          sub="Proppo isn't a checklist of modules. It's the set of tools that run a property day to day. Explore by what you're trying to get done, not by feature name."
        />

        <section className="bg-surface-bg pb-12 md:pb-20">
          <div className="w_80_90">
            <h2 className="sr-only">Product areas</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRODUCT_CATEGORIES.map((category) => {
                const Icon = category.icon
                return (
                  <li key={category.name}>
                    <Link
                      href={category.href}
                      className="group flex h-full flex-col rounded-2xl border border-line bg-surface-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg"
                    >
                      <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10">
                        <Icon className="text-brand-primary" size={20} aria-hidden="true" />
                      </span>
                      <span className="mb-2 text-lg font-semibold text-ink">{category.name}</span>
                      <span className="text-sm text-ink-secondary">{category.desc}</span>
                      <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-brand-primary">
                        Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section className="bg-surface-card py-12 md:py-20">
          <div className="w_80_90">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">Try it live</p>
              <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
                See it working, <span className="italic text-brand-primary">before the demo</span>
              </h2>
            </div>
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {FEATURED_PRODUCTS.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="group flex h-full flex-col gap-3 rounded-2xl border border-brand-primary/25 bg-brand-primary/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg"
                    >
                      <span className="flex items-center gap-2 font-semibold text-ink">
                        <Icon size={18} className="text-brand-primary" aria-hidden="true" />
                        {item.name}
                      </span>
                      <span className="text-sm text-ink-secondary">{item.desc}</span>
                      <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-brand-primary">
                        Open <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <FinalCTABand />
      </main>
      <Footer />
    </>
  )
}
