// Renderer for an individual guide/article page (Phase 3).

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import {
  stepList, exampleBlock, mistakesList,
  relatedLinks, callout, backToGeneratorCTA,
} from '../components/contentPage.js'
import { findGuide, toolMeta } from '../data/guides.js'
import { findPack } from '../data/packs.js'
import { applySEO } from '../utils/seo.js'
import { h } from '../utils/dom.js'

export function mountGuidePage(guideId) {
  const guide = findGuide(guideId)
  if (!guide) {
    document.querySelector('#main').innerHTML = '<div class="container section"><h1>Guide not found</h1></div>'
    return
  }

  applySEO({
    title: `${guide.title} | PromptCut Studio Guides`,
    description: guide.intro.slice(0, 160),
    path: guide.href,
    type: 'article',
  })

  mountHeader(document)
  mountFooter(document)

  // Hero
  const hero = h('section', { class: 'guide-hero' }, [
    h('div', { class: 'container' }, [
      h('div', { class: 'page-hero__crumbs' }, [
        h('a', { href: '/' }, 'Home'),
        h('span', {}, '/'),
        h('a', { href: '/guides/' }, 'Guides'),
        h('span', {}, '/'),
        h('span', {}, guide.title),
      ]),
      h('span', { class: 'eyebrow' }, 'Guide'),
      h('h1', { class: 'h-display page-hero__title' }, guide.title),
      h('p', { class: 'page-hero__sub' }, guide.intro),
      h('div', { class: 'guide-hero__meta' }, [
        h('span', {}, guide.level),
        h('span', { class: 'guide-hero__meta-dot' }),
        h('span', {}, `${guide.readMin} min read`),
      ]),
    ]),
  ])

  // Article body
  const article = h('article', { class: 'container section article-prose' }, [
    h('h2', {}, 'Why this matters'),
    h('p', {}, guide.body.whyItMatters),
    h('h2', {}, 'The steps'),
    stepList(guide.body.steps),
  ])

  // Examples
  const examplesSection = h('section', { class: 'section section--tight' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, 'Examples'),
      h('p', { class: 'text-muted', style: { marginTop: '8px', maxWidth: '60ch' } },
        'Real prompts that follow the steps above — copy, paste, adapt.'),
      h('div', { style: { marginTop: '24px' } }, [exampleBlock(guide.body.examples)]),
    ]),
  ])

  // Mistakes
  const mistakesSection = h('section', { class: 'section section--tight' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, 'Mistakes to avoid'),
      mistakesList(guide.body.mistakes),
    ]),
  ])

  // Closing
  const closingSection = h('section', { class: 'section section--tight' }, [
    h('div', { class: 'container' }, [
      h('div', { style: { maxWidth: '760px' } }, [
        h('h2', { class: 'h-section' }, 'Putting it together'),
        callout('Summary', guide.body.closing),
      ]),
    ]),
  ])

  // Related tools
  const toolsRelated = relatedLinks(
    'Related tools',
    (guide.relatedTools || []).map((id) => toolMeta[id]).filter(Boolean)
  )

  // Related packs
  const packsRelated = relatedLinks(
    'Related prompt packs',
    (guide.relatedPacks || []).map((id) => {
      const p = findPack(id)
      return p ? { title: p.title, href: p.href, desc: p.short, meta: 'Prompt Pack' } : null
    }).filter(Boolean)
  )

  // CTA
  const cta = backToGeneratorCTA({
    title: 'Try it on the Studio Generator',
    body: 'The fastest way to apply what you just read is to open the Studio Generator and roll a few variations. No login, no API, no cost.',
    primaryLabel: 'Open Studio Generator',
    primaryHref: '/#generator',
    secondaryLabel: 'Browse prompt packs',
    secondaryHref: '/packs/',
  })

  // Mount
  const main = document.querySelector('#main')
  main.innerHTML = ''
  main.appendChild(hero)
  main.appendChild(article)
  main.appendChild(examplesSection)
  main.appendChild(mistakesSection)
  main.appendChild(closingSection)
  if (toolsRelated) main.appendChild(toolsRelated)
  if (packsRelated) main.appendChild(packsRelated)
  main.appendChild(cta)
}