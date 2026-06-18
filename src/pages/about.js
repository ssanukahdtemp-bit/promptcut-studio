// About page.

import '../style.css'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { h } from '../utils/dom.js'

mountHeader(document)
mountFooter(document)

const values = [
  {
    title: 'Free, forever',
    desc: 'No paywalls. No credit card. No "free trial that ends at midnight." If a tool is in the studio, it stays free.',
  },
  {
    title: 'No accounts',
    desc: 'You don\'t need to log in to use the studio. Open the page, generate, copy. That\'s the entire flow.',
  },
  {
    title: 'No API bill',
    desc: 'Everything runs in your browser with deterministic prompt templates. We don\'t proxy to a paid AI under the hood.',
  },
  {
    title: 'Built for creators',
    desc: 'Every UX decision comes from how real Shorts and AI video makers actually work — not from a generic SaaS playbook.',
  },
]

const hero = h('section', { class: 'page-hero' }, [
  h('div', { class: 'container' }, [
    h('div', { class: 'page-hero__crumbs' }, [
      h('a', { href: '/' }, 'Home'),
      h('span', {}, '/'),
      h('span', {}, 'About'),
    ]),
    h('span', { class: 'eyebrow' }, 'Our story'),
    h('h1', { class: 'h-display page-hero__title' }, 'A free studio for AI-first creators.'),
    h('p', { class: 'page-hero__sub' },
      'PromptCut Studio exists because we got tired of paying $20 a month per AI tool just to write a hook.'),
  ]),
])

const block = h('div', { class: 'about-block' }, [
  h('div', { class: 'about-prose' }, [
    h('h2', {}, 'Why we built this'),
    h('p', {},
      'Most AI video tools today are wrapped in the same subscription wall. Some take your data. ' +
      'Others shut down when their funding does. None of them feel like they were made for the actual workflow ' +
      'of a one-person creator grinding through a 30-day publishing streak.'),
    h('p', {},
      'PromptCut Studio flips the model. The whole site is a static bundle: HTML, CSS, a small JS engine, ' +
      'and a set of prompt templates. There\'s no backend to bill you, no API key to leak, and no dashboard to ' +
      'forget your password on.'),
    h('h2', {}, 'What ships in Phase 1'),
    h('ul', {}, [
      h('li', {}, 'A polished homepage with a working preview generator (mock output for now).'),
      h('li', {}, 'Four tool pages with the full form chrome and copy-button styling ready to go.'),
      h('li', {}, 'A Prompt Packs catalog and a Guides catalog — both ready for content drops.'),
      h('li', {}, 'An About page, a Privacy Policy, and a deploy-ready static build.'),
    ]),
    h('h2', {}, 'What\'s coming in Phase 2'),
    h('ul', {}, [
      h('li', {}, 'The real generator engine — same shell, real outputs that respect your inputs.'),
      h('li', {}, 'A copy-with-format mode for YouTube descriptions, TikTok captions, and Instagram Reels.'),
      h('li', {}, 'Per-pack filtering, save-to-favorites (local-only, no account), and URL-shareable presets.'),
      h('li', {}, 'A "Stack" guide section walking through a full Short production in PromptCut.'),
    ]),
  ]),
  h('div', { class: 'value-list' },
    values.map((v) =>
      h('div', { class: 'value' }, [
        h('div', { class: 'value__title' }, v.title),
        h('div', { class: 'value__desc' }, v.desc),
      ])
    )
  ),
])

document.querySelector('#hero').appendChild(hero)
document.querySelector('#main').appendChild(h('div', { class: 'container section' }, [block]))