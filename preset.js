import { readFileSync } from 'node:fs'

export const addons = ['@storybook/addon-docs', '@storybook/addon-themes']

export const features = (existing) => ({ ...existing, backgrounds: false })

export function managerHead(head = '') {
  return readFileSync(new URL('./styles/manager-head.html', import.meta.url), 'utf8') + head
}

export function previewHead(head = '') {
  return readFileSync(new URL('./styles/preview-head.html', import.meta.url), 'utf8') + head
}
