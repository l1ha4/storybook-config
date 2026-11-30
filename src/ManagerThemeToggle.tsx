import { MoonIcon, SunIcon } from '@storybook/icons'
import React, { useSyncExternalStore } from 'react'
import { Button } from 'storybook/internal/components'
import { styled } from 'storybook/theming'

import { getStorybookTheme, setStorybookTheme, subscribeToStorybookTheme } from './storybook-theme.js'

const iconSlot = 24

const ThemeSwitch = styled(Button)(({ theme }) => ({
  position: 'relative',
  display: 'inline-grid',
  gridTemplateColumns: `repeat(2, ${iconSlot}px)`,
  placeItems: 'center',
  gap: 0,
  padding: 2,
  border: `1px solid ${theme.appBorderColor}`,
  borderRadius: 999,

  '&::before': {
    position: 'absolute',
    insetBlock: 2,
    insetInlineStart: 2,
    inlineSize: iconSlot,
    borderRadius: 999,
    backgroundColor: theme.color.secondary,
    opacity: 0.24,
    pointerEvents: 'none',
    content: '""',

    '@media (prefers-reduced-motion: no-preference)': {
      transition: 'transform 160ms ease-out'
    }
  },

  '&[aria-checked="true"]::before': {
    transform: `translateX(${iconSlot}px)`
  },

  '& > svg': {
    position: 'relative',
    opacity: 0.65
  },

  '&[aria-checked="false"] > svg:first-of-type, &[aria-checked="true"] > svg:last-of-type': {
    opacity: 1
  }
}))

export function ManagerThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToStorybookTheme, getStorybookTheme) === 'dark'

  return (
    <ThemeSwitch
      role='switch'
      aria-checked={isDark}
      ariaLabel='Storybook dark theme'
      tooltip={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      variant='ghost'
      onClick={() => setStorybookTheme(isDark ? 'light' : 'dark')}
    >
      <SunIcon aria-hidden='true' />
      <MoonIcon aria-hidden='true' />
    </ThemeSwitch>
  )
}
