# WhatsApp Automation live demo

The page lives at `/product/whatsapp-automation` (`components/WhatsAppAutomation.jsx`). This doc is
the contract for the bot behind the demo number, from the original design handoff.

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_PROPPO_DEMO_WA` | Demo WhatsApp number, digits only with country code (e.g. `919876543210`). **Use a separate number, never the production one.** While unset, the live-demo card shows a "Book a demo" fallback instead of a WhatsApp link. |
| `NEXT_PUBLIC_PROPPO_DEMO_SESSION` | Optional. Endpoint the page POSTs `{ code, name, flow, source }` to before opening WhatsApp, so the bot can greet the visitor by the name they typed. |

Both are inlined at build time: set them in the Vercel project, then redeploy.

## How the demo works

1. The visitor picks a starting point (booking confirmation or sales proposal) and optionally types a first name
   (letters, spaces and dots only, max 25 characters; sanitised client-side).
2. **Try it on WhatsApp** makes a code like `B4821` (`B` = booking flow, `P` = proposal flow).
3. On mobile WhatsApp opens straight away. On desktop a QR code is shown (the `qrcode-generator` library is
   loaded only at that moment), plus a link for WhatsApp on the computer.
4. The prefilled message is:
   ```
   Hi Proppo! Show me the WhatsApp demo 👋
   Code: B4821
   ```

## Bot (webhook on the demo number)

On an inbound message:

- Match `/Code:\s*([BP]\d{4})/`. No match → reply with a short "type DEMO to start" message.
- Look up the session for that code (name, flow). Fall back to the WhatsApp profile name, and to the flow from the first letter.
- Send stage 1 as an **interactive button message** (free text, no template needed: the user opened the window).
- Each button reply moves to the next stage: proposal → confirmation → web check-in → upsell → checkout → remarket.
  The copy for every stage is in `STAGES` / `PROPOSAL_STAGE` in `components/WhatsAppAutomation.jsx`; keep the bot copy in sync.
- Every message says it's a demo from a demo property, and all links go to dummy pages.
- `STOP` ends the flow and suppresses the number.

## Limits

- Session endpoint: rate limit per IP (e.g. 10 per hour), validate the `code` format, strip the name to letters and spaces, 25 chars.
- Webhook: one demo run per phone number per 7 days, a daily cap on total runs, fixed scripted replies only (no AI on this number).
- Store the inbound message and timestamp as the consent record; that is also the lead (number + name + flow + source).
