// Prompt Packs index page — links to each individual pack page.

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { packs } from '../data/packs.js'
import { h } from '../utils/dom.js'
import { applySEO } from '../utils/seo.js'

applySEO({
  title: 'Free Prompt Packs for AI Video Creators | PromptCut Studio',
  description: 'Browse curated prompt packs for horror, mystery, history, space, ancient creatures, and cinematic trailers. 25 creator-ready prompts per pack.',
  path: '/packs/',
  type: 'website',
})

mountHeader(document)
mountFooter(document)

const hero = h('section', { class: 'page-hero' }, [
  h('div', { class: 'container' }, [
    h('div', { class: 'page-hero__crumbs' }, [
      h('a', { href: '/' }, 'Home'),
      h('span', {}, '/'),
      h('span', {}, 'Prompt Packs'),
    ]),
    h('span', { class: 'eyebrow' }, 'Library'),
    h('h1', { class: 'h-display page-hero__title' }, 'Prompt Packs'),
    h('p', { class: 'page-hero__sub' },
      'Curated bundles of creator-ready prompts grouped by vibe and use-case. ' +
      'Each pack ships with 25 prompts, suggested use cases, and tips for getting the best output.'),
  ]),
])

// Render each pack as a clickable card linking to its own page.
const grid = h('div', { class: 'pack-grid' },
  packs.map((pack) => {
    const card = h('article', {
      class: 'pack-card',
      style: { '--pack-glow': pack.glow },
    }, [
      h('div', { class: 'pack-card__meta' }, [
        h('span', {}, 'Pack'),
        h('span', { class: 'pack-card__count' }, `${pack.count} prompts`),
      ]),
      h('h3', { class: 'pack-card__title' }, pack.title),
      h('p', { class: 'pack-card__desc' }, pack.short),
      h('ul', { class: 'pack-card__list' },
        pack.items.slice(0, 3).map((it) => h('li', {}, it))
      ),
      h('div', { class: 'pack-card__footer' }, [
        h('span', { class: 'pack-card__price' }, [
          h('strong', {}, 'Free'),
          h('span', {}, ' · ' + pack.count + ' prompts'),
        ]),
        h('a', {
          class: 'btn btn--ghost btn--sm',
          href: pack.href,
          'aria-label': `Browse the ${pack.title} pack`,
        }, 'Open pack'),
      ]),
    ])
    // Wrap the entire card in an anchor so the whole surface is clickable.
    return h('a', {
      class: 'pack-card-link',
      href: pack.href,
      style: { textDecoration: 'none', color: 'inherit', display: 'block' },
    }, card)
  })
)

document.querySelector('#hero').appendChild(hero)
document.querySelector('#main').appendChild(h('div', { class: 'container section' }, [grid]))