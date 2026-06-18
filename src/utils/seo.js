// SEO utility: applySEO() writes Open Graph + Twitter card meta into the
// document head at runtime, complementing the static <title> and <meta
// name="description"> already in each HTML file.
//
// We also expose the canonical origin so individual pages can reference it
// without duplicating the URL.

export const SITE_ORIGIN = 'https://promptcut-studio.pages.dev'

/**
 * Apply SEO meta to the document head.
 * @param {{
 *   title: string,
 *   description: string,
 *   path: string,         // e.g. '/tools/video-prompt/'
 *   type?: 'website' | 'article',
 *   image?: string,       // absolute or path-relative URL
 * }} opts
 */
export function applySEO({ title, description, path, type = 'website', image }) {
  if (!title || !description || !path) return
  const url = SITE_ORIGIN + (path.startsWith('/') ? path : '/' + path)

  setMeta('og:title', title, 'property')
  setMeta('og:description', description, 'property')
  setMeta('og:type', type, 'property')
  setMeta('og:url', url, 'property')
  setMeta('og:site_name', 'PromptCut Studio', 'property')
  setMeta('og:image', image || (SITE_ORIGIN + '/og-image.png'), 'property')

  setMeta('twitter:card', 'summary_large_image', 'name')
  setMeta('twitter:title', title, 'name')
  setMeta('twitter:description', description, 'name')
  setMeta('twitter:image', image || (SITE_ORIGIN + '/og-image.png'), 'name')

  // Update canonical link if present.
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}

function setMeta(name, content, attr = 'name') {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}