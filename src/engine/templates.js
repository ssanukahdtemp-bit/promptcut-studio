// Template strings used by the generator engine. Templates use {placeholder}
// tokens that the engine fills with values from banks or user input.

export const hookTemplates = [
  'They told us {topic} was impossible… until the footage surfaced.',
  'What if I told you {topic} was real — and we have had the proof for years?',
  'Three things happened in the first {seconds} seconds of this story. None of them should have been possible.',
  'Everyone laughed when the first person said {topic}. They are not laughing now.',
  'There is one detail in this video about {topic} that changes everything.',
  'Stop scrolling. {topic} is the story nobody is covering, and it should be on your radar.',
  'The {topic} story has more twists than a thriller. Here is the part most people miss.',
  'For years we were told {topic} was settled. Then this showed up.',
  'I have watched this {topic} footage {count} times. It still does not make sense.',
  'If {topic} is real, everything we learned about this subject is wrong.',
  'The first {seconds} seconds will give you the question. The rest will give you the answer.',
  'A {time} ago, this should not have existed. Today, {topic} — and nobody is talking about it.',
  'You will not believe what the team pulled out of the data when they finally looked at {topic}.',
  'What I am about to show you about {topic} was never supposed to go public.',
  '{topic}. The clue was in front of us the entire time.',
  'The worst part of the {topic} story is the part nobody mentions.',
  'Two researchers, one signal, and a question about {topic} that will not go away.',
  'There is a reason the cover-up of {topic} works. It is the same reason you almost scrolled past this.',
  'Three minutes is all I need to make you rethink {topic}.',
  'A simple search about {topic} led to something none of us expected.',
]

export const hookFillers = {
  seconds: ['3', '5', '7', '12', '15'],
  count:   ['three', 'four', 'five', 'seven', 'ten', 'a dozen'],
  time:    ['week', 'month', 'year', 'decade', 'century'],
}

export const titleTemplates = [
  '{topic}: The Untold Story',
  'The {topic} Mystery, Explained',
  'Why {topic} Changes Everything',
  '{number} Things You Missed About {topic}',
  'I Spent {time} Researching {topic}. Here Is What I Found.',
  'What They Do Not Want You to Know About {topic}',
  '{topic} — A Cinematic Breakdown',
  'The {adjective} Truth About {topic}',
  'Stop Believing These {topic} Myths',
  'Inside the World of {topic}',
  'The Dark Side of {topic}',
  '{topic} Footage Was Never Meant to Go Public',
  'The {topic} Story Nobody Told You',
  'Why Nobody Is Talking About {topic}',
  '{topic}: The Evidence, Ranked',
  'A {time} in the Making: {topic}',
]

export const titleFillers = {
  number:    ['3', '5', '7', '9'],
  time:      ['week', 'month', 'year', 'decade'],
  adjective: ['ugly', 'quiet', 'brutal', 'simple', 'overlooked', 'uncomfortable'],
}

export const descriptionTemplates = [
  '{topic} raises a question most people never think to ask. In this Short we walk through the evidence and the implication in under a minute.',
  'A cinematic look at {topic} — the clues behind it, the parts the headlines skip, and the story that is still unfolding.',
  'What if {topic} is closer to the truth than we have been told? This Short follows the strongest evidence we could find.',
  '{topic}, explained in 60 seconds. No filler, no fluff — just the parts that matter and the parts most people miss.',
  'This Short explores {topic}, why it is back in the conversation, and what the next chapter might look like.',
  'A quiet deep dive into {topic}: the evidence, the counter-evidence, and the one detail that ties it all together.',
  'If {topic} is on your radar, this Short is the cleanest way to catch up. Follow for more weekly deep dives.',
]

export const videoPromptStructures = [
  '{rendering} of {topic}, {toneLighting}, {motion}, {platform}, {extra}, {aspect}, hyper-detailed.',
  'Cinematic {style} shot of {topic}, {lens}, {toneLighting}, atmospheric particles, {motion}, {aspect}.',
  'Wide {style} establishing shot of {topic}, dramatic {mood} atmosphere, {toneLighting}, film grain, 4K, {aspect}.',
  'Studio-grade cinematic close-up of {topic}, shallow depth of field, {mood} mood, slow dolly move, {rendering}.',
  'POV {style} tracking shot through {topic}, {toneLighting}, environmental storytelling, ambient sound design, {aspect}.',
  '{rendering}, vertical composition of {topic}, {motion}, {toneLighting}, {palette}, {extra}, 60fps, {aspect}.',
  'Macro-style detail of {topic}, {rendering}, {toneLighting}, hyperreal textures, {palette}.',
  '{rendering}, fog and particles, slow-motion reveal of {topic}, {toneLighting}, {aspect}.',
  'Two-shot composition: foreground {topic} and background context, {toneLighting}, cinematic depth, {aspect}.',
  'Aerial descent toward {topic}, {toneLighting}, {motion}, {palette}, {extra}, {aspect}.',
]

export const thumbnailTemplates = [
  'Dark {topic} background, mysterious silhouette center-right, bold text area on the left, cinematic {palette}, YouTube thumbnail composition.',
  'High-contrast scene of {topic}, shocked person foreground, dramatic rim light, glowing text overlay area, cinematic 16:9 thumbnail.',
  'Split composition: dark mystery side plus bright reveal side, both featuring {topic}, bold overlay text zone, high-CTR thumbnail.',
  'Close-up of {topic} with shocked reaction overlay, dramatic {mood} lighting, teal and red color grade, bold readable text area.',
  '{topic} emerging from darkness, bright key light from above, single subject silhouette, clear text zone at the top, cinematic thumbnail.',
  'Before-and-after reveal of {topic}, dark on the left glowing on the right, intense {mood} lighting, bold overlay text area.',
  '{topic} shot from below, ominous lighting, single subject silhouette, clean text zone on top, cinematic 9:16 thumbnail.',
  'Documentary-style composition of {topic}, real human reaction foreground, mystery in the background, bold headline text area.',
  '{topic} with glowing accent lighting, multiple focal layers, bold readable text zone, high-CTR thumbnail composition.',
  'Cinematic reveal of {topic}, shocked reaction overlay, dramatic shadows, gold and cyan color grading, bold text on dark area.',
  'Wide establishing shot of {topic} with a single human silhouette for scale, dramatic sky, bold text in negative space.',
  '{topic} presented as a forensic close-up — fingerprints, instruments, fine detail — bold red overlay text, news-style thumbnail.',
]

export const thumbnailTextIdeas = [
  'THE TRUTH',
  'NO ONE EXPECTED',
  'UNBELIEVABLE',
  'BREAKING',
  'WE WERE WRONG',
  'CAUGHT ON CAMERA',
  'THE FOOTAGE',
  'PROOF',
  'THE SECRET',
  'OVERLOOKED',
]