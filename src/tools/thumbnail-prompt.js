import '../style.css'
import { mountToolPage } from '../pages/toolPage.js'

mountToolPage({
  toolId: 'thumbnail-prompt',
  crumb: { href: '/tools/thumbnail-prompt/', label: 'Thumbnail Prompts' },
  eyebrow: 'Thumbnail Prompt Generator',
  title: 'Click-magnet thumbnails, described in five lines.',
  sub: 'Composition, lighting, color grade, and a bold overlay text idea — drop straight into Midjourney, Ideogram, or Flux.',
  helperText: {
    title: 'How this generator works',
    desc: 'The engine picks one of 12 thumbnail compositions, then layers in your tone, palette, and overlay text. It also produces alternate text ideas in case you want to A/B test.',
    tips: [
      'Use Style = Cinematic for a dark-mood thumbnail, Documentary for a real-shot look.',
      'The Overlay text is short and ALL-CAPS — designed for high-CTR thumbnails.',
      'Pair the prompt with the AI Video Prompt to keep the thumbnail and the opening frame consistent.',
    ],
  },
  inputLabel: 'Video topic',
  outputLabel: 'Thumbnail Prompt',
  primaryAction: 'Generate thumbnail prompt',
})