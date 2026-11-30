import type { DocsContainerProps } from '@storybook/addon-docs/blocks'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import type { Preview, ReactRenderer } from '@storybook/react-vite'
import React, { lazy, type PropsWithChildren, Suspense } from 'react'

import {
  applyStorybookThemeToDocument,
  getStorybookTheme,
  subscribeToStorybookTheme
} from './storybook-theme.js'

const StorybookDocsContainer = lazy(() => import('./StorybookDocsContainer.js'))
const syncTheme = () => applyStorybookThemeToDocument(getStorybookTheme())

syncTheme()
subscribeToStorybookTheme(syncTheme)

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'dark',
      attributeName: 'data-preview-theme'
    })
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      container: (props: PropsWithChildren<DocsContainerProps>) => (
        <Suspense>
          <StorybookDocsContainer {...props} />
        </Suspense>
      )
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
}

export default preview
