import { readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const addons = ['@storybook/addon-docs', '@storybook/addon-themes'].map(name =>
  dirname(fileURLToPath(import.meta.resolve(`${name}/package.json`)))
)

export const features = (existing) => ({ ...existing, backgrounds: false })

export function managerHead(head = '') {
  return readFileSync(new URL('./styles/manager-head.html', import.meta.url), 'utf8') + head
}

export function previewHead(head = '') {
  return readFileSync(new URL('./styles/preview-head.html', import.meta.url), 'utf8') + head
}
