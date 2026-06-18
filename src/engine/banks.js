// Phrase banks and modifiers used by the template engine.
// Every bank is an array of strings. The engine picks from these at generate
// time so each click produces a different output.
//
// To grow quality: add more entries here. To change tone: tweak the lists.

export const subjectPhrases = {
  any: [
    'a hidden truth',
    'an impossible discovery',
    'a forgotten piece of the story',
    'a pattern nobody noticed',
    'a signal nobody expected',
    'a clue that breaks the timeline',
    'a question we stopped asking',
  ],
  water: ['a creature older than memory', 'a shadow under the surface', 'something moving in the trench', 'a light where there should be none'],
  space: ['a transmission from deep space', 'a signal from a dead star', 'a planet we are not supposed to see', 'an object the catalog never listed'],
  tech: ['a behavior the model was not trained on', 'a reaction no one predicted', 'a quiet failure nobody flagged'],
  history: ['a page torn out of the record', 'a building that should not have been there', 'a name the textbooks skipped'],
  human: ['a choice that changed everything', 'a single decision', 'a habit that quietly compounds'],
}

export const scalePhrases = [
  'in front of millions of viewers',
  'on camera',
  'during a routine scan',
  'in a place we thought we had mapped',
  'without anyone noticing at first',
  'before the dive team fully understood what they were seeing',
]

export const revealPhrases = [
  'the footage surfaced',
  'the data came back',
  'the image sharpened',
  'the story finally broke',
  'the evidence stacked up',
  'the lab confirmed it',
  'the team went quiet',
]

export const questions = [
  'What were they thinking?',
  'Why did nobody talk about this?',
  'How did this stay hidden for so long?',
  'What else are we missing?',
  'What if it is real?',
  'And why now?',
]

// Tone modifiers — applied as adjectives / atmosphere in prompts.
export const toneModifiers = {
  dramatic: {
    short: 'dramatic',
    lighting: 'high-contrast cinematic lighting',
    motion: 'slow, deliberate camera move',
    score: 'tense orchestral score',
    mood: 'tense and unsettling',
  },
  curious: {
    short: 'curious',
    lighting: 'soft natural light',
    motion: 'gentle tracking shot',
    score: 'curious minimal score',
    mood: 'thoughtful and wondering',
  },
  mysterious: {
    short: 'mysterious',
    lighting: 'low-key lighting with volumetric fog',
    motion: 'slow push-in',
    score: 'low cello and sonar pulses',
    mood: 'dark and mysterious',
  },
  energetic: {
    short: 'energetic',
    lighting: 'punchy high-key lighting',
    motion: 'fast-paced cuts and whip pans',
    score: 'driving beat',
    mood: 'fast and electric',
  },
  calm: {
    short: 'calm',
    lighting: 'soft diffused window light',
    motion: 'long static shot',
    score: 'ambient pad',
    mood: 'calm and reflective',
  },
}

// Style modifiers — shape the visual treatment of the prompt.
export const styleModifiers = {
  cinematic: {
    desc: 'cinematic',
    rendering: 'photorealistic cinematic render',
    lens: 'anamorphic lens flares',
    grain: 'fine film grain',
    palette: 'rich cinematic color grade',
  },
  documentary: {
    desc: 'documentary',
    rendering: 'National Geographic realism',
    lens: 'long lens with shallow depth',
    grain: 'documentary texture',
    palette: 'naturalistic palette',
  },
  anime: {
    desc: 'anime',
    rendering: 'high-end anime aesthetic with hand-drawn detail',
    lens: 'expressive cel-shaded look',
    grain: 'clean line art',
    palette: 'saturated anime palette',
  },
  '3d': {
    desc: '3D',
    rendering: '3D render with PBR materials and global illumination',
    lens: 'volumetric light',
    grain: 'ray-traced reflections',
    palette: 'modern cinematic 3D look',
  },
  lofi: {
    desc: 'lo-fi',
    rendering: 'lo-fi grain aesthetic',
    lens: 'soft vignette',
    grain: 'heavy film grain',
    palette: 'muted warm palette',
  },
  vlog: {
    desc: 'first-person',
    rendering: 'first-person POV realism',
    lens: 'wide handheld lens',
    grain: 'smartphone texture',
    palette: 'natural daylight palette',
  },
}

// Platform modifiers — flavor text and constraints for the AI video prompt.
export const platformModifiers = {
  sora: {
    desc: 'Sora-grade realism',
    aspect: 'vertical 9:16',
    extra: 'physically accurate materials, accurate reflections and refractions',
  },
  veo: {
    desc: 'Veo 2 fidelity',
    aspect: 'vertical 9:16',
    extra: 'high-fidelity physics, accurate object permanence',
  },
  runway: {
    desc: 'Runway Gen-3 motion',
    aspect: 'vertical 9:16',
    extra: 'stylized motion, expressive camera moves',
  },
  kling: {
    desc: 'Kling 1.6 motion',
    aspect: 'vertical 9:16',
    extra: 'human-motion focus, smooth limb articulation',
  },
  pika: {
    desc: 'Pika 2.0 expression',
    aspect: 'vertical 9:16',
    extra: 'expressive camera and character motion',
  },
  shorts: {
    desc: 'YouTube Shorts pacing',
    aspect: 'vertical 9:16',
    extra: 'fast hook in the first 2 seconds',
  },
}

// Length beats — how many seconds each phase of the script gets.
export const lengthBeats = {
  short:  [
    { label: 'Cold open', start: 0,  end: 2  },
    { label: 'Setup',    start: 2,  end: 10 },
    { label: 'Build',    start: 10, end: 22 },
    { label: 'Twist',    start: 22, end: 28 },
    { label: 'CTA',      start: 28, end: 30 },
  ],
  medium: [
    { label: 'Cold open', start: 0,  end: 3  },
    { label: 'Setup',    start: 3,  end: 12 },
    { label: 'Build',    start: 12, end: 30 },
    { label: 'Twist',    start: 30, end: 42 },
    { label: 'CTA',      start: 42, end: 45 },
  ],
  long: [
    { label: 'Cold open', start: 0,  end: 3  },
    { label: 'Setup',    start: 3,  end: 15 },
    { label: 'Build',    start: 15, end: 38 },
    { label: 'Twist',    start: 38, end: 55 },
    { label: 'CTA',      start: 55, end: 60 },
  ],
}

// Script structure library — each structure gives a different narrative arc.
// The orchestrator picks one per generation so repeat clicks feel different.
export const scriptStructures = [
  {
    name: 'classic-reveal',
    beats: [
      'Open with a single, striking image that hooks before the narrator speaks.',
      'Establish who or what is at the center of the story and why we should care.',
      'Build tension with evidence — a chart, a sound, a slow reveal — that reframes the topic.',
      'Land the twist: the implication nobody is talking about yet.',
      'Close on a single line of voiceover and a clear follow-for-part-two CTA.',
    ],
    closers: [
      'Maybe what we were told was only the part we could prove.',
      'The story is bigger than this Short. Follow for the next part.',
      'Tell me in the comments what you think is really going on.',
    ],
  },
  {
    name: 'mystery-box',
    beats: [
      'Drop the viewer straight into a question with no obvious answer.',
      'Show the first clue — usually a detail most people would scroll past.',
      'Layer two more clues that look unrelated until the final beat.',
      'Connect the dots in one sentence; let the implication breathe.',
      'End with a soft CTA that invites speculation, not just follows.',
    ],
    closers: [
      'If you solved it before the reveal, drop a 🧠 in the comments.',
      'Most people will miss clue number two. Watch again and tell me what you see.',
      'Save this Short — we will revisit it when the next piece breaks.',
    ],
  },
  {
    name: 'documentary-cold-open',
    beats: [
      'Establishing shot. Location. Time. One ambient sound. No narration yet.',
      'Cut to a face or a piece of evidence. The narrator sets up the topic in one sentence.',
      'Walk through the timeline — past, present, what changed, what did not.',
      'Bring in the wider context: why this topic matters beyond the headline.',
      'Close on a sober line of voiceover and a follow CTA for the long-form piece.',
    ],
    closers: [
      'This is one piece of a much larger picture. The full breakdown is on the channel.',
      'Documentaries are built scene by scene. This Short is just the opening shot.',
      'Follow to see how this story develops over the next few weeks.',
    ],
  },
  {
    name: 'pov-journey',
    beats: [
      'First-person: "We are going to {topic}." Establish stakes in one line.',
      'Show the journey — a location, an object, a person — that pulls us in.',
      'Complication: something unexpected happens that changes the plan.',
      'Resolution: the new understanding we walk away with.',
      'End on what the viewer can do next — watch, save, share, comment.',
    ],
    closers: [
      'That is what we found. The full version lives on the channel.',
      'If you want to see the uncut version, it is linked at the top of the channel.',
      'Save this Short before the algorithm buries it.',
    ],
  },
  {
    name: 'listicle',
    beats: [
      'Open by promising a specific number of things the viewer is about to learn.',
      'Item one — name it, show it, give the one detail that matters.',
      'Item two — escalate. The stakes should rise from item to item.',
      'Item three (and optional four) — land the strongest, most surprising item last.',
      'Recap in one sentence and CTA into the long-form or the next Short.',
    ],
    closers: [
      'That is the list. Which one surprised you most? Drop it in the comments.',
      'Save this — you will want to come back to items two and three.',
      'If you want more lists like this, follow the channel.',
    ],
  },
  {
    name: 'chrono',
    beats: [
      'Anchor the timeline: a specific year, a specific moment, a clear before-and-after.',
      'Move forward in time — what changed, what stayed the same, what broke.',
      'Add the human detail: one person, one quote, one moment that survived the timeline.',
      'Land on the present-day implication: why this still matters today.',
      'Close on a forward-looking line that points toward the next chapter.',
    ],
    closers: [
      'That is the story so far. The next chapter is being written right now.',
      'Follow to see how the next chapter of this story unfolds.',
      'Save this Short if you want to compare it with the next one we publish.',
    ],
  },
]

// Hook template library moved to ./templates.js
// Title templates moved to ./templates.js
// Description templates moved to ./templates.js
// Video prompt structures moved to ./templates.js
// Thumbnail templates moved to ./templates.js
// Thumbnail text ideas moved to ./templates.js

// Hashtag banks — keyed by niche + an "always" set every generation includes.
export const hashtagBanks = {
  always:        ['#Shorts', '#YouTubeShorts', '#Viral'],
  cinematic:     ['#Cinematic', '#Filmmaking', '#AIVideo', '#ShortFilm'],
  mystery:       ['#Mystery', '#Unsolved', '#DarkSecrets', '#Clues'],
  horror:        ['#Horror', '#Scary', '#Creepy', '#DarkStory'],
  history:       ['#History', '#HistoryFacts', '#AncientHistory'],
  documentary:   ['#Documentary', '#Facts', '#Educational', '#DeepDive'],
  science:       ['#Science', '#Discovery', '#ScienceExplained'],
  space:         ['#Space', '#Astronomy', '#Cosmos', '#Universe'],
  prehistoric:   ['#Prehistoric', '#AncientCreatures', '#Dinosaurs'],
  motivation:    ['#Motivation', '#Mindset', '#Growth', '#Inspiration'],
  comedy:        ['#Comedy', '#Funny', '#Relatable'],
  technology:    ['#Tech', '#AI', '#FutureTech'],
  human:         ['#Storytime', '#HumanStory', '#Life'],
}

// Auto-detect niches from topic keywords. Returns an array of matched niche keys.
const nicheKeywords = {
  mystery:     ['mystery', 'secret', 'clue', 'unsolved', 'missing', 'vanished', 'hidden', 'conspiracy'],
  horror:      ['horror', 'scary', 'creepy', 'ghost', 'haunted', 'demon', 'dark', 'nightmare', 'terrify'],
  history:     ['history', 'ancient', 'century', 'empire', 'roman', 'medieval', 'war', 'civilization'],
  documentary: ['documentary', 'investigation', 'report', 'case', 'story of'],
  science:     ['science', 'physics', 'chemistry', 'biology', 'experiment', 'research', 'lab'],
  space:       ['space', 'planet', 'galaxy', 'star', 'nasa', 'cosmos', 'asteroid', 'orbit', 'mars', 'moon', 'satellite'],
  prehistoric: ['prehistoric', 'dinosaur', 'fossil', 'ancient shark', 'megalodon', 'creature', 'extinct', 'ancient species', 'living fossil'],
  motivation:  ['motivation', 'mindset', 'habit', 'discipline', 'goal', 'success', 'growth'],
  comedy:      ['funny', 'comedy', 'humor', 'joke', 'meme', 'prank'],
  technology:  ['ai', 'robot', 'tech', 'software', 'algorithm', 'computer', 'machine', 'neural', 'gpt', 'model', 'chatgpt'],
  cinematic:   ['cinematic', 'trailer', 'film', 'movie', 'scene', 'noir'],
}

export function detectNiches(topic) {
  const t = (topic || '').toLowerCase()
  if (!t.trim()) return []
  const hits = new Set()
  for (const [niche, kws] of Object.entries(nicheKeywords)) {
    if (kws.some((kw) => t.includes(kw))) hits.add(niche)
  }
  return Array.from(hits)
}