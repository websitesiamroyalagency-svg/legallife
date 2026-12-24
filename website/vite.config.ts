import { fileURLToPath } from 'node:url'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

import { previewHeaders } from './security-headers.ts'

export default defineConfig(({ isPreview }) => ({
  plugins: [
    {
      name: 'validate-public-website-url',
      apply: 'build',
      configResolved({ env }) {
        const websiteUrl: string | undefined = env.VITE_WEBSITE_URL
        if (!websiteUrl) return

        // Check the raw value before parsing, since Vite embeds it in the client bundle.
        const origin = /^https?:\/\/(?:\[[\da-f:.]+\]|[^:/?#@\\\s\p{Cc}]+)(?::\d+)?\/?/iu.exec(websiteUrl)?.[0]
        if (origin !== websiteUrl || !URL.canParse(websiteUrl)) {
          throw new Error('VITE_WEBSITE_URL must be empty or a public HTTP(S) origin with an optional trailing slash.')
        }
      },
    },
    reactRouter(),
    tailwindcss(),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // Framework route modules replace Vite's default HTML entry for dependency discovery.
  optimizeDeps: { entries: ['src/root.tsx', 'src/routes/**/*.tsx'] },
  server: { port: 4321 },
  preview: { headers: isPreview ? previewHeaders() : undefined },
}))
