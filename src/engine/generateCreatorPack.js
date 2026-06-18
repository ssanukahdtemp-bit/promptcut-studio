// Main orchestrator: turns a user opts object into a full Creator Pack.
// Every public function returns the same shape so the UI can switch tools
// without changing the output renderer.
//
//   generateCreatorPack(opts) → {
//     hook, script, videoPrompt, thumbnailPrompt,
//     titles, description, hashtags
//   }
//
// Each value is a structured object (not raw HTML) so the UI can build DOM
// safely without ever needing innerHTML.

import {
  toneModifiers, styleModifiers, platformModifiers,
  lengthBeats, scriptStructures,
  hashtagBanks, detectNiches, subjectPhrases,
  revealPhrases,
} from './banks.js'

import {
  hookTemplates, hookFillers,
  titleTemplates, titleFillers,
  descriptionTemplates,
  videoPromptStructures,
  thumbnailTemplates, thumbnailTextIdeas,
} from './templates.js'

import {
  pickRandom, pickMany, fillTemplate,
  cleanTopic, isLongTopic, truncateTopic, topicTag,
  formatScript, joinHashtags,
} from './formatters.js'

const DEFAULTS = {
  topic: '',
  platform: 'sora',
  style: 'cinematic',
  tone: 'mysterious',
  length: 'medium',
  niche: 'auto',
}

/** Normalize opts — apply defaults, clean the topic. */
function resolveOpts(opts = {}) {
  const o = { ...DEFAULTS, ...opts }
  o.topic = cleanTopic(o.topic, '')
  o.platform = platformModifiers[o.platform] ? o.platform : 'sora'
  o.style    = styleModifiers[o.style]       ? o.style    : 'cinematic'
  o.tone     = toneModifiers[o.tone]         ? o.tone     : 'mysterious'
  o.length   = lengthBeats[o.length]         ? o.length   : 'medium'
  o.niche    = o.niche || 'auto'
  return o
}

// ---------- Hooks ---------------------------------------------------------

export function generateHook(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const template = pickRandom(hookTemplates)
  const useShort = isLongTopic(o.topic)
  // Mid-sentence use is lowercase; first-letter capitalization is handled
  // separately so we never get "the cover-up of Ancient shark..."
  const topicCased = useShort ? truncateTopic(o.topic, 5) : o.topic
  const topicInline = topicCased.charAt(0).toLowerCase() + topicCased.slice(1)
  const vars = {
    topic: topicInline,
    seconds: pickRandom(hookFillers.seconds),
    count:   pickRandom(hookFillers.count),
    time:    pickRandom(hookFillers.time),
  }
  let text = fillTemplate(template, vars)
  text = text.replace(/\s+/g, ' ').trim()
  text = text.charAt(0).toUpperCase() + text.slice(1)
  if (!/[.!?…]$/.test(text)) text += '.'
  return { kind: 'ok', text }
}

/** Generate N hook variants — used by the Viral Hook tool. */
export function generateHookVariants(opts, n = 6) {
  const seen = new Set()
  const variants = []
  let safety = 0
  while (variants.length < n && safety < 24) {
    safety++
    const h = generateHook(opts)
    if (h.kind !== 'ok') break
    if (!seen.has(h.text)) {
      seen.add(h.text)
      variants.push(h.text)
    }
  }
  return variants
}

// ---------- Script -------------------------------------------------------

export function generateScript(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const beats   = lengthBeats[o.length]
  const struct  = pickRandom(scriptStructures)
  const mood    = toneModifiers[o.tone].mood
  const reveal  = pickRandom(revealPhrases)
  const subject = pickRandom(subjectPhrases.any)

  // Build each beat with a slight narrative flavor based on tone.
  const toneOpeners = {
    dramatic:   ['Hard cut to black.', 'A single line of text, no music yet.', 'Silence, then impact.'],
    curious:    ['A quiet establishing shot.', 'A question we forgot to ask.', 'A small detail, then a big one.'],
    mysterious: ['A dark screen, sonar pulse.', 'A signal we did not expect.', 'A shape in the deep dark.'],
    energetic:  ['Hard cut on the action.', 'A countdown, then chaos.', 'The moment everything sped up.'],
    calm:       ['A slow wide shot.', 'A breath before the story begins.', 'A quiet scene that holds.'],
  }

  const topicCased = o.topic.charAt(0).toUpperCase() + o.topic.slice(1)
  const beatTexts = struct.beats.slice()
  beatTexts[0] = `${pickRandom(toneOpeners[o.tone])} ${pickRandom(['"', ''])}Open on the topic: ${topicCased}.${pickRandom(['"', ''])}`
  beatTexts[1] = `${capitalize(subject)} sits at the center of this. We anchor it with ${pickRandom(['one quick fact', 'a single detail', 'a short clip', 'one line of context'])}.`
  beatTexts[2] = `Build the tension. Show the evidence. The ${o.style} look keeps everything grounded in ${mood}.`
  beatTexts[3] = `Land the reveal — ${reveal}. The implication about ${o.topic} lands in one sentence.`
  beatTexts[4] = `Close on a line of voiceover and a follow CTA.`

  const lines = beats.map((b, i) => ({
    time: `${b.start}–${b.end} sec`,
    text: beatTexts[i] || struct.beats[i] || '',
  }))

  const closer = pickRandom(struct.closers)
  return { kind: 'ok', lines, closer }
}

function capitalize(s) {
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// ---------- AI Video Prompt ----------------------------------------------

export function generateVideoPrompt(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const plat  = platformModifiers[o.platform]
  const style = styleModifiers[o.style]
  const tone  = toneModifiers[o.tone]

  const vars = {
    topic:         o.topic,
    style:         style.desc,
    rendering:     style.rendering,
    lens:          style.lens,
    palette:       style.palette,
    motion:        tone.motion,
    mood:          tone.mood,
    toneLighting:  tone.lighting,
    platform:      plat.desc,
    extra:         plat.extra,
    aspect:        plat.aspect,
  }

  const structure = pickRandom(videoPromptStructures)
  const text = fillTemplate(structure, vars)

  // Pull 1-2 short phrases to highlight as on-image direction.
  const highlights = pickMany([
    style.desc, tone.short, plat.desc.split(' ')[0],
    'vertical 9:16', '60fps', 'cinematic lighting', 'documentary realism',
    'photorealistic', 'anamorphic', 'low-key', 'volumetric fog',
  ], 3)

  return { kind: 'ok', text, highlights }
}

// ---------- Thumbnail Prompt ---------------------------------------------

export function generateThumbnailPrompt(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const tone  = toneModifiers[o.tone]
  const style = styleModifiers[o.style]

  const vars = {
    topic:   o.topic,
    mood:    tone.mood,
    palette: style.palette,
  }
  const text = fillTemplate(pickRandom(thumbnailTemplates), vars)

  const overlay = pickRandom(thumbnailTextIdeas)
  const extras = pickMany(thumbnailTextIdeas.filter((t) => t !== overlay), 2)

  return { kind: 'ok', text, overlayText: overlay, extras }
}

// ---------- Titles -------------------------------------------------------

export function generateTitles(opts, n = 5) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const seen = new Set()
  const out = []
  let safety = 0
  while (out.length < n && safety < 24) {
    safety++
    const tmpl = pickRandom(titleTemplates)
    const vars = {
      topic:     o.topic,
      number:    pickRandom(titleFillers.number),
      time:      pickRandom(titleFillers.time),
      adjective: pickRandom(titleFillers.adjective),
    }
    const t = fillTemplate(tmpl, vars).replace(/\s+/g, ' ').trim()
    if (t && !seen.has(t)) {
      seen.add(t)
      out.push(t)
    }
  }
  return { kind: 'ok', items: out }
}

// ---------- Description --------------------------------------------------

export function generateDescription(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }
  const tmpl = pickRandom(descriptionTemplates)
  const text = fillTemplate(tmpl, { topic: o.topic }).replace(/\s+/g, ' ').trim()
  return { kind: 'ok', text }
}

// ---------- Hashtags -----------------------------------------------------

export function generateHashtags(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) return { kind: 'empty' }

  const detected = detectNiches(o.topic)
  let chosenNiches
  if (o.niche && o.niche !== 'auto' && hashtagBanks[o.niche]) {
    chosenNiches = [o.niche, ...detected.filter((n) => n !== o.niche)]
  } else if (detected.length > 0) {
    chosenNiches = detected
  } else {
    chosenNiches = ['cinematic']
  }

  // Pick 2-3 from each chosen niche, dedupe, cap at ~10.
  const tagSet = new Set(hashtagBanks.always)
  for (const n of chosenNiches) {
    const pool = hashtagBanks[n] || []
    for (const t of pickMany(pool, 3)) tagSet.add(t)
  }
  // Always include a topic-derived tag if it makes sense.
  const tag = topicTag(o.topic).slice(0, 3).join('')
  if (tag && tag.length >= 4) tagSet.add('#' + tag)

  const tags = Array.from(tagSet).slice(0, 11).map((label) => ({ label, tone: toneForTag(label) }))
  return { kind: 'ok', tags }
}

function toneForTag(label) {
  const l = label.toLowerCase()
  if (l.includes('mystery') || l.includes('horror') || l.includes('scary')) return 'pink'
  if (l.includes('cinematic') || l.includes('ai') || l.includes('shortfilm')) return 'purple'
  return ''
}

// ---------- Public: full Creator Pack ------------------------------------

export function generateCreatorPack(opts) {
  const o = resolveOpts(opts)
  if (!o.topic) {
    return {
      ok: false,
      reason: 'empty',
      hook: '',
      script: null,
      videoPrompt: '',
      thumbnailPrompt: null,
      titles: [],
      description: '',
      hashtags: [],
    }
  }

  const hook   = generateHook(o)
  const script = generateScript(o)
  const vp     = generateVideoPrompt(o)
  const tp     = generateThumbnailPrompt(o)
  const titles = generateTitles(o, 5)
  const desc   = generateDescription(o)
  const tags   = generateHashtags(o)

  return {
    ok: true,
    hook: hook.kind === 'ok' ? hook.text : '',
    script: script.kind === 'ok' ? script : null,
    videoPrompt: vp.kind === 'ok' ? vp : null,
    thumbnailPrompt: tp.kind === 'ok' ? tp : null,
    titles: titles.kind === 'ok' ? titles.items : [],
    description: desc.kind === 'ok' ? desc.text : '',
    hashtags: tags.kind === 'ok' ? tags.tags : [],
  }
}