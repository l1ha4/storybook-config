import { themes } from 'storybook/theming'

type StorybookTheme = 'light' | 'dark'

const storageKey = '@l1ha4/storybook-config/theme'
const changeEvent = `${storageKey}:change`

export const storybookThemes = {
  light: { ...themes.light, appPreviewBg: themes.light.appContentBg },
  dark: { ...themes.dark, appPreviewBg: themes.dark.appContentBg }
}

export function getStorybookTheme(): StorybookTheme {
  return localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark'
}

export function setStorybookTheme(theme: StorybookTheme) {
  localStorage.setItem(storageKey, theme)
  window.dispatchEvent(new Event(changeEvent))
}

export function subscribeToStorybookTheme(listener: () => void) {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === storageKey || key === null) listener()
  }

  window.addEventListener('storage', onStorage)
  window.addEventListener(changeEvent, listener)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(changeEvent, listener)
  }
}

export function applyStorybookThemeToDocument(mode: StorybookTheme) {
  const theme = storybookThemes[mode]
  const { style } = document.documentElement
  style.colorScheme = mode
  style.setProperty('--storybook-content-background', theme.appContentBg)
  style.setProperty('--storybook-panel-background', theme.appBg)
  style.setProperty('--storybook-border', theme.appBorderColor)
  style.setProperty('--storybook-text', theme.textColor)
}
