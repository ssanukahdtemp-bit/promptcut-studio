// Homepage Studio Generator — now backed by the real template engine (Phase 2).
// Form chrome is unchanged from Phase 1; the outputs render via the safe
// outputCard component (no innerHTML anywhere).

import { h, copyText } from '../utils/dom.js'
import { generatorOptions } from '../data/tools.js'
import { sampleTopic } from '../data/samples.js'
import { generateCreatorPack } from '../engine/generateCreatorPack.js'
import { emptyPackMessage } from '../engine/formatters.js'
import { outputCard, emptyCard } from './outputCard.js'

function buildSelect(name, options) {
  return h('select', {
    class: 'gen__select',
    name,
    id: `gen-${name}`,
    'aria-label': name,
  }, options.map((o) =>
    h('option', { value: o.value }, o.label)
  ))
}

function readOpts(form) {
  return {
    topic:    form.querySelector('#gen-topic').value,
    platform: form.querySelector('#gen-platform').value,
    style:    form.querySelector('#gen-style').value,
    tone:     form.querySelector('#gen-tone').value,
    length:   form.querySelector('#gen-length').value,
    niche:    form.querySelector('#gen-niche').value,
  }
}

function renderOutputs(pack, container) {
  container.innerHTML = ''
  if (!pack.ok) {
    const msg = emptyPackMessage(pack.reason)
    container.appendChild(emptyCard('Viral Hook', msg.hook))
    container.appendChild(emptyCard('Short Script', msg.script))
    container.appendChild(emptyCard('AI Video Prompt', msg.videoPrompt))
    container.appendChild(emptyCard('Thumbnail Prompt', msg.thumbnailPrompt))
    container.appendChild(emptyCard('Title Ideas', msg.titles))
    container.appendChild(emptyCard('Description', msg.description))
    container.appendChild(emptyCard('Hashtags', msg.hashtags))
    return
  }

  container.appendChild(outputCard({ title: 'Viral Hook',       kind: 'text',      payload: pack.hook }))
  container.appendChild(outputCard({ title: 'Short Script',     kind: 'lines',     payload: pack.script }))
  container.appendChild(outputCard({ title: 'AI Video Prompt',  kind: 'video',     payload: pack.videoPrompt }))
  container.appendChild(outputCard({ title: 'Thumbnail Prompt', kind: 'thumbnail', payload: pack.thumbnailPrompt }))
  container.appendChild(outputCard({ title: 'Title Ideas',      kind: 'list',      payload: pack.titles }))
  container.appendChild(outputCard({ title: 'Description',      kind: 'text',      payload: pack.description }))
  container.appendChild(outputCard({ title: 'Hashtags',         kind: 'tags',      payload: pack.hashtags }))
}

export function mountGenerator(root = document) {
  const head = h('div', { class: 'gen__head' }, [
    h('div', { class: 'gen__title' }, [
      h('span', { class: 'gen__title-dot' }),
      'Studio Generator',
    ]),
    h('span', { class: 'gen__badge' }, 'Template-powered · no API'),
  ])

  const input = h('textarea', {
    class: 'gen__input',
    id: 'gen-topic',
    name: 'topic',
    rows: '1',
    placeholder: 'Describe your video idea…',
    'aria-label': 'Topic',
  }, sampleTopic)

  input.addEventListener('input', () => {
    input.style.height = 'auto'
    input.style.height = Math.min(input.scrollHeight, 220) + 'px'
  })

  const selects = h('div', { class: 'gen__row' }, [
    buildSelect('platform', generatorOptions.platform),
    buildSelect('style',    generatorOptions.style),
    buildSelect('tone',     generatorOptions.tone),
    buildSelect('length',   generatorOptions.length),
    buildSelect('niche',    generatorOptions.niche),
  ])

  const outputs = h('div', { class: 'gen__outputs', id: 'gen-outputs', 'aria-live': 'polite' })

  const generateBtn = h('button', {
    class: 'btn btn--primary btn--lg',
    type: 'button',
    onClick: () => runGeneration(form, outputs, generateBtn),
  }, [
    sparkIcon(),
    'Generate',
  ])

  const resetBtn = h('button', {
    class: 'btn btn--ghost',
    type: 'button',
    onClick: () => {
      input.value = sampleTopic
      input.dispatchEvent(new Event('input'))
      // Re-run with sample so the output reflects the reset.
      runGeneration(form, outputs, generateBtn)
    },
  }, 'Reset to sample')

  const hint = h('span', { class: 'gen__hint' }, 'Template engine · results vary each click')

  const actions = h('div', { class: 'gen__actions' }, [
    generateBtn,
    resetBtn,
    hint,
  ])

  const form = h('div', { class: 'gen__form' }, [
    h('div', { class: 'gen__input-wrap' }, [input, selects]),
    actions,
  ])

  const card = h('div', { class: 'generator' }, [head, form, outputs])

  const slot = root.querySelector('#generator')
  if (slot) slot.appendChild(card)
  else root.appendChild(card)

  // Initial sizing + initial generation so the card never sits empty.
  setTimeout(() => {
    input.dispatchEvent(new Event('input'))
    runGeneration({ querySelector: (sel) => document.querySelector(sel) }, outputs, generateBtn)
  }, 0)
}

function runGeneration(form, outputs, btn) {
  const opts = readOpts(document)
  if (!opts.topic || !opts.topic.trim()) {
    flashEmpty(outputs, btn)
    return
  }

  setBusy(btn, true)
  // Tiny tick to let the spinner render, then generate (synchronous but
  // visually responsive).
  setTimeout(() => {
    const pack = generateCreatorPack(opts)
    outputs.style.transition = 'opacity 180ms ease'
    outputs.style.opacity = '0.55'
    setTimeout(() => {
      renderOutputs(pack, outputs)
      outputs.style.opacity = '1'
      setBusy(btn, false)
    }, 120)
  }, 60)
}

function flashEmpty(outputs, btn) {
  outputs.style.transition = 'opacity 180ms ease'
  outputs.style.opacity = '0.55'
  setTimeout(() => {
    renderOutputs({ ok: false, reason: 'empty' }, outputs)
    outputs.style.opacity = '1'
  }, 120)
  // Briefly shake the input to draw attention.
  const input = document.getElementById('gen-topic')
  if (!input) return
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