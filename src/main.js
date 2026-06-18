// Homepage entry. Wires the header, footer, hero, generator mock, and the
// home page sections (Tools / Packs / Guides / Why-use / Popular workflows /
// About preview).

import './style.css'
import { mountHeader } from './components/header.js'
import { mountFooter } from './components/footer.js'
import { mountGenerator } from './components/generator.js'
import { toolCard, packCard, guideCard, sectionHead } from './components/cards.js'
import { tools } from './data/tools.js'
import { packs } from './data/packs.js'
import { guides } from './data/guides.js'
import { h } from './utils/dom.js'

function mountHero(root) {
  const slot = root.querySelector('#hero')
  if (!slot) return

  const pills = ['No login required', '100% free', 'Works offline', 'Built for Shorts & TikTok']
    .map((p) => h('span', { class: 'hero__pill' }, p))

  const hero = h('section', { class: 'hero' }, [
    h('div', { class: 'container hero__inner' }, [
      h('div', { class: 'hero__copy' }, [
        h('span', { class: 'eyebrow' }, 'Free Studio · No API'),
        h('h1', { class: 'h-display hero__title' }, [
          'Create AI video prompts, ',
          h('span', { class: 'text-grad' }, 'Shorts scripts'),
          ', and thumbnail ideas in seconds.',
        ]),
        h('p', { class: 'hero__sub' },
          'Free creator tools for AI video makers, YouTube Shorts creators, and storytellers. ' +
          'Generate hooks, scripts, prompts, titles, descriptions, hashtags, and thumbnail ideas ' +
          'without paying for an AI API.'),
        h('div', { class: 'hero__ctas' }, [
          h('a', { class: 'btn btn--primary btn--lg', href: '/tools/video-prompt/' }, 'Start Creating'),
          h('a', { class: 'btn btn--ghost btn--lg', href: '/packs/' }, 'Explore Prompt Packs'),
        ]),
        h('div', { class: 'hero__pills' }, pills),
      ]),
      h('div', { class: 'hero__visual', 'aria-hidden': 'true' }, [
        h('span', { class: 'hero__chip' }, [
          h('span', { style: { width: '6px', height: '6px', borderRadius: '999px', background: 'var(--accent-cyan)', boxShadow: '0 0 8px var(--accent-cyan)' } }),
          'Live preview',
        ]),
        visualStat('Generators shipped', '4'),
        visualStat('Prompt packs', '6'),
        visualStat('Guides in progress', '5'),
        visualTag(),
      ]),
    ]),
  ])
  slot.appendChild(hero)
}

function visualStat(label, value) {
  return h('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 16px',
      borderRadius: '12px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--border-1)',
    },
  }, [
    h('span', { style: { color: 'var(--text-3)', fontSize: '13px', fontWeight: '500' } }, label),
    h('strong', { style: { fontSize: '20px', fontWeight: '800', letterSpacing: '-0.02em' } }, value),
  ])
}

function visualTag() {
  const items = ['Sora', 'Veo', 'Runway', 'Pika', 'Kling']
  return h('div', {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      padding: '14px',
      borderRadius: '12px',
      background: 'rgba(255,255,255,0.02)',
      border: '1px dashed var(--border-2)',
    },
  }, [
    h('span', {
      style: {
        fontSize: '12px',
        color: 'var(--text-3)',
        fontWeight: '600',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        width: '100%',
        marginBottom: '4px',
      },
    }, 'Works with'),
    ...items.map((it) =>
      h('span', {
        style: {
          padding: '4px 10px',
          fontSize: '12px',
          color: 'var(--text-1)',
          background: 'rgba(168,85,247,0.10)',
          border: '1px solid rgba(168,85,247,0.30)',
          borderRadius: '999px',
        },
      }, it)
    ),
  ])
}

function mountToolsSection(root) {
  const slot = root.querySelector('#tools-section')
  if (!slot) return
  const grid = h('div', { class: 'tool-grid' },
    tools.map(toolCard)
  )
  slot.appendChild(h('div', { class: 'container' }, [
    sectionHead({
      eyebrow: 'Toolkit',
      title: 'Built for every step of the AI video workflow',
      sub: 'Phase 1 ships the foundations. Every tool will plug into the same engine in Phase 2.',
      cta: { href: '/about/', label: 'How it works' },
    }),
    grid,
  ]))
}

function mountPacksSection(root) {
  const slot = root.querySelector('#packs-section')
  if (!slot) return
  const grid = h('div', { class: 'pack-grid' },
    packs.slice(0, 3).map(packCard)
  )
  slot.appendChild(h('div', { class: 'container' }, [
    sectionHead({
      eyebrow: 'Prompt Packs',
      title: 'Curated prompt bundles, ready to remix',
      sub: 'Pick a vibe. Each pack comes with 25 starter prompts you can drop straight into the generator.',
      cta: { href: '/packs/', label: 'View all packs' },
    }),
    grid,
  ]))
}

function mountGuidesSection(root) {
  const slot = root.querySelector('#guides-section')
  if (!slot) return
  const grid = h('div', { class: 'guide-grid' },
    guides.slice(0, 3).map(guideCard)
  )
  slot.appendChild(h('div', { class: 'container' }, [
    sectionHead({
      eyebrow: 'Guides',
      title: 'Field notes from the studio',
      sub: 'Short, focused reads on hooks, prompts, retention, and the AI video stack — no fluff.',
      cta: { href: '/guides/', label: 'Browse guides' },
    }),
    grid,
  ]))
}

function mountWhySection(root) {
  const slot = root.querySelector('#why-section')
  if (!slot) return

  const cards = [
    {
      icon: '✦',
      title: 'Free, no login',
      body: 'No accounts. No credit card. No surprise trials. Open the page and start generating.',
    },
    {
      icon: '▶',
      title: 'Built for Shorts & AI video',
      body: 'Every generator is tuned for the 9:16, 30–60 second, hook-driven format that wins today.',
    },
    {
      icon: '⌘',
      title: 'Prompt + script + thumbnail workflow',
      body: 'Stop switching between five tools. Get the prompt, the script, and the thumbnail in one pass.',
    },
    {
      icon: '★',
      title: 'Works without API cost',
      body: 'All generators run in your browser with curated template banks. No AI bill — ever.',
    },
  ]

  const grid = h('div', { class: 'why-grid' },
    cards.map((c) =>
      h('div', { class: 'why-card' }, [
        h('span', { class: 'why-card__icon' }, c.icon),
        h('h3', { class: 'why-card__title' }, c.title),
        h('p', { class: 'why-card__body' }, c.body),
      ])
    )
  )

  slot.appendChild(h('div', { class: 'container' }, [
    sectionHead({
      eyebrow: 'Why PromptCut Studio',
      title: 'A real studio for AI-first creators.',
      sub: 'No paywalls, no logins, no API bills. Just the tools you need to ship more Shorts.',
    }),
    grid,
  ]))
}

function mountWorkflowsSection(root) {
  const slot = root.querySelector('#workflows-section')
  if (!slot) return

  const workflows = [
    {
      tag: 'Workflow · Horror',
      title: 'Generate a horror short',
      desc: 'Pick the Horror pack, drop a hook into the Studio Generator, render a 30-second clip, and ship to Shorts.',
      actions: [
        { href: '/packs/horror-ai-video-prompts.html', label: 'Horror pack', primary: false },
        { href: '/tools/shorts-script/', label: 'Script tool', primary: true },
      ],
    },
    {
      tag: 'Workflow · History',
      title: 'Create a history documentary short',
      desc: 'Open the History pack, roll a hook on a forgotten civilization, and build a 45-second narrative.',
      actions: [
        { href: '/packs/history-shorts-prompts.html', label: 'History pack', primary: false },
        { href: '/tools/shorts-script/', label: 'Script tool', primary: true },
      ],
    },
    {
      tag: 'Workflow · Cinematic',
      title: 'Build a cinematic trailer prompt',
      desc: 'Pull from the Cinematic Trailer pack, generate the prompt in the Studio Generator, and render trailer-style cold opens.',
      actions: [
        { href: '/packs/cinematic-trailer-prompts.html', label: 'Trailer pack', primary: false },
        { href: '/tools/video-prompt/', label: 'Video prompt', primary: true },
      ],
    },
    {
      tag: 'Workflow · Thumbnail',
      title: 'Make a thumbnail prompt',
      desc: 'Use the Thumbnail Prompt Generator with the same topic as your video to keep the thumbnail and opening frame consistent.',
      actions: [
        { href: '/tools/thumbnail-prompt/', label: 'Thumbnail tool', primary: true },
        { href: '/guides/how-to-create-thumbnail-prompts.html', label: 'Guide', primary: false },
      ],
    },
  ]

  const grid = h('div', { class: 'workflow-grid' },
    workflows.map((w) =>
      h('div', { class: 'workflow' }, [
        h('span', { class: 'workflow__tag' }, w.tag),
        h('h3', { class: 'workflow__title' }, w.title),
        h('p', { class: 'workflow__desc' }, w.desc),
        h('div', { class: 'workflow__actions' },
          w.actions.map((a) =>
            h('a', {
              class: a.primary ? 'btn btn--primary btn--sm' : 'btn btn--ghost btn--sm',
              href: a.href,
            }, a.label)
          )
        ),
      ])
    )
  )

  slot.appendChild(h('div', { class: 'container' }, [
    sectionHead({
      eyebrow: 'Workflows',
      title: 'Popular creator workflows',
      sub: 'Pick a starting point — each workflow points you to the tool and pack that get you there fastest.',
    }),
    grid,
  ]))
}

function mountAboutSection(root) {
  const slot = root.querySelector('#about-section')
  if (!slot) return
  const stats = [
    { value: '4', label: 'Generators' },
    { value: '6', label: 'Prompt packs' },
    { value: '5', label: 'Guides in progress' },
    { value: '0$', label: 'API or subscription cost' },
  ]

  const about = h('div', { class: 'about-band' }, [
    h('div', {}, [
      h('span', { class: 'eyebrow' }, 'About'),
      h('h2', { class: 'h-section', style: { marginTop: '12px' } }, 'A free studio for AI-first creators.'),
      h('p', { style: { color: 'var(--text-2)', marginTop: '16px', maxWidth: '52ch' } },
        'PromptCut Studio is built for creators who would rather make than pay for another AI subscription. ' +
        'Everything runs client-side. No logins. No surprise bills. Just tools that work.'),
      h('div', { style: { marginTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '12px' } }, [
        h('a', { class: 'btn btn--primary', href: '/about/' }, 'Read the full story'),
        h('a', { class: 'btn btn--ghost', href: '/contact/' }, 'Contact us'),
      ]),
    ]),
    h('div', { class: 'about-band__stats' },
      stats.map((s) =>
        h('div', { class: 'stat' }, [
          h('div', { class: 'stat__value' }, s.value),
          h('div', { class: 'stat__label' }, s.label),
        ])
      )
    ),
  ])

  slot.appendChild(h('div', { class: 'container' }, [about]))
}

document.addEventListener('DOMContentLoaded', () => {
  mountHeader(document)
  mountFooter(document)
  mountHero(document)
  mountGenerator(document)
  mountWhySection(document)
  mountToolsSection(document)
  mountPacksSection(document)
  mountWorkflowsSection(document)
  mountGuidesSection(document)
  mountAboutSection(document)
})