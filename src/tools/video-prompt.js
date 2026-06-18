import '../style.css'
import { mountToolPage } from '../pages/toolPage.js'

mountToolPage({
  toolId: 'video-prompt',
  crumb: { href: '/tools/video-prompt/', label: 'Video Prompts' },
  eyebrow: 'AI Video Prompt Generator',
  title: 'Turn any idea into a cinematic video prompt.',
  sub: 'Write once, render anywhere — Sora, Veo, Runway, Kling, Pika. The same prompt, the same quality, no API bill.',
  helperText: {
    title: 'How this generator works',
    desc: 'The engine assembles a prompt from a library of cinematic structures, platform-specific direction, and your chosen style and tone. Hit Generate again to get a new variation on the same topic.',
    tips: [
      'Pick the platform first — the engine adds platform-specific physics and motion language.',
      'Use Niche = Auto-detect if you want the hashtags to match your topic.',
      'Click "Generate again" to get a new variation on the same idea.',
    ],
  },
  inputLabel: 'Your idea',
  outputLabel: 'AI Video Prompt',
  primaryAction: 'Generate prompt',
})