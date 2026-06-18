// Shared components for content pages: prompt items, related-link cards,
// pack and guide page renderers. All DOM is built safely — no innerHTML.

import { h, copyText } from '../utils/dom.js'

// ---------- Prompt item -----------------------------------------------------

/** Render one prompt card with a copy button. */
export function promptItem(text, index) {
  const copyBtn = h('button', {
    class: 'copy-btn',
    type: 'button',
    'aria-label': `Copy prompt ${index + 1}`,
    onClick: (e) => {
      const btn = e.currentTarget
      copyText(text).then((ok) => {
        if (!ok) return
        btn.dataset.copied = 'true'
        const label = btn.querySelector('.copy-btn__label')
        if (label) label.textContent = 'Copied'
        clearTimeout(btn._t)
        btn._t = setTimeout(() => {
          btn.dataset.copied = 'false'
          if (label) label.textContent = 'Copy'
        }, 1600)
      })
    },
  }, [
    h('span', { class: 'copy-btn__label' }, 'Copy'),
    copyIcon(),
  ])

  return h('article', { class: 'prompt-item' }, [
    h('div', { class: 'prompt-item__head' }, [
      h('span', { class: 'prompt-item__index' }, '#' + String(index + 1).padStart(2, '0')),
      copyBtn,
    ]),
    h('p', { class: 'prompt-item__text' }, text),
  ])
}

function copyIcon() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('width', '12')
  svg.setAttribute('height', '12')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '2')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.innerHTML = '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  return svg
}

// ---------- Related links block -------------------------------------------

/** Build a "Related tools" or "Related packs" mini-grid. */
export function relatedLinks(title, items) {
  if (!items || items.length === 0) return null
  const grid = h('div', { class: 'related-grid' },
    items.map((it) =>
      h('a', { class: 'related-card', href: it.href }, [
        h('div', { class: 'related-card__meta' }, it.meta || ''),
        h('h3', { class: 'related-card__title' }, it.title),
        it.desc ? h('p', { class: 'related-card__desc' }, it.desc) : null,
        h('span', { class: 'related-card__cta' }, 'Open →'),
      ])
    )
  )
  return h('section', { class: 'related-block' }, [
    h('div', { class: 'container' }, [
      h('h2', { class: 'h-section' }, title),
      grid,
    ]),
  ])
}

// ---------- Step list -----------------------------------------------------

/** Build a numbered step list used in guide pages. */
export function stepList(steps) {
  return h('ol', { class: 'step-list' },
    steps.map((s, i) =>
      h('li', { class: 'step' }, [
        h('div', { class: 'step__index' }, String(i + 1).padStart(2, '0')),
        h('div', { class: 'step__body' }, [
          h('h3', { class: 'step__title' }, s.title),
          h('p', { class: 'step__text' }, s.body),
        ]),
      ])
    )
  )
}

/** Build the examples block — labelled pre-formatted prompts. */
export function exampleBlock(items) {
  return h('div', { class: 'example-block' },
    items.map((it) =>
      h('div', { class: 'example' }, [
        h('div', { class: 'example__label' }, it.label),
        h('p', { class: 'example__text' }, it.text),
      ])
    )
  )
}

/** Build the "Mistakes to avoid" block. */
export function mistakesList(mistakes) {
  return h('ul', { class: 'mistakes-list' },
    mistakes.map((m) =>
      h('li', { class: 'mistake' }, [
        h('strong', {}, m.title + '. '),
        h('span', {}, m.body),
      ])
    )
  )
}

// ---------- Inline callout ------------------------------------------------

export function callout(label, body) {
  return h('div', { class: 'callout' }, [
    h('strong', { class: 'callout__label' }, label),
    h('p', { class: 'callout__body' }, body),
  ])
}

// ---------- Back-to-generator CTA -----------------------------------------

export function backToGeneratorCTA({ title, body, primaryLabel, primaryHref, secondaryLabel, secondaryHref }) {
  return h('section', { class: 'cta-band' }, [
    h('div', { class: 'container cta-band__inner' }, [
      h('h2', { class: 'h-section' }, title),
      h('p', { class: 'cta-band__body' }, body),
      h('div', { class: 'cta-band__actions' }, [
        h('a', { class: 'btn btn--primary btn--lg', href: primaryHref }, primaryLabel),
        secondaryLabel
          ? h('a', { class: 'btn btn--ghost btn--lg', href: secondaryHref }, secondaryLabel)
          : null,
      ]),
    ]),
  ])
}