import { createElement } from 'react'
import { addons, types } from 'storybook/manager-api'

import { ManagerThemeToggle } from './ManagerThemeToggle.js'
import {
  applyStorybookThemeToDocument,
  getStorybookTheme,
  storybookThemes,
  subscribeToStorybookTheme
} from './storybook-theme.js'

const initialTheme = getStorybookTheme()
applyStorybookThemeToDocument(initialTheme)
addons.setConfig({ theme: storybookThemes[initialTheme] })

const addonId = '@l1ha4/storybook-config/theme'

addons.register(addonId, api => {
  const syncTheme = () => {
    const theme = getStorybookTheme()
    applyStorybookThemeToDocument(theme)
    api.setOptions({ theme: storybookThemes[theme] })
  }

  subscribeToStorybookTheme(syncTheme)
  addons.add(`${addonId}/toolbar`, {
    type: types.TOOLEXTRA,
    title: 'Storybook theme',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: () => (api.isSettingsScreenActive() ? null : createElement(ManagerThemeToggle))
  })
})
