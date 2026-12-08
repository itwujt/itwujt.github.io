import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'
import markdownItShiki from '@shikijs/markdown-it'

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 1200,
  },
  plugins: [
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    Markdown({
      wrapperClasses: 'markdown-body',
      markdownOptions: {
        html: false,
        linkify: false,
        typographer: false,
      },
      transforms: {
        before(markdown, id) {
          const base = dirname(id.split('?')[0])
          return markdown
            .split(/(```[\s\S]*?```)/g)
            .map((part, index) => {
              if (index % 2 === 1) return part
              return part
                .replace(/<br\s*\/?>/gi, '%%BR%%')
                .replace(/<span style="color:\s*red">([\s\S]*?)<\/span>/gi, (_, inner) => {
                  const text = inner.replace(/\*\*/g, '')
                  return `MARKB64${Buffer.from(text, 'utf8').toString('base64url')}ENDMARK`
                })
                .replace(/!\[([^\]]*)\]\((?:<([^>]+)>|([^)\s]+))\)/g, (full, alt, angled, plain) => {
                  const target = (angled || plain || '').trim()
                  if (!target || /^[a-z]+:/i.test(target)) return full
                  return existsSync(resolve(base, target)) ? full : alt
                })
            })
            .join('')
        },
        after(html) {
          return html
            .replaceAll('%%BR%%', '<br>')
            .replace(/MARKB64([A-Za-z0-9_-]+)ENDMARK/g, (_, encoded) => {
              const text = Buffer.from(encoded, 'base64url').toString('utf8')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
              return `<strong class="mark">${text}</strong>`
            })
        },
      },
      async markdownSetup(md) {
        md.disable('autolink')
        md.use(await markdownItShiki({
          theme: 'github-light',
          langs: ['java', 'xml', 'sql', 'properties', 'ini', 'groovy', 'json', 'yaml', 'bash', 'shell', 'html', 'css', 'markdown', 'javascript'],
          langAlias: {
            gradle: 'groovy',
          },
          fallbackLanguage: 'text',
        }))
      },
    }),
    {
      name: 'dev-entry',
      apply: 'serve',
      transformIndexHtml: {
        order: 'pre',
        handler() {
          return readFileSync('index.dev.html', 'utf8')
        },
      },
    },
    {
      name: 'github-pages-404',
      apply: 'build',
      closeBundle() {
        copyFileSync('dist/index.html', 'dist/404.html')
      },
    },
  ],
})
