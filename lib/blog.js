// Blog posts as structured content: rendered at /resources/blog/[slug], listed at
// /resources/blog, registered in lib/pages.js (sitemap, metadata) and included in
// /llms-full.txt. Block types: p, h2, ul, quote, callout.

export const BLOG_AUTHOR = 'Proppo Team'

export const POSTS = [
  {
    slug: 'run-your-property-from-your-ai-assistant',
    title: 'Run your property from your AI assistant',
    description:
      'Owners already ask AI assistants for help. Next, the assistant works with your property itself: rooms, rates, bookings and guests. How Proppo supports AI agents, and what connecting Claude will look like.',
    date: '2026-12-05',
    readingMinutes: 5,
    tags: ['AI agents', 'Product'],
    blocks: [
      {
        type: 'p',
        text: 'Plenty of property owners already open ChatGPT or Claude to draft a reply to a guest, translate a review or plan next season’s rates. The assistant is helpful, but it is guessing: it can’t see your calendar, your rooms or your bookings, so you copy and paste between tabs.',
      },
      {
        type: 'p',
        text: 'That is changing. AI assistants can now connect to the software you already use and work with your real data. For a property, that means asking your assistant a question in plain words and getting an answer from your own system, not from the internet.',
      },
      { type: 'h2', text: 'What it looks like day to day' },
      { type: 'p', text: 'Here is the kind of conversation we are building for. You type, the assistant answers from Proppo:' },
      {
        type: 'ul',
        items: [
          '“How many rooms are free this Saturday, and on which channels?”',
          '“Which guests arrive tomorrow and haven’t done web check-in yet?”',
          '“How did last month compare with the same month last year, by channel?”',
          '“Send tonight’s arrivals their guidebook link on WhatsApp.”',
          '“Block room 204 for maintenance on Monday and Tuesday.”',
        ],
      },
      {
        type: 'p',
        text: 'None of these are new things to do. They are things you already do in Proppo, from the dashboard or the mobile app. The difference is that you can ask for them the way you would ask a colleague.',
      },
      { type: 'h2', text: 'Why it works better on one system' },
      {
        type: 'p',
        text: 'An assistant is only as useful as the data it can reach. If your OTA calendar, your rates, your restaurant and your guest messages live in four different tools, the assistant sees a quarter of the picture.',
      },
      {
        type: 'p',
        text: 'Proppo already keeps all of it in one place: reservations from every OTA and your direct booking engine, live availability across virtual inventory, payments and GST reports, housekeeping, the restaurant and guest communication. One system of record is what lets an assistant give you a complete answer instead of a partial one.',
      },
      { type: 'h2', text: 'Built for agents, not bolted on' },
      {
        type: 'p',
        text: 'Proppo has native support for AI agents. Our product information is published in formats assistants read directly, and the platform is designed so an agent can work with your property data the way your team does.',
      },
      {
        type: 'callout',
        title: 'Coming soon: connect Claude directly',
        text: 'You will be able to connect Claude to your Proppo account and work with your property from the assistant you already use. Ask us about it when you book a demo.',
      },
      { type: 'h2', text: 'You stay in charge' },
      {
        type: 'p',
        text: 'Proppo already gives every person their own login and role, with 10+ roles from Owner to Housekeeping, so nobody sees more than they need. We are designing agent access around the same idea: an assistant works on your behalf, within what you are allowed to see and do, and you decide what it can touch.',
      },
      {
        type: 'quote',
        text: 'The goal isn’t to replace the front desk. It’s to make the questions you ask ten times a day take ten seconds.',
      },
      { type: 'h2', text: 'How to get ready today' },
      {
        type: 'ul',
        items: [
          'Keep everything in one place. Connect your OTAs through the channel manager so availability and bookings are complete.',
          'Fill in your property details: rooms, rate plans, and your digital guidebook. Good answers need good data.',
          'Set up roles for your team, so access is clear for people and, later, for agents.',
          'Turn on WhatsApp automation, so routine guest messages already go out on their own.',
        ],
      },
      {
        type: 'p',
        text: 'We’ll share more as connecting Claude rolls out. If you want to be among the first properties to try it, book a demo and tell us.',
      },
    ],
  },
]

export const getPost = (slug) => POSTS.find((p) => p.slug === slug) ?? null

export const postPath = (slug) => `/resources/blog/${slug}`

export const formatPostDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

// Plain markdown of a post, for /llms-full.txt
export function postToMarkdown(post) {
  const body = post.blocks
    .map((b) => {
      if (b.type === 'h2') return `### ${b.text}`
      if (b.type === 'ul') return b.items.map((i) => `- ${i}`).join('\n')
      if (b.type === 'quote') return `> ${b.text}`
      if (b.type === 'callout') return `**${b.title}.** ${b.text}`
      return b.text
    })
    .join('\n\n')
  return body
}
