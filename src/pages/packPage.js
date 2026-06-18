// Renderer for an individual prompt-pack page (Phase 3).

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { promptItem, relatedLinks, callout, backToGeneratorCTA } from '../components/contentPage.js'
import { findPack } from '../data/packs.js'
import { toolMeta } from '../data/guides.js'
import { findGuide } from '../data/guides.js'
import { findPack as findPackData } from '../data/packs.js'
import { applySEO } from '../utils/seo.js'
import { h } from '../utils/dom.js'

export function mountPackPage(packId) {
  const pack = findPack(packId)
  if (!pack) {
    document.querySelector('#main').innerHTML = '<div class="container section"><h1>Pack not found</h1></div>'
    return
  }

  applySEO({
    title: `${pack.title} — Free AI Video Prompts | PromptCut Studio`,
    description: pack.intro.slice(0, 160),
    path: pack.href,
    type: 'article',
  })

  mountHeader(document)
  mountFooter(document)

  // Hero
  const hero = h('section', { class: 'page-hero' }, [
    h('div', { class: 'container' }, [
      h('div', { class: 'page-hero__crumbs' }, [
        h('a', { href: '/' }, 'Home'),
        h('span', {}, '/'),
        h('a', { href: '/packs/' }, 'Prompt Packs'),
        h('span', {}, '/'),
        h('span', {}, pack.title),
      ]),
      h('span', { class: 'eyebrow' }, 'Prompt Pack'),
      h('h1', { class: 'h-display page-hero__title' }, pack.title),
      h('p', { class: 'page-hero__sub' }, pack.intro),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' } }, [
        h('span', { class: 'hero__pill' }, `${pack.count} creator-ready prompts`),
        pack.badge ? h('span', { class: 'hero__pill' }, pack.badge) : null,
        h('span', { class: 'hero__pill' }, 'Free · no API'),
      ]),
    ]),
  ])

  // Use cases
  const useCasesSection = h('section', { class: 'section section--tight' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, 'Suggested use cases'),
      h('div', { class: 'usecase-grid' },
        pack.useCases.map((u) => h('div', { class: 'usecase' }, u))
      ),
    ]),
  ])

  // Prompts
  const promptsSection = h('section', { class: 'section' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, `${pack.count} ${pack.title.toLowerCase()}`),
      h('p', { class: 'text-muted', style: { marginTop: '12px', maxWidth: '60ch' } },
        'Each prompt is built for AI video tools (Sora, Veo, Runway, Pika, Kling). Copy the ones you want, drop them into your generator, and click Generate again for variations.'),
      h('div', { class: 'prompt-list', style: { marginTop: '24px' } },
        pack.items.map((text, i) => promptItem(text, i))
      ),
    ]),
  ])

  // Tips
  const tipsSection = h('section', { class: 'section section--tight' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, 'Tips for getting better results'),
      h('ul', { class: 'tips-list' },
        pack.tips.map((t) => h('li', {}, t))
      ),
    ]),
  ])

  // Related tools
  const toolsRelated = relatedLinks(
    'Related tools',
    (pack.relatedTools || []).map((id) => toolMeta[id]).filter(Boolean)
  )

  // Related packs
  const packsRelated = relatedLinks(
    'Related prompt packs',
    (pack.relatedPacks || []).map((id) => {
      const p = findPackData(id)
      return p ? { title: p.title, href: p.href, desc: p.short, meta: 'Prompt Pack' } : null
    }).filter(Boolean)
  )

  // Related guides
  const guidesRelated = relatedLinks(
    'Related guides',
    (pack.relatedGuides || []).map((id) => {
      const g = findGuide(id)
      return g ? { title: g.title, href: g.href, desc: g.short, meta: 'Guide' } : null
    }).filter(Boolean)
  )

  // CTA back to generator
  const cta = backToGeneratorCTA({
    title: 'Open the Studio Generator',
    body: 'Drop any of the prompts above into the Studio Generator to combine them with your chosen platform, style, tone, and length — and get a fresh variation on every click.',
    primaryLabel: 'Open Studio Generator',
    primaryHref: '/#generator',
    secondaryLabel: 'Browse all tools',
    secondaryHref: '/',
  })

  // Mount
  const main = document.querySelector('#main')
  main.innerHTML = ''
  main.appendChild(hero)
  main.appendChild(useCasesSection)
  main.appendChild(promptsSection)
  main.appendChild(callout('Quick start', 'Pick one prompt, drop it into the Studio Generator, change the dropdowns to match your vision, and click Generate again until the output fits.'))
  main.appendChild(tipsSection)
  if (toolsRelated)  main.appendChild(toolsRelated)
  if (packsRelated)  main.appendChild(packsRelated)
  if (guidesRelated) main.appendChild(guidesRelated)
  main.appendChild(cta)
}