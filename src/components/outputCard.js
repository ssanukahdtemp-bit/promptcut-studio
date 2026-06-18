// Safe renderer for one output card. Builds DOM with textContent + structured
// nodes — never uses innerHTML — so user-provided text can't escape into markup.

import { h } from '../utils/dom.js'
import { copyText } from '../utils/dom.js'

/** Build a "highlight pill row" used under the AI video prompt and similar. */
function highlightRow(highlights) {
  if (!highlights || !highlights.length) return null
  return h('div', { class: 'out-card__tags' },
    highlights.map((tag) =>
      h('span', { class: 'tag tag--purple' }, tag)
    )
  )
}

/** Render one output card given a structured payload. */
export function outputCard(spec) {
  // spec shape:
  //   { title, kind: 'text' | 'lines' | 'tags' | 'list' | 'video', payload, copyText }
  const body = renderBody(spec)

  const copyBtn = h('button', {
    class: 'copy-btn',
    type: 'button',
    'aria-label': `Copy ${spec.title}`,
    onClick: (e) => handleCopy(e.currentTarget, spec.copyText || spec.payload),
    dataset: { text: flattenForCopy(spec) },
  }, [
    h('span', { class: 'copy-btn__label' }, 'Copy'),
    copyIcon(),
  ])

  return h('article', { class: 'out-card' }, [
    h('div', { class: 'out-card__head' }, [
      h('span', { class: 'out-card__title' }, [
        h('span', { class: 'dot' }),
        spec.title,
      ]),
      copyBtn,
    ]),
    body,
  ])
}

function renderBody(spec) {
  switch (spec.kind) {
    case 'text':
      return h('div', { class: 'out-card__body' }, spec.payload)

    case 'video': {
      const wrap = h('div', { class: 'out-card__body' })
      wrap.appendChild(h('p', {}, spec.payload.text || ''))
      if (spec.payload.highlights && spec.payload.highlights.length) {
        wrap.appendChild(highlightRow(spec.payload.highlights))
      }
      return wrap
    }

    case 'thumbnail': {
      const wrap = h('div', { class: 'out-card__body' })
      wrap.appendChild(h('p', {}, spec.payload.text || ''))
      if (spec.payload.overlayText) {
        const row = h('div', { class: 'out-card__tags' }, [
          h('span', { class: 'tag tag--pink' }, 'Overlay text: ' + spec.payload.overlayText),
        ])
        if (spec.payload.extras && spec.payload.extras.length) {
          for (const ex of spec.payload.extras) {
            row.appendChild(h('span', { class: 'tag' }, 'Alt: ' + ex))
          }
        }
        wrap.appendChild(row)
      }
      return wrap
    }

    case 'lines': {
      const wrap = h('div', { class: 'out-card__body' })
      for (const line of spec.payload.lines || []) {
        const p = h('p', {}, [
          h('strong', { style: { color: 'var(--accent-cyan)', marginRight: '6px', fontWeight: '600' } }, line.time + ':'),
          ' ' + line.text,
        ])
        wrap.appendChild(p)
      }
      if (spec.payload.closer) {
        wrap.appendChild(h('p', { style: { marginTop: '8px', color: 'var(--text-3)', fontStyle: 'italic' } }, 'Closer: ' + spec.payload.closer))
      }
      return wrap
    }

    case 'tags': {
      return h('div', { class: 'out-card__body' }, [
        h('div', { class: 'out-card__tags' },
          (spec.payload || []).map((t) =>
            h('span', { class: `tag ${t.tone ? 'tag--' + t.tone : ''}` }, t.label)
          )
        ),
      ])
    }

    case 'list': {
      const wrap = h('div', { class: 'out-card__body' })
      const list = h('ul', { style: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' } })
      for (const item of spec.payload || []) {
        list.appendChild(h('li', { style: { display: 'flex', gap: '8px', alignItems: 'flex-start' } }, [
          h('span', { style: { color: 'var(--accent-cyan)', fontWeight: '600' } }, '→'),
          h('span', {}, item),
        ]))
      }
      wrap.appendChild(list)
      return wrap
    }

    default:
      return h('div', { class: 'out-card__body' }, '')
  }
}

function flattenForCopy(spec) {
  switch (spec.kind) {
    case 'text':
      return spec.payload || ''
    case 'video':
      return spec.payload && spec.payload.text ? spec.payload.text : ''
    case 'thumbnail': {
      let s = spec.payload && spec.payload.text ? spec.payload.text : ''
      if (spec.payload && spec.payload.overlayText) s += '\n\nOverlay text: ' + spec.payload.overlayText
      if (spec.payload && spec.payload.extras && spec.payload.extras.length) {
        s += '\nAlt: ' + spec.payload.extras.join(' | ')
      }
      return s
    }
    case 'lines': {
      const lines = (spec.payload && spec.payload.lines) || []
      const body = lines.map((l) => `${l.time}: ${l.text}`).join('\n')
      return spec.payload && spec.payload.closer ? body + '\n\nCloser: ' + spec.payload.closer : body
    }
    case 'tags':
      return (spec.payload || []).map((t) => t.label).join(' ')
    case 'list':
      return (spec.payload || []).join('\n')
    default:
      return ''
  }
}

async function handleCopy(btn, fallbackText) {
  const text = btn.dataset.text || fallbackText || ''
  const ok = await copyText(text)
  if (!ok) return
  btn.dataset.copied = 'true'
  const label = btn.querySelector('.copy-btn__label')
  if (label) label.textContent = 'Copied'
  clearTimeout(btn._t)
  btn._t = setTimeout(() => {
    btn.dataset.copied = 'false'
    if (label) label.textContent = 'Copy'
  }, 1600)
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

/** Empty-state card (when topic is empty or engine returns nothing). */
export function emptyCard(title, message) {
  return h('article', { class: 'out-card' }, [
    h('div', { class: 'out-card__head' }, [
      h('span', { class: 'out-card__title' }, [
        h('span', { class: 'dot' }),
        title,
      ]),
    ]),
    h('div', { class: 'out-card__body', style: { color: 'var(--text-3)', fontStyle: 'italic' } }, message),
  ])
}