import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Default social / chat-preview card for every page (WhatsApp, LinkedIn, Slack, X, AI chat link previews).
// Rendered once at build time. X falls back to og:image when no twitter-image is set.
export const alt = 'Proppo: one system for every property, from a single cottage to a full resort'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/images/proppo_logo.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`
  const chips = ['PMS', 'Channel Manager', 'Virtual Inventory', 'Booking Engine', 'WhatsApp']

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f3f0ff 60%, #e6deff 100%)',
          color: '#211E19',
          fontFamily: 'sans-serif',
        }}
      >
        <img src={logoSrc} alt="" height={56} style={{ height: 56, width: 'auto', objectFit: 'contain', alignSelf: 'flex-start' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, display: 'flex', flexWrap: 'wrap' }}>
            One system for every property,&nbsp;<span style={{ color: '#6840ff' }}>from a single cottage to a full resort.</span>
          </div>
          <div style={{ fontSize: 28, color: '#5C574D' }}>Property management software for hotels, villas & homestays in India</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {chips.map((c) => (
              <div key={c} style={{ display: 'flex', fontSize: 22, padding: '8px 18px', borderRadius: 999, background: '#ffffff', border: '1px solid #E3DDCE', color: '#211E19' }}>
                {c}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: '#6840ff' }}>proppo.in</div>
        </div>
      </div>
    ),
    size
  )
}
