import '../style.css'
import { mountToolPage } from '../pages/toolPage.js'

mountToolPage({
  toolId: 'shorts-script',
  crumb: { href: '/tools/shorts-script/', label: 'Shorts Scripts' },
  eyebrow: 'YouTube Shorts Script Generator',
  title: 'Storyboarded 30–60 second scripts, ready to record.',
  sub: 'Hook, beats, voiceover, and CTA — written in the rhythm that keeps viewers past the three-second drop.',
  helperText: {
    title: 'How this generator works',
    desc: 'The engine picks one of six narrative structures, then maps beats to the timing of your chosen length. Every beat is built around your topic.',
    tips: [
      'Length controls the beat timing — try Short first, then Long for a longer Short.',
      'Tone shifts the cold-open line — Dramatic opens hard, Mysterious opens quiet.',
      'Generate again to roll a different narrative structure on the same topic.',
    ],
  },
  inputLabel: 'Topic or hook',
  outputLabel: 'Short Script',
  primaryAction: 'Generate script',
})