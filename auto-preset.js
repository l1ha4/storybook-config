import { fileURLToPath } from 'node:url'

export { addons, features, managerHead, previewHead } from './preset.js'

export const managerEntries = (entries = []) => [
  ...entries,
  fileURLToPath(import.meta.resolve('./dist/manager.js'))
]

export const previewAnnotations = (entries = []) => [
  ...entries,
  fileURLToPath(import.meta.resolve('./dist/preview.js'))
]
