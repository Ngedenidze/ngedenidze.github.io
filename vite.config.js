import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const SHARED_PAGES = [
  {
    path: 'work/wox-architecture',
    title: 'Wox: Production POS & AI Architecture — Nika Gedenidze',
    description:
      'How the Wox till and AI assistant are built, with measured latency before and after.',
  },
]

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const sharedPages = () => ({
  name: 'shared-pages',
  apply: 'build',
  writeBundle({ dir }) {
    const html = readFileSync(join(dir, 'index.html'), 'utf8')
    for (const page of SHARED_PAGES) {
      const title = escapeHtml(page.title)
      const description = escapeHtml(page.description)
      const url = `https://ngedenidze.github.io/${page.path}/`
      const out = html
        .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
        .replace(/((?:name|property)="(?:og|twitter):title"\s+content=")[^"]*/g, (_, a) => a + title)
        .replace(/((?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g, (_, a) => a + description)
        .replace(/(property="og:url"\s+content=")[^"]*/, (_, a) => a + url)
      mkdirSync(join(dir, page.path), { recursive: true })
      writeFileSync(join(dir, page.path, 'index.html'), out)
    }
  },
})

// User/org GitHub Pages site is served at the domain root.
export default defineConfig({
  base: '/',
  plugins: [react(), sharedPages()],
  build: {
    outDir: 'dist',
  },
})
