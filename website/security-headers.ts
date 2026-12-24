import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function cspHash(source: string) {
  return `'sha256-${createHash('sha256').update(source).digest('base64')}'`
}

// React Router writes inline bootstrap code containing build-specific asset names.
// Both languages and the fallback share the policy.
export function writeSecurityHeaders(clientDir: string) {
  const scripts = new Set<string>()
  for (const file of ['index.html', 'en/index.html', '__spa-fallback.html']) {
    const html = readFileSync(join(clientDir, file), 'utf8').replace(/\r\n?/g, '\n')
    for (const [, source] of html.matchAll(/<script\b[^>]*>(.*?)<\/script>/gis)) {
      if (source) scripts.add(cspHash(source))
    }
  }

  // The standalone SVG favicon uses an inline stylesheet to adapt to dark mode.
  const favicon = readFileSync(join(clientDir, 'favicon.svg'), 'utf8').replace(/\r\n?/g, '\n')
  const faviconStyle = favicon.match(/<style\b[^>]*>(.*?)<\/style>/is)?.[1]

  const policy = [
    "default-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
    "object-src 'none'",
    `script-src 'self' ${[...scripts].join(' ')}`,
    "script-src-attr 'none'",
    faviconStyle ? `style-src 'self' ${cspHash(faviconStyle)}` : "style-src 'self'",
    // The carousel and accordion set layout variables on individual elements.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
  ].join('; ')

  const rules = [
    '/*',
    `  Content-Security-Policy: ${policy}`,
    '  Referrer-Policy: no-referrer',
    '  X-Content-Type-Options: nosniff',
    '  X-Frame-Options: DENY',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
    '  Strict-Transport-Security: max-age=31536000',
  ]
  writeFileSync(join(clientDir, '_headers'), rules.join('\n') + '\n')
}

// Vite preview does not apply Netlify's global _headers rule on its own.
export function previewHeaders() {
  const file = new URL('./build/client/_headers', import.meta.url)
  // React Router also starts an internal preview before prerendering the HTML.
  if (!existsSync(file)) return
  const lines = readFileSync(file, 'utf8').matchAll(/^ {2}([\w-]+): (.+)$/gm)
  return Object.fromEntries([...lines].map(([, name, value]) => [name, value]))
}
