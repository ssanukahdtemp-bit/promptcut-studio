import '../style.css'
import { mountToolPage } from '../pages/toolPage.js'

mountToolPage({
  toolId: 'viral-hook',
  crumb: { href: '/tools/viral-hook/', label: 'Viral Hooks' },
  eyebrow: 'Viral Hook Generator',
  title: 'Scroll-stopping opening lines, ranked by emotion.',
  sub: 'Six hook variants per click — different templates, different angles, same topic. Pick the one that fits, remix the rest.',
  helperText: {
    title: 'How this generator works',
    desc: 'The engine picks from a library of 20+ hook templates and combines each with your topic, platform, tone, and length. Every click returns a fresh bank.',
    tips: [
      'Tone matters: Dramatic hooks open hard, Mysterious hooks open quiet.',
      'Each variant uses a different template — read them aloud and pick the one that sounds like you.',
      'The hook bank lives above the titles so you can pair them quickly.',
    ],
  },
  inputLabel: 'Topic or angle',
  outputLabel: 'Hook Bank',
  primaryAction: 'Generate hooks',
})