// Tiny DOM helpers. We keep the API small on purpose — Vite handles the rest.

/** Shorthand for document.createElement with optional attrs/children. */
export function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue
    if (k === 'class') el.className = v
    else if (k === 'html') el.innerHTML = v
    else if (k === 'text') el.textContent = v
    else if (k === 'dataset') Object.assign(el.dataset, v)
    else if (k.startsWith('on') && typeof v === 'function') {
      el.addEventListener(k.slice(2).toLowerCase(), v)
    } else if (k === 'style' && typeof v === 'object') {
      Object.assign(el.style, v)
    } else if (v === true) {
      el.setAttribute(k, '')
    } else {
      el.setAttribute(k, v)
    }
  }
  appendChildren(el, children)
  return el
}

function appendChildren(parent, children) {
  if (children == null || children === false) return
  if (Array.isArray(children)) {
    children.forEach((c) => appendChildren(parent, c))
  } else if (children instanceof Node) {
    parent.appendChild(children)
  } else {
    parent.appendChild(document.createTextNode(String(children)))
  }
}

/** Query helpers (scoped to a root if provided). */
export const $  = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))

/** Write plain text into a Node, preserving whitespace. */
export function setText(node, text) {
  if (!node) return
  node.textContent = text
}

/** Copy a string to the clipboard with a graceful fallback. */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.left = '-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    console.warn('[copyText] failed:', e)
    return false
  }
}