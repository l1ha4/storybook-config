#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const preset = '@l1ha4/storybook-config/auto/preset'
const mainFile = '.storybook/main.ts'
const main = `import type { StorybookConfig } from '@storybook/react-vite'

export default {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['${preset}']
} satisfies StorybookConfig
`

const scripts = {
  storybook: 'storybook dev --port 6006',
  'build-storybook': 'storybook build'
}

function init() {
  const readManifest = () => readFileSync('package.json', 'utf8')
  let manifest = JSON.parse(readManifest())
  const entries = existsSync('.storybook') ? readdirSync('.storybook') : []
  const generated = entries.length === 1 && entries[0] === 'main.ts' &&
    readFileSync(mainFile, 'utf8').replaceAll('\r\n', '\n') === main
  const customDir = Object.values(manifest.scripts ?? {}).some(command =>
    /\bstorybook\s+(dev|build)\b.*\s(?:-c\b|--config-dir\b)/.test(command)
  )
  if ((entries.length && !generated) || customDir) {
    console.log(`In your existing Storybook main config, add '${preset}' to addons.
Replace @storybook/addon-docs, @storybook/addon-themes and @l1ha4/storybook-config/preset there.
Remove shared manager and preview imports, keeping local styles, decorators and parameters.`)
    return
  }

  const declared = {
    ...manifest.peerDependencies,
    ...manifest.optionalDependencies,
    ...manifest.devDependencies,
    ...manifest.dependencies
  }
  const missing = ['storybook', '@storybook/react-vite', '@storybook/addon-docs']
    .filter(name => !declared[name])
    .map(name => `${name}@10.6.8`)
  if (missing.length) {
    const args = ['add', '-D', ...missing]
    // On Windows pnpm is commonly a .cmd shim. All arguments here are package constants.
    const install = process.platform === 'win32'
      ? spawnSync('cmd.exe', ['/d', '/c', 'pnpm', ...args], { stdio: 'inherit' })
      : spawnSync('pnpm', args, { stdio: 'inherit' })
    if (install.error) throw install.error
    if (install.status !== 0) throw new Error('pnpm add failed. Fix the installation and run init again.')
  }

  const source = readManifest()
  manifest = JSON.parse(source)
  manifest.scripts ??= {}
  const missingScripts = Object.keys(scripts).filter(name => !(name in manifest.scripts))
  if (missingScripts.length) {
    for (const name of missingScripts) manifest.scripts[name] = scripts[name]
    const indent = source.match(/^([ \t]+)"/m)?.[1] ?? '  '
    const newline = source.includes('\r\n') ? '\r\n' : '\n'
    writeFileSync('package.json', JSON.stringify(manifest, null, indent).replaceAll('\n', newline) + newline)
  }
  if (!generated) {
    mkdirSync('.storybook', { recursive: true })
    writeFileSync(mainFile, main, { flag: 'wx' })
  }
  console.log('Storybook is ready. Run pnpm storybook or pnpm build-storybook.')
}

try {
  if (process.argv.length !== 3 || process.argv[2] !== 'init') throw new Error('Usage: storybook-config init')
  init()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
