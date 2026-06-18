// Guides surfaced on the homepage preview, the /guides catalog, and the
// individual guide pages. Each guide is a real, useful article — no thin
// SEO filler. Steps use a stable shape so the renderer can build them as
// structured nodes.

export const guides = [
  {
    id: 'how-to-write-ai-video-prompts',
    slug: 'how-to-write-ai-video-prompts',
    title: 'How to write AI video prompts that actually render',
    short: 'A field-tested 5-element formula that works on Sora, Veo, Runway, Pika, and Kling.',
    intro: 'Every text-to-video model interprets prompts slightly differently, but a small set of universal rules will get you cinematic, usable results on all of them. This guide walks through the 5-element formula, the platform-specific tweaks, and the mistakes that quietly tank your output quality.',
    level: 'Beginner',
    readMin: 9,
    href: '/guides/how-to-write-ai-video-prompts.html',
    relatedTools: ['video-prompt', 'thumbnail-prompt'],
    relatedPacks: ['cinematic-trailer-prompts', 'space-documentary-prompts', 'ancient-creatures-prompts'],
    body: {
      whyItMatters: 'A vague prompt returns a vague video. A structured prompt returns something you can actually cut into a Short. The difference is not talent — it is structure.',
      steps: [
        {
          title: 'Lead with the subject',
          body: 'Open the prompt with what the camera is looking at. "A lone astronaut on a red Martian plain" beats "an astronaut scene" every time. Be specific — a Roman gladiator is better than a warrior; a saber-toothed cat is better than a prehistoric predator.',
        },
        {
          title: 'Describe the camera move',
          body: 'Pick one camera motion and stick with it: static shot, slow dolly, slow push-in, slow pull-back, drone pull-up, POV walk, handheld. Mixing multiple camera moves in one prompt tends to confuse the model and produce jittery output.',
        },
        {
          title: 'Specify the lighting',
          body: 'Lighting carries more of the cinematic feel than anything else. Common cinematic lighting options: golden hour, low-key chiaroscuro, neon, fluorescent, candlelight, fog-diffused daylight, sodium streetlight, moonlight. Pick one per shot.',
        },
        {
          title: 'Add lens and rendering style',
          body: 'Lens and rendering style tell the model what the image should feel like. Examples: anamorphic lens flares, 35mm film grain, photorealistic, hyper-detailed, anime aesthetic, 3D render with PBR materials, lo-fi grain, first-person POV realism.',
        },
        {
          title: 'Specify aspect ratio, motion, and technical details',
          body: 'Always close with the technical details: vertical 9:16, slow motion 60fps, atmospheric particles, hyper-detailed, dust in the air. These are the safety rails that keep the render usable in your Short.',
        },
      ],
      examples: [
        {
          label: 'Generic prompt (poor)',
          text: 'A cool cinematic scene with a robot looking at the city.',
        },
        {
          label: 'Structured prompt (great)',
          text: 'Cinematic close-up of a lone robot standing on a rooftop overlooking a neon-lit city at night, low-key cinematic lighting, anamorphic lens flares, atmospheric rain, 60fps, vertical 9:16.',
        },
        {
          label: 'Documentary-style prompt',
          text: 'Slow push-in on the surface of Mars at sunrise, dust storm on the horizon, rover in foreground, hyper-realistic NASA reference, golden hour rim light, vertical 9:16.',
        },
      ],
      mistakes: [
        {
          title: 'Starting with adjectives',
          body: '"Beautiful, stunning, amazing scene…" gives the model nothing to anchor on. Open with the subject instead.',
        },
        {
          title: 'Using negation',
          body: '"No cars, no people, no buildings" — text-to-video models often ignore negations. Describe what should be there, not what should not.',
        },
        {
          title: 'Mixing too many subjects',
          body: 'Three subjects in one prompt means three half-formed subjects. One subject, fully described, almost always looks better.',
        },
        {
          title: 'Forgetting aspect ratio',
          body: 'A horizontal cinematic shot will not cut into a vertical Short. Always specify vertical 9:16 (or whatever your target is).',
        },
        {
          title: 'Skipping the camera move',
          body: 'A static, unmoving shot can work, but a model with no direction often produces a slow zoom by default — which usually looks cheap. Specify the motion you want.',
        },
      ],
      closing: 'You do not need to memorize a 50-element formula. The five elements above — subject, camera, lighting, lens/render, technical — cover 90% of what makes a prompt usable. Start with the free AI Video Prompt Generator to see the formula applied automatically.',
    },
  },
  {
    id: 'how-to-make-youtube-shorts-with-ai',
    slug: 'how-to-make-youtube-shorts-with-ai',
    title: 'How to make YouTube Shorts with AI (full workflow)',
    short: 'From idea to upload — a 6-step workflow that turns a topic into a finished Short.',
    intro: 'A 30-second Short is not a "short video". It is a different medium with its own pacing, its own hook structure, and its own retention math. This guide walks through the entire workflow from idea to upload using free AI tools — no paid API, no expensive editor.',
    level: 'Beginner',
    readMin: 11,
    href: '/guides/how-to-make-youtube-shorts-with-ai.html',
    relatedTools: ['shorts-script', 'viral-hook', 'video-prompt', 'thumbnail-prompt'],
    relatedPacks: ['history-shorts-prompts', 'mystery-story-prompts', 'horror-ai-video-prompts'],
    body: {
      whyItMatters: 'Most failed Shorts fail in the first 1.5 seconds. The rest fail because the script and the visuals are not telling the same story. This workflow fixes both.',
      steps: [
        {
          title: 'Pick a topic with emotional stakes',
          body: 'Topics that win on Shorts are not the most informative — they are the ones that make the viewer feel something. Surprise, fear, curiosity, recognition, awe, dread. Before you generate anything, write down the emotion you want the viewer to feel by second 3.',
        },
        {
          title: 'Generate a viral hook in the first 1-2 seconds',
          body: 'Use the Viral Hook Generator to produce six hook variants on the same topic. Pick the one that sounds like you — not the most clever one. Read it aloud. If you cannot deliver it in under 2 seconds, shorten it.',
        },
        {
          title: 'Write a 5-beat timed script',
          body: 'Use the Shorts Script Generator with Length = Short (≤30s). You will get five beats: cold open (0-2s), setup (2-10s), build (10-22s), twist (22-28s), CTA (28-30s). The five-beat structure is not arbitrary — it matches how attention drops on Shorts.',
        },
        {
          title: 'Generate cinematic video prompts for each beat',
          body: 'For each script beat, generate a 4-6 second video clip with the AI Video Prompt Generator. One beat = one prompt = one clip. Stack them in your editor.',
        },
        {
          title: 'Create a thumbnail prompt that matches the opening frame',
          body: 'Your thumbnail should look like a more dramatic version of your opening frame. Use the Thumbnail Prompt Generator with the same topic — it will produce composition, lighting, and overlay text in one shot.',
        },
        {
          title: 'Add platform metadata',
          body: 'Title (under 60 chars, include the topic and a curiosity gap), description (1-2 lines that read like a tweet), hashtags (5-10 tags, mix of broad and niche). The Studio Generator produces all three for free.',
        },
      ],
      examples: [
        {
          label: 'Topic',
          text: 'Why most people quit journaling after 2 weeks',
        },
        {
          label: 'Hook',
          text: 'You bought the journal. You wrote three pages. Then it sat on your shelf for a year. Here is what actually broke the streak.',
        },
        {
          label: 'Script (Short)',
          text: '0-2s: "You bought the journal. You wrote three pages." 2-10s: "Then it sat on your shelf for a year. You told yourself you would pick it up tomorrow." 10-22s: "Tomorrow became a month. The journal moved from desk to drawer." 22-28s: "Here is what actually broke the streak: not the writing. The pressure." 28-30s: "Save this and try the 2-minute rule instead."',
        },
        {
          label: 'Video prompt (one beat)',
          text: 'Cinematic close-up of a leather-bound journal sitting on a shelf, dust particles in a shaft of morning light, slow push-in, shallow depth of field, warm cinematic tone, vertical 9:16.',
        },
      ],
      mistakes: [
        {
          title: 'Cold opens that do not have stakes',
          body: '"Today we are going to talk about journaling" loses the viewer in the first second. The cold open should establish stakes or surprise immediately.',
        },
        {
          title: 'Scripts that try to teach in 30 seconds',
          body: 'Shorts are not tutorials. They are hooks with a payoff. Save the tutorial for the long-form video.',
        },
        {
          title: 'Voiceover that does not match the visual',
          body: 'If the script says "the camera pans across the desert" and the video shows a city skyline, retention dies. Always read the script while watching the visual at least once.',
        },
        {
          title: 'No CTA',
          body: 'A Short without a closing CTA wastes the strongest moment of the video — when the viewer has watched the whole thing. Close on a follow, a save, or a "watch part 2".',
        },
        {
          title: 'Hashtag stuffing',
          body: 'A wall of 30 hashtags looks desperate. 5-10 tags, mixing one or two broad (#shorts) and a few niche (#journaling #productivity), performs better.',
        },
      ],
      closing: 'You can ship a complete Short in under an hour using only free tools. The Shorts Script Generator, Viral Hook Generator, and AI Video Prompt Generator cover the entire production pipeline.',
    },
  },
  {
    id: 'how-to-write-viral-hooks',
    slug: 'how-to-write-viral-hooks',
    title: 'How to write viral hooks that stop the scroll',
    short: 'The 5 hook patterns that win on Shorts, plus how to test 10 variants in 30 seconds.',
    intro: 'The first 1-3 seconds of your Short decide whether anyone watches the rest. A great hook is a pattern interrupt — it makes the viewer stop scrolling long enough to commit. This guide breaks down the five patterns that win, with examples and a 30-second testing workflow.',
    level: 'Beginner',
    readMin: 7,
    href: '/guides/how-to-write-viral-hooks.html',
    relatedTools: ['viral-hook', 'shorts-script'],
    relatedPacks: ['horror-ai-video-prompts', 'mystery-story-prompts', 'cinematic-trailer-prompts'],
    body: {
      whyItMatters: 'You can have the best script, the best visuals, and the best voiceover in the world — none of it matters if the viewer scrolls past in the first second.',
      steps: [
        {
          title: 'Open with a question, claim, or surprise — never a slow intro',
          body: '"Hi guys, today we are going to talk about…" is the fastest way to lose the viewer. The first sentence must create a question, make a claim, or introduce a surprise.',
        },
        {
          title: 'Use specific numbers',
          body: '"Many people" is forgettable. "Nine out of ten" is concrete. "Three minutes" is specific. Specificity reads as credibility.',
        },
        {
          title: 'Imply consequences',
          body: 'A hook that says "This is interesting" is weaker than a hook that says "This changes everything we knew about X". The viewer needs to feel that skipping has a cost.',
        },
        {
          title: 'Match the tone to your content',
          body: 'A dramatic hook on a calm product review feels manipulative. A curious hook on a horror topic feels underwhelming. Use the Studio Generator\'s Tone dropdown to roll hooks in the right register.',
        },
        {
          title: 'Test 5-10 variants and pick the one that sounds like you',
          body: 'Click Generate again 5-10 times. Read each hook aloud. Pick the one that you would actually say to a friend. That is your hook.',
        },
      ],
      examples: [
        {
          label: 'Question hook',
          text: 'What if the deep ocean is hiding a predator we thought was extinct?',
        },
        {
          label: 'Claim hook',
          text: 'They told us this creature vanished millions of years ago… until the footage surfaced.',
        },
        {
          label: 'Surprise hook',
          text: 'Stop scrolling. This is the only Short you need today.',
        },
        {
          label: 'Specificity hook',
          text: 'Three things happened in the first 12 seconds of this story. None of them should have been possible.',
        },
        {
          label: 'Consequence hook',
          text: 'If this is real, everything we learned about this subject is wrong.',
        },
      ],
      mistakes: [
        {
          title: 'Clickbait that does not deliver',
          body: 'A hook that promises something the video does not deliver will spike retention for 3 seconds and crater it for the rest. Keep the promise honest.',
        },
        {
          title: 'Generic intros',
          body: '"Hi guys, today we are going to…" is the slowest, lowest-retention opening you can use. Cut it.',
        },
        {
          title: 'Hooks longer than 2 sentences',
          body: 'A 30-word hook takes 4 seconds to deliver — by which point half the viewers have already scrolled. Aim for under 20 words.',
        },
        {
          title: 'No emotional stakes',
          body: 'A hook that only informs ("Today we will discuss X") does not give the viewer a reason to care. Add stakes, surprise, or curiosity.',
        },
        {
          title: 'Picking the cleverest hook instead of the most you-shaped one',
          body: 'The cleverest hook is not always the most deliverable. Pick the hook you can actually say naturally.',
        },
      ],
      closing: 'Use the Viral Hook Generator to roll 6 variants per click. Test 3-4 batches, read them aloud, and pick the one that sounds like you. That is your hook.',
    },
  },
  {
    id: 'how-to-create-thumbnail-prompts',
    slug: 'how-to-create-thumbnail-prompts',
    title: 'How to create thumbnail prompts that get clicks',
    short: 'Composition, lighting, and overlay text — the three jobs of a high-CTR thumbnail.',
    intro: 'Thumbnails decide whether someone even considers watching. A thumbnail prompt has three jobs: stop the scroll, communicate the topic, and promise an emotion. This guide breaks down the composition, lighting, and overlay text rules that high-CTR thumbnails follow.',
    level: 'Beginner',
    readMin: 6,
    href: '/guides/how-to-create-thumbnail-prompts.html',
    relatedTools: ['thumbnail-prompt', 'video-prompt'],
    relatedPacks: ['cinematic-trailer-prompts', 'horror-ai-video-prompts', 'mystery-story-prompts'],
    body: {
      whyItMatters: 'You can write the best prompt in the world and post the best Short ever made. If the thumbnail is bland, nobody clicks. The thumbnail is the gatekeeper.',
      steps: [
        {
          title: 'Pick a clear subject',
          body: 'The subject of a thumbnail should be obvious in 0.3 seconds. A face, an object, or a silhouette — never a busy scene with five focal points. If the thumbnail requires explanation, it has already failed.',
        },
        {
          title: 'Use high-contrast lighting',
          body: 'Rim light, backlight, and neon contrast all perform well. Low-contrast, ambient lighting does not. The thumbnail must pop off a busy feed.',
        },
        {
          title: 'Leave a clear text overlay zone',
          body: 'The cleanest thumbnails have one zone for overlay text — top, bottom, or one side. Avoid scattering text across the frame.',
        },
        {
          title: 'Use dramatic color grading',
          body: 'Teal+orange, magenta+cyan, and high-saturation duotones all perform well. Flat, neutral color grading does not. The color grade should reinforce the emotion of the topic.',
        },
        {
          title: 'Match the thumbnail to the opening frame of the video',
          body: 'If the thumbnail shows a red-lit cabin and the opening frame is a daylight forest, the viewer feels betrayed. Match the visual language.',
        },
      ],
      examples: [
        {
          label: 'Mystery thumbnail',
          text: 'Dark underwater scene, huge mysterious shark silhouette in the background, glowing sonar circle, shocked diver foreground, bold overlay text "65 MILLION YEARS", high contrast teal and magenta, cinematic blue lighting, 1280x720.',
        },
        {
          label: 'Action thumbnail',
          text: 'Cinematic close-up of a clenched fist with rain dripping off it, neon Tokyo backdrop, dramatic rim light, bold text zone left, hyper-detailed, 1280x720.',
        },
        {
          label: 'Documentary thumbnail',
          text: 'Wide cinematic shot of an Egyptian pyramid complex at sunrise, golden light spilling over the limestone, single human silhouette for scale, bold overlay text "BEFORE THE PHARAOHS", 1280x720.',
        },
        {
          label: 'Tutorial thumbnail',
          text: 'Bright clean studio shot of a leather-bound journal and a fountain pen, soft window light, hand reaching into frame, overlay text "THE 2-MINUTE RULE", warm color grade, 1280x720.',
        },
      ],
      mistakes: [
        {
          title: 'Too much text',
          body: 'A thumbnail with 8 words of overlay text reads as spam. Aim for 2-4 words max, in ALL CAPS for maximum readability.',
        },
        {
          title: 'Generic stock-photo composition',
          body: 'A subject centered in the frame with flat lighting reads as "I did not try". Asymmetric composition and dramatic lighting read as "high effort".',
        },
        {
          title: 'Mismatched colors',
          body: 'A warm-orange thumbnail followed by a cold-blue video feels wrong. Pick a color grade that runs through the whole experience.',
        },
        {
          title: 'Tiny face / face too small',
          body: 'Faces drive clicks. If you are using a face, it should fill 30-50% of the frame. A face the size of a thumbnail icon is invisible.',
        },
        {
          title: 'No overlay text zone',
          body: 'If the subject fills the entire frame, you have nowhere to put the headline. Always plan the overlay zone.',
        },
      ],
      closing: 'Use the Thumbnail Prompt Generator to roll composition, lighting, and overlay text in one shot. Pair the result with the AI Video Prompt Generator to keep the thumbnail and the opening frame visually consistent.',
    },
  },
  {
    id: 'best-ai-video-prompt-structure',
    slug: 'best-ai-video-prompt-structure',
    title: 'The 5-element formula for AI video prompts',
    short: 'Why prompts with all 5 elements outperform shorter prompts — and how to apply it.',
    intro: 'After running thousands of generations across Sora, Veo, Runway, Pika, and Kling, one pattern holds: prompts with all five elements below outperform shorter prompts by a wide margin on consistency, cinematic quality, and usable output. This guide breaks down the formula and shows how to apply it on every platform.',
    level: 'Intermediate',
    readMin: 8,
    href: '/guides/best-ai-video-prompt-structure.html',
    relatedTools: ['video-prompt', 'thumbnail-prompt'],
    relatedPacks: ['cinematic-trailer-prompts', 'space-documentary-prompts', 'ancient-creatures-prompts'],
    body: {
      whyItMatters: 'The 5-element formula is the smallest set of ingredients that consistently produces cinematic output. Skipping any one of the five drops quality measurably — and the model rarely tells you which element it was missing.',
      steps: [
        {
          title: 'Element 1 — Subject',
          body: 'What is the camera looking at? Be specific: "a lone astronaut on a red Martian plain" beats "an astronaut scene". One subject per prompt works best.',
        },
        {
          title: 'Element 2 — Camera move',
          body: 'Static shot, slow dolly, slow push-in, slow pull-back, drone pull-up, POV walk, handheld. Pick one. Mixing multiple camera moves tends to confuse the model.',
        },
        {
          title: 'Element 3 — Lighting',
          body: 'Golden hour, low-key chiaroscuro, neon, fluorescent, candlelight, fog-diffused daylight, sodium streetlight, moonlight. Lighting carries more of the cinematic feel than anything else.',
        },
        {
          title: 'Element 4 — Lens and rendering',
          body: 'Lens and rendering style tell the model what the image should feel like. Examples: anamorphic lens flares, 35mm film grain, photorealistic, hyper-detailed, anime aesthetic, 3D render with PBR materials, lo-fi grain, first-person POV realism.',
        },
        {
          title: 'Element 5 — Motion + technical',
          body: 'Slow-motion 60fps, vertical 9:16, atmospheric particles, hyper-detailed, dust in the air. These are the safety rails that keep the render usable in your Short.',
        },
      ],
      examples: [
        {
          label: 'Formula in pieces',
          text: 'Subject: lone astronaut on a red Martian plain.\nCamera: slow crane-up reveal.\nLighting: golden hour with rim light.\nLens: anamorphic flares.\nMotion + tech: 60fps, vertical 9:16, dust particles.',
        },
        {
          label: 'Combined prompt',
          text: 'Slow crane-up reveal of a lone astronaut on a red Martian plain at golden hour, anamorphic lens flares, 60fps, vertical 9:16, dust particles, hyper-realistic.',
        },
        {
          label: 'Sora-tuned variant',
          text: 'Sora-grade realism, slow crane-up reveal of a lone astronaut on a red Martian plain at golden hour, physically accurate materials, accurate reflections, anamorphic lens flares, 60fps, vertical 9:16.',
        },
        {
          label: 'Veo 2 variant',
          text: 'Veo 2 fidelity, slow crane-up reveal of a lone astronaut on a red Martian plain at golden hour, high-fidelity physics, accurate object permanence, anamorphic lens flares, 60fps, vertical 9:16.',
        },
      ],
      mistakes: [
        {
          title: 'Missing any of the 5 elements',
          body: 'A prompt without lighting usually renders flat. A prompt without camera direction usually drifts. Every element pulls its weight.',
        },
        {
          title: 'Repeating the same adjective twice',
          body: '"Cinematic cinematic lighting" wastes words. Pick one strong adjective and let it land.',
        },
        {
          title: 'Forgetting the aspect ratio',
          body: 'A horizontal cinematic shot will not cut into a vertical Short. Always specify vertical 9:16 (or your target).',
        },
        {
          title: 'Using too many subjects',
          body: 'One subject per prompt, fully described, beats three subjects half-described every time.',
        },
        {
          title: 'Treating all platforms identically',
          body: 'Sora leans photorealistic and demands physics. Veo favors motion fidelity. Runway is best at stylized motion. Kling favors human motion. Pika is best at expressive faces and smaller compositions. The formula stays the same; the platform-specific direction changes.',
        },
      ],
      closing: 'Use the AI Video Prompt Generator — every prompt it generates follows the 5-element formula, with platform-specific direction added automatically. Generate again for a fresh variation on the same topic.',
    },
  },
]

// Helper: look up a guide by id or slug.
export function findGuide(idOrSlug) {
  return guides.find((g) => g.id === idOrSlug || g.slug === idOrSlug) || null
}

// Helper: enumerate tools by id — used to render "Related tools" sections.
export const toolMeta = {
  'video-prompt':    { title: 'AI Video Prompt Generator',   href: '/tools/video-prompt/',   desc: 'Turn any idea into a cinematic text-to-video prompt for Sora, Veo, Runway, and more.' },
  'shorts-script':   { title: 'YouTube Shorts Script Generator', href: '/tools/shorts-script/', desc: 'Storyboarded 30-60 second scripts with hook, beats, and CTA.' },
  'viral-hook':      { title: 'Viral Hook Generator',       href: '/tools/viral-hook/',      desc: 'Scroll-stopping opening lines, six variants per click.' },
  'thumbnail-prompt':{ title: 'Thumbnail Prompt Generator', href: '/tools/thumbnail-prompt/', desc: 'Click-magnet thumbnail prompts with overlay text ideas.' },
}

// Helper: look up pack by id (used for cross-linking from guide pages).
export function findPackById(id) {
  // Lazy-load to avoid circular import issues — we just look up by id.
  const map = {
    'horror-ai-video-prompts':   { title: 'Horror AI Video Prompts',   href: '/packs/horror-ai-video-prompts.html' },
    'history-shorts-prompts':    { title: 'History Shorts Prompts',    href: '/packs/history-shorts-prompts.html' },
    'mystery-story-prompts':     { title: 'Mystery Story Prompts',     href: '/packs/mystery-story-prompts.html' },
    'space-documentary-prompts': { title: 'Space Documentary Prompts', href: '/packs/space-documentary-prompts.html' },
    'ancient-creatures-prompts': { title: 'Ancient Creatures Prompts', href: '/packs/ancient-creatures-prompts.html' },
    'cinematic-trailer-prompts': { title: 'Cinematic Trailer Prompts', href: '/packs/cinematic-trailer-prompts.html' },
  }
  return map[id] || null
}