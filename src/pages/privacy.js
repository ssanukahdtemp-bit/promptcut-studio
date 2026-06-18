// Privacy Policy page. Plain-language, Phase 1 draft.

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { h } from '../utils/dom.js'

mountHeader(document)
mountFooter(document)

const hero = h('section', { class: 'page-hero' }, [
  h('div', { class: 'container' }, [
    h('div', { class: 'page-hero__crumbs' }, [
      h('a', { href: '/' }, 'Home'),
      h('span', {}, '/'),
      h('span', {}, 'Privacy Policy'),
    ]),
    h('h1', { class: 'h-display page-hero__title' }, 'Privacy Policy'),
    h('p', { class: 'page-hero__sub' },
      'Plain-language summary of what data we process — spoiler: as little as possible.'),
  ]),
])

const legal = h('article', { class: 'container section legal' }, [
  h('p', { class: 'updated' }, 'Last updated: Phase 1 launch'),

  h('h2', {}, '1. The short version'),
  h('p', {}, 'PromptCut Studio is a static website. We do not collect accounts, we do not run analytics that identify you, and we do not send your inputs to a paid AI on your behalf. Your topic, scripts, and prompts stay in your browser unless you choose to copy them out.'),

  h('h2', {}, '2. What data we process'),
  h('p', {}, 'Phase 1 of the site has no backend. The browser loads HTML, CSS, and JavaScript from our CDN (Cloudflare Pages), and the JavaScript runs entirely on your device.'),
  h('p', {}, 'If we add optional features later — like a “share this preset” link — we’ll update this page and call it out in the release notes before it ships.'),

  h('h2', {}, '3. Cookies & local storage'),
  h('p', {}, 'We may use your browser’s localStorage to remember non-personal preferences (last-used tone, recently opened tool). These never leave your device.'),

  h('h2', {}, '4. Third-party services'),
  h('p', {}, 'Phase 1 ships with no third-party trackers. If we add anything later — for example Cloudflare Web Analytics — we will use the privacy-respecting, cookieless version and update this page.'),

  h('h2', {}, '5. Children'),
  h('p', {}, 'PromptCut Studio is not directed at children under 13, and we do not knowingly collect data from them.'),

  h('h2', {}, '6. Your rights'),
  h('p', {}, 'Because we do not collect personal data, there is nothing to export or delete. If that changes, you will find a clear “Data & Privacy” link in the footer.'),

  h('h2', {}, '7. Contact'),
  h('p', {}, 'Questions, complaints, or takedown requests? Email studiocelestax@gmail.com. We respond personally to every message.'),

  h('h2', {}, '8. Changes to this policy'),
  h('p', {}, 'We may revise this document as the site evolves. We will bump the “Last updated” date at the top of the page when we do.'),
])

document.querySelector('#hero').appendChild(hero)
document.querySelector('#main').appendChild(legal)