import { FaqJsonLd } from '@/components/JsonLd'

// FAQ block built on native <details>/<summary>: no JavaScript, keyboard accessible,
// and every answer is in the static HTML for search engines and AI agents.
// Also emits matching FAQPage JSON-LD. Copy lives in lib/faq.js.
export default function FaqSection({ id = 'faq', eyebrow = 'Questions', title, items, className = 'bg-surface-bg-alt', openFirst = true }) {
  return (
    <section id={id} className={`py-12 md:py-24 scroll-mt-24 ${className}`}>
      <FaqJsonLd items={items} />
      <div className="w_80_90 max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">{eyebrow}</p>
          <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">{title}</h2>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((f, i) => (
            <details
              key={f.q}
              open={openFirst && i === 0}
              className="group rounded-2xl border border-line bg-surface-card open:border-brand-primary/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <h3 className="text-base">{f.q}</h3>
                <span aria-hidden="true" className="shrink-0 text-xl leading-none text-brand-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
