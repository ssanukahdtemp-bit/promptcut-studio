import { h } from '../utils/dom.js'
import { iconPaths } from '../data/tools.js'

// Builds the inline SVG icon from data/tools.js. We avoid an icon library to
// keep the dependency surface at one dev dep (vite).
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'currentColor')
  svg.setAttribute('aria-hidden', 'true')
  const path = document.createElementNS(ns, 'path')
  path.setAttribute('d', iconPaths[name] || iconPaths.video)
  svg.appendChild(path)
  return svg
}

/** Tool preview card used on the homepage. */
export function toolCard(tool) {
  return h('a', { class: 'tool-card', href: tool.href }, [
    h('span', { class: 'tool-card__icon' }, icon(tool.icon)),
    h('h3', { class: 'tool-card__title' }, [
      tool.title,
      tool.badge
        ? h('span', {
            class: 'tag tag--purple',
            style: { marginLeft: '8px', verticalAlign: 'middle' },
          }, tool.badge)
        : null,
    ]),
    h('p', { class: 'tool-card__desc' }, tool.desc),
    h('span', { class: 'tool-card__cta' }, 'Open tool'),
  ])
}

/** Prompt pack card. */
export function packCard(pack) {
  return h('article', { class: 'pack-card', style: { '--pack-glow': pack.glow } }, [
    h('div', { class: 'pack-card__meta' }, [
      h('span', {}, 'Pack'),
      h('span', { class: 'pack-card__count' }, `${pack.count} prompts`),
    ]),
    h('h3', { class: 'pack-card__title' }, pack.title),
    h('p', { class: 'pack-card__desc' }, pack.desc),
    h('ul', { class: 'pack-card__list' },
      pack.items.slice(0, 3).map((it) => h('li', {}, it))
    ),
    h('div', { class: 'pack-card__footer' }, [
      h('span', { class: 'pack-card__price' }, [
        h('strong', {}, 'Free'),
        h('span', {}, ' · included in Phase 1'),
      ]),
      h('a', {
        class: 'btn btn--ghost btn--sm',
        href: '/packs/',
        'aria-label': `Browse the ${pack.title} pack`,
      }, 'Browse'),
    ]),
  ])
}

/** Guide preview card. */
export function guideCard(g) {
  return h('article', { class: 'guide-card' }, [
    h('div', { class: 'guide-card__meta' }, [
      h('span', {}, g.level),
      h('span', { class: 'guide-card__meta-dot' }),
      h('span', {}, `${g.readMin} min read`),
    ]),
    h('h3', { class: 'guide-card__title' }, g.title),
    h('p', { class: 'guide-card__desc' }, g.desc),
    h('a', { class: 'guide-card__cta', href: '/guides/' }, 'Read guide'),
  ])
}

/** Section header (eyebrow + title + sub + optional CTA). */
export function sectionHead({ eyebrow, title, sub, cta }) {
  const left = h('div', { class: 'sec-head__copy' }, [
    eyebrow ? h('span', { class: 'eyebrow' }, eyebrow) : null,
    h('h2', { class: 'h-section sec-head__title' }, title),
    sub ? h('p', { class: 'sec-head__sub' }, sub) : null,
  ])
  const right = cta
    ? h('a', { class: 'btn btn--ghost', href: cta.href }, cta.label)
    : null
  return h('div', { class: 'sec-head' }, [left, right])
}