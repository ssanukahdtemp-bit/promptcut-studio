import { h } from '../utils/dom.js'

const footerCols = [
  {
    title: 'Tools',
    links: [
      { href: '/tools/video-prompt/',     label: 'AI Video Prompt Generator' },
      { href: '/tools/shorts-script/',    label: 'Shorts Script Generator' },
      { href: '/tools/viral-hook/',       label: 'Viral Hook Generator' },
      { href: '/tools/thumbnail-prompt/', label: 'Thumbnail Prompt Generator' },
    ],
  },
  {
    title: 'Library',
    links: [
      { href: '/packs/',  label: 'Prompt Packs' },
      { href: '/guides/', label: 'Guides' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about/',   label: 'About' },
      { href: '/contact/', label: 'Contact' },
      { href: '/privacy/', label: 'Privacy Policy' },
    ],
  },
]

/** Render the footer into the #site-footer slot. */
export function mountFooter(root = document) {
  const year = new Date().getFullYear()

  const about = h('div', { class: 'footer-col footer-about' }, [
    h('a', { class: 'brand', href: '/' }, [
      h('span', { class: 'brand__mark', 'aria-hidden': 'true' }),
      h('span', { class: 'brand__name' }, 'PromptCut'),
      h('span', { class: 'brand__suffix' }, 'Studio'),
    ]),
    h('p', { style: { marginTop: '16px' } },
      'Free creator tools for AI video makers, YouTube Shorts creators, and storytellers.'),
  ])

  const cols = footerCols.map((col) =>
    h('div', { class: 'footer-col' }, [
      h('h4', {}, col.title),
      h('ul', {}, col.links.map((l) =>
        h('li', {}, h('a', { href: l.href }, l.label))
      )),
    ])
  )

  const bottom = h('div', { class: 'footer-bottom' }, [
    h('div', {}, `© ${year} PromptCut Studio. All rights reserved.`),
    h('div', { class: 'footer-bottom__links' }, [
      h('a', { href: '/privacy/' }, 'Privacy'),
      h('a', { href: '/about/' }, 'About'),
      h('a', { href: '/contact/' }, 'Contact'),
    ]),
  ])

  const wrap = h('div', { class: 'container' }, [
    h('div', { class: 'footer-grid' }, [about, ...cols]),
    bottom,
  ])

  const footer = h('footer', { class: 'site-footer' }, [wrap])
  const slot = root.querySelector('#site-footer') || root.body
  slot.appendChild(footer)
}