import type { Decorator, Preview } from '@storybook/react-vite'

import './storybook.css'

const withWebsiteTheme: Decorator = (Story, { parameters }) => (
  <div className={parameters.paper
    ? 'landing-paper min-h-screen bg-background text-foreground sm:p-8'
    : 'dark min-h-screen bg-background p-5 text-foreground sm:p-8'}>
    <Story />
  </div>
)

const preview: Preview = {
  decorators: [withWebsiteTheme],
  parameters: {
    a11y: { test: 'error' },
    backgrounds: {
      default: 'LegalLife',
      values: [{ name: 'LegalLife', value: '#0b100d' }],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default preview
