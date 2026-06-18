// Utility helpers for the generator engine. Pure functions, no DOM access.

/** Pick one random element from an array. Throws if the array is empty. */
export function pickRandom(arr) {
  if (!arr || arr.length === 0) return ''
  return arr[Math.floor(Math.random() * arr.length)]
}

/** Pick N unique random elements from an array. Order is randomized. */
export function pickMany(arr, n) {
  if (!arr || arr.length === 0) return []
  const copy = arr.slice()
  const out = []
  const count = Math.min(n, copy.length)
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * copy.length)
    out.push(copy.splice(idx, 1)[0])
  }
  return out
}

/**
 * Fill {placeholder} tokens in a template by looking up keys in `vars`.
 * Missing keys fall back to the literal placeholder text so templates
 * never silently drop content.
 */
export function fillTemplate(template, vars) {
  if (!template) return ''
  return String(template).replace(/\{(\w+)\}/g, (_, key) => {
    if (vars && Object.prototype.hasOwnProperty.call(vars, key) && vars[key] != null) {
      return String(vars[key])
    }
    return `{${key}}`
  })
}

/**
 * Clean a topic string: trim, collapse whitespace, strip trailing punctuation.
 * Returns the topic with whatever casing the user typed — we lowercase mid
 * sentence manually at template-fill time.
 */
export function cleanTopic(topic, fallback = 'this discovery') {
  if (!topic || typeof topic !== 'string') return fallback
  const t = topic.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/g, '')
  if (!t) return fallback
  return t
}

/** Title-case version of the topic for use as a heading or title slot. */
export function titleCaseTopic(topic) {
  const t = cleanTopic(topic)
  return t.charAt(0).toUpperCase() + t.slice(1)
}

/**
 * Topic is "short enough" if it has at most ~6 words. Short topics get
 * spliced into templates as-is; longer topics may get shortened for hooks
 * to keep the line punchy.
 */
export function isLongTopic(topic) {
  return cleanTopic(topic).split(' ').length > 6
}

/** Truncate a topic to roughly N words, ending on a whole word. */
export function truncateTopic(topic, maxWords = 6) {
  const words = cleanTopic(topic).split(' ')
  if (words.length <= maxWords) return words.join(' ')
  return words.slice(0, maxWords).join(' ') + '…'
}

/** Lower-case copy of a topic for hashtag use, dropping punctuation. */
export function topicTag(topic) {
  return cleanTopic(topic)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
}

/**
 * Format a beat array into a readable script:
 *   0–3 sec: First line.
 *   3–12 sec: Second line.
 *
 * Returns an array of { time, text } objects so the UI can render them as
 * proper DOM nodes (no innerHTML, no XSS surface).
 */
export function formatScript(beats) {
  return beats.map((b) => ({
    time: `${b.start}–${b.end} sec`,
    text: b.text,
  }))
}

/** Join an array of tag objects into a space-separated hashtag string. */
export function joinHashtags(tags) {
  return (tags || []).map((t) => t.label || t).join(' ')
}

/** Build a friendly empty-state message for the output grid. */
export function emptyPackMessage(reason = 'empty') {
  if (reason === 'empty') {
    return {
      hook: 'Drop a topic above and hit Generate to see your hook options.',
      script: 'Your script beats will appear here once you add a topic.',
      videoPrompt: 'A full AI video prompt will appear here once you generate.',
      thumbnailPrompt: 'A thumbnail prompt and overlay text ideas will appear here.',
      titles: 'Five title ideas will appear here, ready to copy.',
      description: 'A YouTube description will appear here, ready to paste.',
      hashtags: 'Topic-tuned hashtags will appear here.',
    }
  }
  return {}
}