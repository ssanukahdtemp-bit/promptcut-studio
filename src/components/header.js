import { h } from '../utils/dom.js'

// Single source of truth for navigation. Order matters — it's the rendered order.
export const navLinks = [
  { href: '/tools/video-prompt/',   label: 'Video Prompts' },
  { href: '/tools/shorts-script/',  label: 'Shorts Scripts' },
  { href: '/tools/viral-hook/',     label: 'Viral Hooks' },
  { href: '/tools/thumbnail-prompt/', label: 'Thumbnails' },
  { href: '/packs/',                label: 'Prompt Packs' },
  { href: '/guides/',               label: 'Guides' },
]

// Resolve the current page so we can mark the matching nav link aria-current.
function getCurrentPath() {
  let path = window.location.pathname
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  return path || '/'
}

function isCurrent(linkHref, currentPath) {
  // Normalize trailing slash for comparison.
  const a = linkHref.endsWith('/') ? linkHref : linkHref + '/'
  const c = currentPath.endsWith('/') ? currentPath : currentPath + '/'
  return a === c
}

/** Render the sticky site header. Mounts into #site-header. */
export function mountHeader(root = document) {
  const currentPath = getCurrentPath()
  const onHome = currentPath === '/' || currentPath === '/index.html'

  const desktopNav = h('nav', { class: 'nav', 'aria-label': 'Primary' },
    navLinks.map((l) =>
      h('a', {
        class: 'nav__link',
        href: l.href,
        'aria-current': isCurrent(l.href, currentPath) ? 'page' : null,
      }, l.label)
    )
  )

  const cta = h('a', {
    class: 'btn btn--primary btn--sm header-cta',
    href: '/tools/video-prompt/',
  }, 'Start Creating')

  const menuBtn = h('button', {
    class: 'menu-toggle',
    type: 'button',
    'aria-label': 'Open menu',
    'aria-expanded': 'false',
    onClick: (e) => toggleMobileNav(e.currentTarget),
  }, menuIcon())

  const mobileNav = h('div', {
    class: 'mobile-nav',
    id: 'mobile-nav',
    'aria-hidden': 'true',
  }, [
    ...navLinks.map((l) =>
      h('a', {
        class: 'mobile-nav__link',
        href: l.href,
      }, l.label)
    ),
    h('a', {
      class: 'btn btn--primary btn--block',
      href: '/tools/video-prompt/',
    }, 'Start Creating'),
  ])

  const brand = h('a', { class: 'brand', href: '/' }, [
    h('span', { class: 'brand__mark', 'aria-hidden': 'true' }),
    h('span', { class: 'brand__name' }, 'PromptCut'),
    h('span', { class: 'brand__suffix' }, 'Studio'),
  ])

  const inner = h('div', { class: 'container site-header__inner' }, [
    brand,
    desktopNav,
    h('div', { class: 'header-cta-wrap', style: { display: 'inline-flex', gap: '8px', alignItems: 'center' } }, [cta, menuBtn]),
  ])

  const header = h('header', { class: 'site-header' }, [inner])
  const slot = root.querySelector('#site-header') || root.body
  slot.appendChild(header)
  slot.appendChild(mobileNav)

  // Highlight "current" link visually if we're on home — none of the nav links
  // match the homepage so we just ensure no stale aria-current leaks in.
  if (onHome) {
    desktopNav.querySelectorAll('[aria-current="page"]').forEach((n) => n.removeAttribute('aria-current'))
  }
}

function toggleMobileNav(btn) {
  const nav = document.getElementById('mobile-nav')
  if (!nav) return
  const isOpen = nav.classList.toggle('is-open')
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
  nav.setAttribute('aria-hidden', isOpen ? 'false' : 'true')
}

function menuIcon() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('width', '20')
  svg.setAttribute('height', '20')
  svg.setAttribute('viewBox', '0 0 20 20')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.75')
  svg.setAttribute('stroke-linecap', 'round')
  const lines = ['4 6', '4 10', '4 14']
  lines.forEach(([y1]) => {
    const line = document.createElementNS(ns, 'line')
    line.setAttribute('x1', '4')
    line.setAttribute('x2', '16')
    line.setAttribute('y1', y1)
    line.setAttribute('y2', y1)
    svg.appendChild(line)
  })
  return svg
}