// Guides index page — links to each individual guide page.

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { guides } from '../data/guides.js'
import { h } from '../utils/dom.js'
import { applySEO } from '../utils/seo.js'

applySEO({
  title: 'Free Creator Guides for AI Video & YouTube Shorts | PromptCut Studio',
  description: 'Practical guides on writing AI video prompts, building YouTube Shorts workflows, writing viral hooks, and crafting thumbnail prompts.',
  path: '/guides/',
  type: 'website',
})

mountHeader(document)
mountFooter(document)

const hero = h('section', { class: 'page-hero' }, [
  h('div', { class: 'container' }, [
    h('div', { class: 'page-hero__crumbs' }, [
      h('a', { href: '/' }, 'Home'),
      h('span', {}, '/'),
      h('span', {}, 'Guides'),
    ]),
    h('span', { class: 'eyebrow' }, 'Field notes'),
    h('h1', { class: 'h-display page-hero__title' }, 'Guides'),
    h('p', { class: 'page-hero__sub' },
      'Practical, focused reads on AI video prompts, YouTube Shorts workflows, viral hooks, ' +
      'thumbnail prompts, and the 5-element prompt formula. Real steps, real examples.'),
  ]),
])

const grid = h('div', { class: 'guide-grid' },
  guides.map((g) => {
    const card = h('article', { class: 'guide-card' }, [
      h('div', { class: 'guide-card__meta' }, [
        h('span', {}, g.level),
        h('span', { class: 'guide-card__meta-dot' }),
        h('span', {}, `${g.readMin} min read`),
      ]),
      h('h3', { class: 'guide-card__title' }, g.title),
      h('p', { class: 'guide-card__desc' }, g.short),
      h('a', { class: 'guide-card__cta', href: g.href }, 'Read guide'),
    ])
    return h('a', {
      class: 'guide-card-link',
      href: g.href,
      style: { textDecoration: 'none', color: 'inherit', display: 'block' },
    }, card)
  })
)

document.querySelector('#hero').appendChild(hero)
document.querySelector('#main').appendChild(h('div', { class: 'container section' }, [grid]))