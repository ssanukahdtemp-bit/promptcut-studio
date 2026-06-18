// Contact page (Phase 3). Static, mailto-based, no form.

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { applySEO } from '../utils/seo.js'
import { h } from '../utils/dom.js'

applySEO({
  title: 'Contact PromptCut Studio',
  description: 'Get in touch with the PromptCut Studio team. We respond to feedback, takedown requests, and partnership inquiries via email.',
  path: '/contact/',
  type: 'website',
})

const CONTACT_EMAIL = 'studiocelestax@gmail.com'
const EMAIL_SUBJECT = encodeURIComponent('PromptCut Studio — Hello')

mountHeader(document)
mountFooter(document)

const hero = h('section', { class: 'page-hero' }, [
  h('div', { class: 'container' }, [
    h('div', { class: 'page-hero__crumbs' }, [
      h('a', { href: '/' }, 'Home'),
      h('span', {}, '/'),
      h('span', {}, 'Contact'),
    ]),
    h('span', { class: 'eyebrow' }, 'Contact'),
    h('h1', { class: 'h-display page-hero__title' }, 'Get in touch.'),
    h('p', { class: 'page-hero__sub' },
      'Feedback, partnership inquiries, takedown requests, or just a hello — drop us a line. We read everything.'),
  ]),
])

const card = h('div', { class: 'contact-card' }, [
  h('span', { class: 'placeholder-card__chip' }, [
    h('span', { style: { width: '6px', height: '6px', borderRadius: '999px', background: 'var(--accent-cyan)', boxShadow: '0 0 8px var(--accent-cyan)' } }),
    ' Email is the fastest channel',
  ]),
  h('h2', { class: 'h-card' }, 'Reach the studio'),
  h('p', { class: 'text-secondary', style: { maxWidth: '46ch' } },
    'PromptCut Studio is a small, independent project. We do not run a support inbox or a ticketing system. Email us directly and we will get back to you.'),
  h('a', {
    class: 'contact-card__email',
    href: 'mailto:' + CONTACT_EMAIL + '?subject=' + EMAIL_SUBJECT,
  }, [
    envelopeIcon(),
    h('span', {}, CONTACT_EMAIL),
  ]),
  h('p', { class: 'text-muted', style: { fontSize: '13px', marginTop: '12px', maxWidth: '46ch' } },
    'Email is the only public channel right now. We do not run a support inbox or a ticketing system — your email goes straight to the team. Expect a personal reply within a couple of days.'),
])

const otherSection = h('section', { class: 'section section--tight' }, [
  h('div', { class: 'container' }, [
    h('h2', { class: 'h-section' }, 'What we are happy to hear about'),
    h('div', { class: 'usecase-grid', style: { marginTop: '20px' } }, [
      h('div', { class: 'usecase' }, 'Prompt-pack suggestions — niches or themes you want covered.'),
      h('div', { class: 'usecase' }, 'Bug reports — anything broken, with the URL and the browser you used.'),
      h('div', { class: 'usecase' }, 'Takedown requests — if you are the owner of copyrighted material referenced here.'),
      h('div', { class: 'usecase' }, 'Partnerships — education, creator tools, AI video platforms.'),
    ]),
  ]),
])

const main = document.querySelector('#main')
main.innerHTML = ''
main.appendChild(hero)
main.appendChild(h('section', { class: 'section' }, [h('div', { class: 'container' }, [card])]))
main.appendChild(otherSection)

function envelopeIcon() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('width', '16')
  svg.setAttribute('height', '16')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '2')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.innerHTML = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  return svg
}