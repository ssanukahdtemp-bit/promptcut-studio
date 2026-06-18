// Shared scaffolding for a tool page (Phase 2). Each tool page renders the
// same chrome but focuses on its specialty: each tool surfaces a primary
// output tailored to the tool, plus 1-2 supporting outputs so the page
// feels alive. Every output is rendered safely (no innerHTML) and every
// card has a working copy button.

import { h } from '../utils/dom.js'
import { mountHeader } from '../components/header.js'
import { mountFooter } from '../components/footer.js'
import { outputCard, emptyCard } from '../components/outputCard.js'
import { generatorOptions } from '../data/tools.js'
import { emptyPackMessage } from '../engine/formatters.js'
import {
  generateCreatorPack,
  generateHookVariants,
} from '../engine/generateCreatorPack.js'

// Selectors for the focus + supporting outputs each tool surfaces.
const TOOL_FOCUS = {
  'video-prompt':    { primary: 'videoPrompt',    supporting: ['hook', 'titles', 'hashtags'], placeholder: 'e.g. ancient shark discovered in the deep ocean' },
  'shorts-script':   { primary: 'script',         supporting: ['hook', 'description', 'hashtags'], placeholder: 'e.g. why most people quit journaling after 2 weeks' },
  'viral-hook':      { primary: 'hookVariants',   supporting: ['titles', 'description'], placeholder: 'e.g. a forgotten civilization beneath Antarctica' },
  'thumbnail-prompt':{ primary: 'thumbnailPrompt',supporting: ['titles', 'videoPrompt'], placeholder: 'e.g. AI robot refuses to follow orders' },
}

export function mountToolPage({
  toolId,
  crumb,
  eyebrow = 'Tool',
  title,
  sub,
  helperText,
  inputLabel = 'Topic',
  outputLabel = 'Output preview',
  primaryAction = 'Generate',
}) {
  mountHeader(document)
  mountFooter(document)

  // Page hero
  const heroSlot = document.querySelector('#hero')
  if (heroSlot) {
    heroSlot.appendChild(h('section', { class: 'page-hero' }, [
      h('div', { class: 'container' }, [
        h('div', { class: 'page-hero__crumbs' }, [
          h('a', { href: '/' }, 'Home'),
          h('span', {}, '/'),
          h('a', { href: crumb.href || '#' }, crumb.label),
          h('span', {}, '/'),
          h('span', {}, title),
        ]),
        h('span', { class: 'eyebrow' }, eyebrow),
        h('h1', { class: 'h-display page-hero__title' }, title),
        h('p', { class: 'page-hero__sub' }, sub),
      ]),
    ]))
  }

  const focus = TOOL_FOCUS[toolId] || TOOL_FOCUS['video-prompt']

  // Tool preview area
  const toolSlot = document.querySelector('#tool')
  if (toolSlot) {
    const inputId = 'tool-topic'
    const input = h('textarea', {
      class: 'gen__input',
      id: inputId,
      rows: '1',
      placeholder: focus.placeholder || 'Describe your idea…',
      'aria-label': inputLabel,
    })
    input.addEventListener('input', () => {
      input.style.height = 'auto'
      input.style.height = Math.min(input.scrollHeight, 220) + 'px'
    })

    const selects = h('div', { class: 'gen__row' }, [
      selectField('platform', generatorOptions.platform),
      selectField('style',    generatorOptions.style),
      selectField('tone',     generatorOptions.tone),
      selectField('length',   generatorOptions.length),
      selectField('niche',    generatorOptions.niche),
    ])

    const outputs = h('div', { class: 'gen__outputs', id: 'tool-outputs', 'aria-live': 'polite' })

    const generateBtn = h('button', {
      class: 'btn btn--primary btn--lg',
      type: 'button',
      onClick: () => runTool({ input, selects, outputs, generateBtn, focus }),
    }, [
      sparkIcon(),
      primaryAction,
    ])

    const againBtn = h('button', {
      class: 'btn btn--ghost',
      type: 'button',
      onClick: () => runTool({ input, selects, outputs, generateBtn: againBtn, focus, forceRun: true }),
    }, 'Generate again')

    const resetBtn = h('button', {
      class: 'btn btn--ghost btn--sm',
      type: 'button',
      onClick: () => {
        input.value = ''
        input.dispatchEvent(new Event('input'))
        renderEmpty(outputs, focus)
        input.focus()
      },
    }, 'Clear')

    const hint = h('span', { class: 'gen__hint' }, 'Template-powered · no API')

    const actions = h('div', { class: 'gen__actions' }, [
      generateBtn,
      againBtn,
      resetBtn,
      hint,
    ])

    const head = h('div', { class: 'gen__head' }, [
      h('div', { class: 'gen__title' }, [
        h('span', { class: 'gen__title-dot' }),
        outputLabel,
      ]),
      h('span', { class: 'gen__badge' }, 'Template engine · live'),
    ])

    const card = h('div', { class: 'generator' }, [
      head,
      h('div', { class: 'gen__input-wrap' }, [input, selects]),
      actions,
      outputs,
    ])

    const helper = helperText
      ? h('div', { class: 'placeholder-card', style: { marginTop: '24px' } }, [
          h('span', { class: 'placeholder-card__chip' }, [phaseDot(), 'How this works']),
          h('h2', { class: 'placeholder-card__title' }, helperText.title),
          h('p', { class: 'placeholder-card__desc' }, helperText.desc),
          helperText.tips
            ? h('ul', { style: { textAlign: 'left', color: 'var(--text-3)', fontSize: '14px', maxWidth: '52ch', margin: '0 auto', paddingLeft: '20px' } },
                helperText.tips.map((t) => h('li', { style: { marginBottom: '4px' } }, t)))
            : null,
        ])
      : null

    toolSlot.appendChild(h('div', { class: 'container' }, [
      card,
      helper,
    ]))

    // Initial state: empty placeholders.
    renderEmpty(outputs, focus)
    setTimeout(() => input.dispatchEvent(new Event('input')), 0)
  }
}

function selectField(name, options) {
  return h('select', {
    class: 'gen__select',
    name,
    id: `tool-${name}`,
    'aria-label': name,
  }, options.map((o) => h('option', { value: o.value }, o.label)))
}

function readOpts() {
  return {
    topic:    document.getElementById('tool-topic').value,
    platform: document.getElementById('tool-platform').value,
    style:    document.getElementById('tool-style').value,
    tone:     document.getElementById('tool-tone').value,
    length:   document.getElementById('tool-length').value,
    niche:    document.getElementById('tool-niche').value,
  }
}

function runTool({ input, selects, outputs, generateBtn, focus, forceRun = false }) {
  const opts = readOpts()
  if (!opts.topic || !opts.topic.trim()) {
    flashEmpty(outputs, focus, input)
    return
  }

  setBusy(generateBtn, true)
  outputs.style.transition = 'opacity 180ms ease'
  outputs.style.opacity = '0.55'

  setTimeout(() => {
    const pack = generateCreatorPack(opts)
    // For viral-hook tool, replace hook with N variants.
    if (focus.primary === 'hookVariants') {
      pack.hookVariants = generateHookVariants(opts, 6)
    }
    renderFocused(pack, outputs, focus)
    outputs.style.opacity = '1'
    setBusy(generateBtn, false)
  }, 80)
}

function renderEmpty(outputs, focus) {
  outputs.innerHTML = ''
  const msg = emptyPackMessage('empty')
  // Show only the focused cards' empty state.
  switch (focus.primary) {
    case 'videoPrompt':
      outputs.appendChild(emptyCard('AI Video Prompt', msg.videoPrompt))
      outputs.appendChild(emptyCard('Viral Hook', msg.hook))
      outputs.appendChild(emptyCard('Title Ideas', msg.titles))
      outputs.appendChild(emptyCard('Hashtags', msg.hashtags))
      break
    case 'script':
      outputs.appendChild(emptyCard('Short Script', msg.script))
      outputs.appendChild(emptyCard('Viral Hook', msg.hook))
      outputs.appendChild(emptyCard('Description', msg.description))
      outputs.appendChild(emptyCard('Hashtags', msg.hashtags))
      break
    case 'hookVariants':
      outputs.appendChild(emptyCard('Hook Bank', 'Six hook variants will appear here once you add a topic.'))
      outputs.appendChild(emptyCard('Title Ideas', msg.titles))
      outputs.appendChild(emptyCard('Description', msg.description))
      break
    case 'thumbnailPrompt':
      outputs.appendChild(emptyCard('Thumbnail Prompt', msg.thumbnailPrompt))
      outputs.appendChild(emptyCard('Title Ideas', msg.titles))
      outputs.appendChild(emptyCard('AI Video Prompt', msg.videoPrompt))
      break
    default:
      outputs.appendChild(emptyCard('Output', 'Add a topic and click Generate.'))
  }
}

function renderFocused(pack, outputs, focus) {
  outputs.innerHTML = ''
  if (!pack.ok) { renderEmpty(outputs, focus); return }

  switch (focus.primary) {
    case 'videoPrompt':
      outputs.appendChild(outputCard({ title: 'AI Video Prompt',  kind: 'video',     payload: pack.videoPrompt }))
      outputs.appendChild(outputCard({ title: 'Viral Hook',       kind: 'text',      payload: pack.hook }))
      outputs.appendChild(outputCard({ title: 'Title Ideas',      kind: 'list',      payload: pack.titles }))
      outputs.appendChild(outputCard({ title: 'Hashtags',         kind: 'tags',      payload: pack.hashtags }))
      break
    case 'script':
      outputs.appendChild(outputCard({ title: 'Short Script',     kind: 'lines',     payload: pack.script }))
      outputs.appendChild(outputCard({ title: 'Viral Hook',       kind: 'text',      payload: pack.hook }))
      outputs.appendChild(outputCard({ title: 'Description',      kind: 'text',      payload: pack.description }))
      outputs.appendChild(outputCard({ title: 'Hashtags',         kind: 'tags',      payload: pack.hashtags }))
      break
    case 'hookVariants': {
      const variants = pack.hookVariants && pack.hookVariants.length ? pack.hookVariants : [pack.hook]
      outputs.appendChild(outputCard({
        title: 'Hook Bank — ' + variants.length + ' variants',
        kind: 'list',
        payload: variants,
      }))
      outputs.appendChild(outputCard({ title: 'Title Ideas', kind: 'list', payload: pack.titles }))
      outputs.appendChild(outputCard({ title: 'Description', kind: 'text', payload: pack.description }))
      break
    }
    case 'thumbnailPrompt':
      outputs.appendChild(outputCard({ title: 'Thumbnail Prompt', kind: 'thumbnail', payload: pack.thumbnailPrompt }))
      outputs.appendChild(outputCard({ title: 'Title Ideas',      kind: 'list',      payload: pack.titles }))
      outputs.appendChild(outputCard({ title: 'AI Video Prompt',  kind: 'video',     payload: pack.videoPrompt }))
      break
    default:
      outputs.appendChild(outputCard({ title: 'Output', kind: 'text', payload: 'No focus configured.' }))
  }
}

function flashEmpty(outputs, focus, input) {
  outputs.style.transition = 'opacity 180ms ease'
  outputs.style.opacity = '0.55'
  setTimeout(() => {
    renderEmpty(outputs, focus)
    outputs.style.opacity = '1'
  }, 120)
  if (input) {
    input.focus()
    input.animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-6px)' },
        { transform: 'translateX(6px)' },
        { transform: 'translateX(-3px)' },
        { transform: 'translateX(0)' },
      ],
      { duration: 220, easing: 'ease-out' }
    )
  }
}

function setBusy(btn, busy) {
  if (busy) {
    if (!btn._orig) btn._orig = btn.innerHTML
    btn.disabled = true
    btn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px"><span class="spin" style="width:14px;height:14px;border-radius:50%;border:2px solid rgba(0,0,0,0.4);border-top-color:#0a0d18;animation:spin 0.8s linear infinite"></span> Generating…</span>'
    if (!document.getElementById('gen-spin-style')) {
      const style = document.createElement('style')
      style.id = 'gen-spin-style'
      style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }'
      document.head.appendChild(style)
    }
  } else {
    btn.disabled = false
    btn.innerHTML = btn._orig || btn.innerHTML
  }
}

function sparkIcon() {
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
  svg.innerHTML = '<path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/><circle cx="12" cy="12" r="3"/>'
  return svg
}

function phaseDot() {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('width', '10')
  svg.setAttribute('height', '10')
  svg.setAttribute('viewBox', '0 0 10 10')
  const c = document.createElementNS(ns, 'circle')
  c.setAttribute('cx', '5')
  c.setAttribute('cy', '5')
  c.setAttribute('r', '4')
  c.setAttribute('fill', 'var(--accent-cyan)')
  svg.appendChild(c)
  return svg
}