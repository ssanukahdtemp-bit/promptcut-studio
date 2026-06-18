// Catalog of creator tools rendered in the homepage preview and across the site.
// Icons are inline SVG paths so we don't need any icon library.

export const tools = [
  {
    id: 'video-prompt',
    title: 'AI Video Prompt Generator',
    desc: 'Turn any idea into a polished text-to-video prompt for Sora, Veo, Runway, Pika and more.',
    href: '/tools/video-prompt/',
    icon: 'video',
    badge: 'Most used',
  },
  {
    id: 'shorts-script',
    title: 'YouTube Shorts Script Generator',
    desc: 'Storyboarded 30–60 second scripts with hook, beats, and call-to-action ready to record.',
    href: '/tools/shorts-script/',
    icon: 'script',
  },
  {
    id: 'viral-hook',
    title: 'Viral Hook Generator',
    desc: '20 scroll-stopping opening lines, ranked by style and emotion so you never start flat.',
    href: '/tools/viral-hook/',
    icon: 'hook',
    badge: 'New',
  },
  {
    id: 'thumbnail-prompt',
    title: 'Thumbnail Prompt Generator',
    desc: 'Generate click-magnet image prompts with subjects, mood, and overlay text guidance.',
    href: '/tools/thumbnail-prompt/',
    icon: 'image',
  },
]

export const iconPaths = {
  video:   'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2 .5v10h11V7H6Zm3 2.5 5 2.5-5 2.5v-5Z',
  script:  'M5 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5V4Zm2 2v12h8a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H7Zm2 3h5v2H9V9Zm0 4h5v2H9v-2Z',
  hook:    'M5 5h7v3H8v3h4v3H8v3H5V5Zm9 0h5v2h-3v2h3v2h-3v2h3v2h-5V5Z',
  image:   'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm2 1v9.586l3.293-3.293a1 1 0 0 1 1.414 0L13.5 15.086l1.793-1.793a1 1 0 0 1 1.414 0L18 14.586V6H6Zm0 12 4-4 2 2 3-3 2 2v3H6Z',
}

// Generator dropdown options shared across the mock generator card.
export const generatorOptions = {
  platform: [
    { value: 'sora',     label: 'Sora' },
    { value: 'veo',      label: 'Veo 2' },
    { value: 'runway',   label: 'Runway Gen-3' },
    { value: 'kling',    label: 'Kling 1.6' },
    { value: 'pika',     label: 'Pika 2.0' },
    { value: 'shorts',   label: 'YouTube Shorts' },
  ],
  style: [
    { value: 'cinematic',  label: 'Cinematic' },
    { value: 'documentary',label: 'Documentary' },
    { value: 'anime',      label: 'Anime' },
    { value: '3d',         label: '3D Render' },
    { value: 'lofi',       label: 'Lo-fi' },
    { value: 'vlog',       label: 'Vlog' },
  ],
  tone: [
    { value: 'dramatic',   label: 'Dramatic' },
    { value: 'curious',    label: 'Curious' },
    { value: 'mysterious', label: 'Mysterious' },
    { value: 'energetic',  label: 'Energetic' },
    { value: 'calm',       label: 'Calm' },
  ],
  length: [
    { value: 'short',   label: 'Short (≤30s)' },
    { value: 'medium',  label: 'Medium (30–45s)' },
    { value: 'long',    label: 'Long (45–60s)' },
  ],
  niche: [
    { value: 'auto',       label: 'Auto-detect' },
    { value: 'mystery',    label: 'Mystery' },
    { value: 'horror',     label: 'Horror' },
    { value: 'history',    label: 'History' },
    { value: 'documentary',label: 'Documentary' },
    { value: 'science',    label: 'Science' },
    { value: 'space',      label: 'Space' },
    { value: 'prehistoric',label: 'Prehistoric' },
    { value: 'cinematic',  label: 'Cinematic' },
    { value: 'motivation', label: 'Motivation' },
    { value: 'comedy',     label: 'Comedy' },
    { value: 'technology', label: 'Technology' },
  ],
}