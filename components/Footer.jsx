'use client'
import Image from "next/image";

import proppo_white_logo from '../public/images/proppo_logo.png'
import app_store from '../public/images/app_store.png'
import google_play_store from '../public/images/google_play_store.webp'

import Link from "next/link";
import { motion } from 'framer-motion'
import { PRODUCT_CATEGORIES, FEATURED_PRODUCTS, SOLUTIONS } from '@/constants'
import { SITE } from '@/lib/site'

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const linkClass = "hover:text-brand-primary transition-colors"
const listClass = "list-none flex flex-col gap-2.5 text-sm text-ink-secondary"
const headingClass = "text-xs font-semibold uppercase tracking-widest text-ink mb-4"

export default function Footer() {
  return (
    // extra bottom padding on mobile keeps content clear of the NavBar's sticky CTA bar
    <footer className="pt-14 pb-24 md:pb-10 bg-surface-bg-alt border-t border-line">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 w_80_90">
          <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start gap-3">
            <Image src={proppo_white_logo} height={100} width={300} className="h-8 w-auto" alt="Proppo" />
            <p className="text-[10px] text-ink-muted uppercase tracking-widest">
              Copyright &copy; Proppo. All Rights Reserved.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
              <Link target="_blank" rel="noopener noreferrer" href={SITE.playStore} title="Get it on Google Play"><Image src={google_play_store} height={100} width={100} className="h-10 w-auto" alt="Get it on Google Play"/></Link>
              <Link target="_blank" rel="noopener noreferrer" href={SITE.appStore} title="Download on the App Store"><Image src={app_store} height={100} width={100} className="h-10 w-auto" alt="Download on the App Store"/></Link>
            </div>
          </div>
          <div>
            <p className={headingClass}>Product</p>
            <ul className={listClass}>
              <li><Link href="/product" className={linkClass}>Overview</Link></li>
              {[...PRODUCT_CATEGORIES, ...FEATURED_PRODUCTS].map((item) => (
                <li key={item.name}><Link href={item.href} className={linkClass}>{item.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headingClass}>Solutions</p>
            <ul className={listClass}>
              {SOLUTIONS.map((solution) => (
                <li key={solution.name}><Link href={solution.href} className={linkClass}>{solution.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headingClass}>Company</p>
            <ul className={listClass}>
              <li><Link href="/pricing" className={linkClass}>Pricing</Link></li>
              <li><Link href="/resources" className={linkClass}>Resources</Link></li>
              <li><Link href="/resources/case-studies" className={linkClass}>Case Studies</Link></li>
              {/* plain <a>: text files, not app routes */}
              <li><a href="/llms.txt" className={linkClass} title="A plain-text summary of Proppo for AI assistants">llms.txt (for AI agents)</a></li>
            </ul>
          </div>
          <div>
            <p className={headingClass}>Legal</p>
            <ul className={listClass}>
              <li><Link href="/termsandconditions" className={linkClass}>Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link></li>
              <li><Link href="/refundandcancellation" className={linkClass}>Refund and Cancellation</Link></li>
              <li><Link href="/data-deletion" className={linkClass}>Data Policy</Link></li>
            </ul>
          </div>
          <div>
            <p className={headingClass}>Contact</p>
            <address className="not-italic">
              <ul className="list-none flex flex-col gap-2 text-xs text-ink-secondary leading-relaxed">
                <li>
                  {SITE.legalName}<br />
                  Cedar Cottages, Nepali Road<br/>
                  Mashobra-2, Shimla (HP) - 171007
                </li>
                <li><a href={`mailto:${SITE.email}`} title="Mail Us" className={linkClass}>{SITE.email}</a></li>
                <li><a href="tel:+919418855294" title="Call Us" className={linkClass}>{SITE.phoneDisplay}</a></li>
              </ul>
            </address>
          </div>
        </div>
        <div className="w_80_90 mt-10 pt-6 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs italic text-ink-muted">Built with ❤️ by Proppo</p>
          <ul className="flex items-center gap-1.5 flex-wrap list-none">
            {SITE.socials.map((link) => (
              <li key={link.name}>
                <a
                  className="flex items-center justify-center border border-line rounded-full p-2 transition duration-300 hover:border-brand-primary bg-surface-card"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.name}
                  aria-label={`Proppo on ${link.name}`}
                >
                  {/* next/image: the source PNGs are up to 140 KB; this serves ~1 KB AVIF/WebP at 16 px */}
                  <Image src={`/icons/${link.icon}.png`} alt="" width={16} height={16} className="w-4 h-4 object-contain" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </footer>
  )
}
