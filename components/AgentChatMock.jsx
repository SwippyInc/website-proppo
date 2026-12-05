// Illustrative chat between a property owner and an AI assistant connected to Proppo.
// Static markup (no hooks), so it renders on the server and costs no JavaScript.

const MESSAGES = [
  { from: 'you', text: 'How many rooms are free this Saturday?' },
  {
    from: 'ai',
    text: '3 of 12 rooms are free on Saturday: Deluxe 201, Deluxe 204 and the Garden Cottage. They are open on Booking.com, Airbnb and your website.',
  },
  { from: 'you', text: 'Who arrives tomorrow without web check-in?' },
  { from: 'ai', text: '2 guests: R. Mehta (Deluxe 201) and A. Khan (Cottage). Want me to send them the check-in link on WhatsApp?' },
]

export default function AgentChatMock({ className = '' }) {
  return (
    <figure className={`rounded-2xl border border-line bg-surface-card p-4 shadow-xl md:p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary/10 font-display text-sm text-brand-primary">
            AI
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">Your AI assistant</p>
            <p className="text-[11px] text-ink-muted">connected to Proppo</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-semantic-success/10 px-2.5 py-1 text-[11px] font-medium text-semantic-success">
          <span className="h-1.5 w-1.5 rounded-full bg-semantic-success" /> Live data
        </span>
      </div>
      <ol className="flex flex-col gap-2.5">
        {MESSAGES.map((m, i) => (
          <li
            key={i}
            className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
              m.from === 'you'
                ? 'self-end rounded-br-md bg-brand-primary text-ink-inverse'
                : 'self-start rounded-bl-md border border-line bg-surface-bg text-ink'
            }`}
          >
            <span className="sr-only">{m.from === 'you' ? 'Owner: ' : 'Assistant: '}</span>
            {m.text}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-center text-[11px] text-ink-muted">Illustration of an AI assistant working with Proppo</figcaption>
    </figure>
  )
}
