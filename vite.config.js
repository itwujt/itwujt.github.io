import { copyFileSync, readFileSync } from 'node:fs'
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
        before(markdown) {
          return markdown
            .split(/(```[\s\S]*?```)/g)
            .map((part, index) => index % 2 === 1
              ? part
              : part.replace(/<br\s*\/?>/gi, '%%BR%%'))
            .join('')
        },
        after(html) {
          return html.replaceAll('%%BR%%', '<br>')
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
