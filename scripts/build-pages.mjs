import { spawnSync } from 'node:child_process'
import { cpSync, copyFileSync, rmSync } from 'node:fs'

copyFileSync('index.dev.html', 'index.html')

const build = spawnSync('npx', ['vite', 'build'], { stdio: 'inherit' })
if (build.status !== 0) {
  process.exit(build.status ?? 1)
}

copyFileSync('dist/index.html', 'index.html')
copyFileSync('dist/404.html', '404.html')
rmSync('assets', { recursive: true, force: true })
cpSync('dist/assets', 'assets', { recursive: true })
