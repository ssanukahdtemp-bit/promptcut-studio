import { resolve } from 'path'
import { defineConfig } from 'vite'

// Multi-page configuration: every HTML file is its own entry.
// Cloudflare Pages serves them as static files at their respective paths.
export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        'tools/video-prompt':    resolve(__dirname, 'tools/video-prompt.html'),
        'tools/shorts-script':   resolve(__dirname, 'tools/shorts-script.html'),
        'tools/viral-hook':      resolve(__dirname, 'tools/viral-hook.html'),
        'tools/thumbnail-prompt':resolve(__dirname, 'tools/thumbnail-prompt.html'),
        'packs':                 resolve(__dirname, 'packs/index.html'),
        'packs/horror-ai-video-prompts':   resolve(__dirname, 'packs/horror-ai-video-prompts.html'),
        'packs/history-shorts-prompts':    resolve(__dirname, 'packs/history-shorts-prompts.html'),
        'packs/mystery-story-prompts':     resolve(__dirname, 'packs/mystery-story-prompts.html'),
        'packs/space-documentary-prompts': resolve(__dirname, 'packs/space-documentary-prompts.html'),
        'packs/ancient-creatures-prompts': resolve(__dirname, 'packs/ancient-creatures-prompts.html'),
        'packs/cinematic-trailer-prompts': resolve(__dirname, 'packs/cinematic-trailer-prompts.html'),
        'guides':                resolve(__dirname, 'guides/index.html'),
        'guides/how-to-write-ai-video-prompts':   resolve(__dirname, 'guides/how-to-write-ai-video-prompts.html'),
        'guides/how-to-make-youtube-shorts-with-ai': resolve(__dirname, 'guides/how-to-make-youtube-shorts-with-ai.html'),
        'guides/how-to-write-viral-hooks':          resolve(__dirname, 'guides/how-to-write-viral-hooks.html'),
        'guides/how-to-create-thumbnail-prompts':  resolve(__dirname, 'guides/how-to-create-thumbnail-prompts.html'),
        'guides/best-ai-video-prompt-structure':   resolve(__dirname, 'guides/best-ai-video-prompt-structure.html'),
        'about':                 resolve(__dirname, 'about/index.html'),
        'privacy':               resolve(__dirname, 'privacy/index.html'),
        'contact':               resolve(__dirname, 'contact/index.html'),
      },
    },
  },
})