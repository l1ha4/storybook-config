import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks'
import React, { type PropsWithChildren, useSyncExternalStore } from 'react'

import { getStorybookTheme, storybookThemes, subscribeToStorybookTheme } from './storybook-theme.js'

export default function StorybookDocsContainer(props: PropsWithChildren<DocsContainerProps>) {
  const theme = useSyncExternalStore(subscribeToStorybookTheme, getStorybookTheme)

  return <DocsContainer {...props} theme={storybookThemes[theme]} />
}
