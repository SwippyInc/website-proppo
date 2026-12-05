'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import SceneMedia from '@/components/SceneMedia'
import { FinalCTABand } from '@/components/Sections'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

// Case Studies per proppo-site-spec.md Section 13 (tone: neutral) —
// featured Cedar Cottages quote, then the two property setups also told on /product/virtual-inventory
const STORIES = [
  {
    name: 'Cedar Cottages',
    place: 'Mashobra, Shimla',
    body: 'Two villas and a two bedroom cottage in the cedar forest. Before Proppo it ran on paper. Now one calendar sells single rooms to couples, a full villa to families, both villas to big groups and the whole place for company retreats.',
    stats: [['8', 'rooms and units'], ['4', 'combos'], ['12', 'ways to sell']],
    link: { href: '/product/virtual-inventory#try-it', label: 'Try the Cedar Cottages setup' },
  },
  {
    name: 'Chaliha Hospitality',
    place: 'Guwahati, Assam',
    body: 'Debajit Chaliha runs a six bedroom and a three bedroom home on Airbnb. He chose Proppo for virtual inventory, to sell the full homes and smaller room combinations without juggling calendars. Whichever one a guest books, the rest of his calendar takes care of itself.',
    stats: [['9', 'real rooms'], ['6', 'combos'], ['15', 'ways to sell']],
    link: { href: '/product/virtual-inventory', label: 'How virtual inventory works' },
  },
]

export default function CaseStudies() {
  return (
    <>
      <NavBar />
      <PageHero
        crumb={{ href: '/resources', label: 'Resources', current: 'Case Studies' }}
        title="Real properties, running on Proppo"
      />

      <section className="pb-12 md:pb-24 bg-surface-bg">
        <div className="w_80_90 max-w-5xl">
          <motion.div
            className="bg-surface-card border border-line rounded-3xl p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <SceneMedia
              label="Cedar Cottages, Mashobra"
              path="/assets/home/case-study-cedar-cottages.jpg"
              aspect="aspect-[4/3]"
            />
            <div>
              <p className="font-display italic text-xl leading-relaxed text-ink">
                &ldquo;Proppo brought every OTA and our direct bookings into one calendar, no more double-checking three tabs before we confirm a room.&rdquo;
              </p>
              <p className="text-sm mt-5 font-medium text-ink-secondary">Cedar Cottages, Mashobra</p>
            </div>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6 mt-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {STORIES.map((story, i) => (
              <motion.article
                key={story.name}
                className="flex flex-col rounded-2xl border border-line bg-surface-card p-6 md:p-8"
                variants={fadeInUp}
                transition={{ delay: i * 0.05 }}
              >
                <p className="text-xs uppercase tracking-widest text-ink-muted">{story.place}</p>
                <h2 className="mt-2 font-display text-2xl text-ink md:text-3xl">{story.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary md:text-base">{story.body}</p>
                <dl className="mt-auto grid grid-cols-3 gap-3 pt-6">
                  {story.stats.map(([value, label]) => (
                    <div key={label} className="rounded-xl bg-surface-bg p-3 text-center">
                      <dt className="sr-only">{label}</dt>
                      <dd className="font-display text-3xl text-brand-primary">{value}</dd>
                      <dd className="text-xs text-ink-secondary">{label}</dd>
                    </div>
                  ))}
                </dl>
                <Link href={story.link.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary">
                  {story.link.label} <ArrowRight size={14} />
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <FinalCTABand />
      <Footer />
    </>
  )
}
