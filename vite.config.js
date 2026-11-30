import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Adds <link rel="preload"> for the two main fonts in the production build.
// (File names are hashed, so they can only be known at build time.)
function preloadFonts() {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html
        const wanted = [/bebas-neue-latin-400-normal.*\.woff2$/, /inter-latin-wght-normal.*\.woff2$/]
        const tags = Object.keys(ctx.bundle)
          .filter((f) => wanted.some((re) => re.test(f)))
          .map((f) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: './' + f }, injectTo: 'head' }))
        return { html, tags }
      },
    },
  }
}

// base './' keeps asset paths relative, so the built site works from any
// folder or static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, ...).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), preloadFonts()],
})
