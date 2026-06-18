// Demo outputs the homepage generator card renders when a user clicks Generate.
// These are intentionally rich so the layout looks alive in Phase 1. In Phase 2
// the same shape will be produced by the real generator engine and reused in
// every tool page.

export const sampleTopic = 'ancient shark discovered in the deep ocean'

export const sampleOutputs = {
  hook: {
    title: 'Viral Hook',
    body: `A 65-million-year-old shark was just pulled from the abyss — and scientists can't explain why it was glowing.
"No species on record has done that," one researcher whispered into the camera.`,
  },
  script: {
    title: 'Short Script',
    body: `[0:00] Cold open — black screen, sonar pulse. Text: "What they pulled up changed everything."
[0:03] Cut to drone POV above the research vessel. Sub descends.
[0:10] Inside the sub — close-up of a jaw dropping. The crew spots the glow.
[0:22] Researcher voiceover: "We thought we'd seen every shark on Earth."
[0:30] Reveal shot. Title card. CTA: follow for Part 2.`,
  },
  videoPrompt: {
    title: 'AI Video Prompt',
    body: `Cinematic deep-sea shot, bioluminescent <code>prehistoric shark</code> drifting past the submersible lights, volumetric god-rays piercing the abyss, slow-motion 60fps, anamorphic lens flares, National Geographic realism, dark navy and cyan palette, score: low cello + sonar pulses, aspect 9:16.`,
  },
  thumbnailPrompt: {
    title: 'Thumbnail Prompt',
    body: `Hyper-detailed thumbnail of a glowing prehistoric shark breaching ocean surface under moonlight, dramatic backlight, cinematic rim light, bold overlay text "65 MILLION YEARS", shocked scientist silhouette in foreground, high contrast teal and magenta, ultra sharp, 1280x720.`,
  },
  titles: {
    title: 'Title Ideas',
    body: `The 65-Million-Year-Old Shark That Shouldn't Exist · They Pulled a Living Fossil From the Deep · "It's Glowing" — What the Sub Discovered · Scientists Can't Explain This Shark · The Shark That Time Forgot`,
  },
  hashtags: {
    title: 'Hashtags',
    body: null,
    tags: [
      { label: '#shorts', tone: 'cyan' },
      { label: '#ocean', tone: '' },
      { label: '#deepsea', tone: '' },
      { label: '#shark', tone: 'purple' },
      { label: '#science', tone: '' },
      { label: '#discovery', tone: 'pink' },
      { label: '#livingfossil', tone: 'purple' },
      { label: '#aivideo', tone: 'cyan' },
    ],
  },
}