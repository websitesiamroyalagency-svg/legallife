import { join } from 'node:path'
import type { Config } from '@react-router/dev/config'

import { writeSecurityHeaders } from './security-headers.ts'

export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ['/', '/en/'],
  buildEnd({ reactRouterConfig }) {
    writeSecurityHeaders(join(reactRouterConfig.buildDirectory, 'client'))
  },
} satisfies Config
