import { expect, test, type Page } from '@playwright/test'

async function watchCspViolations(page: Page) {
  const violations: string[] = []
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', event => {
      console.error('CSP violation', event.effectiveDirective, event.blockedURI)
    })
  })
  page.on('console', message => {
    if (message.text().startsWith('CSP violation')) violations.push(message.text())
  })
  return violations
}

test('the protected static page stays interactive without contacting third parties', async ({ page, baseURL }) => {
  const violations = await watchCspViolations(page)
  const externalOrigins = new Set<string>()
  page.on('request', request => {
    const { origin } = new URL(request.url())
    if (origin !== baseURL) externalOrigins.add(origin)
  })

  const response = await page.goto('/#practice-property')
  const headers = response!.headers()
  const policy = headers['content-security-policy']
  expect(policy).toContain("frame-ancestors 'none'")
  expect(policy).toContain("form-action 'none'")
  expect(policy).toMatch(/script-src 'self'( 'sha256-[A-Za-z0-9+/]{43}=')+;/)
  expect(policy).toContain("script-src-attr 'none'")
  expect(policy).toContain("connect-src 'self'")
  expect(headers['referrer-policy']).toBe('no-referrer')
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-frame-options']).toBe('DENY')
  expect(headers['permissions-policy']).toBe('camera=(), microphone=(), geolocation=(), payment=()')
  expect(headers['strict-transport-security']).toBe('max-age=31536000')

  await page.getByRole('link', { name: /English/ }).click()
  await expect(page).toHaveURL(/\/en\/#practice-property$/)
  await page.reload()
  await page.getByRole('button', { name: 'Sample first message' }).click()
  await expect(page.getByRole('dialog')).toContainText('buying an apartment')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Privacy notice' }))
    .toHaveAttribute('href', 'https://legallife.info/en/privacy.html')
  expect(violations).toEqual([])
  expect([...externalOrigins]).toEqual([])
})

test('the static fallback hydrates under its served Content Security Policy', async ({ page }) => {
  const violations = await watchCspViolations(page)
  // Keep the root URL to exercise the fallback as a static host rewrite would.
  await page.route(url => url.pathname === '/', async route => {
    const fallbackUrl = new URL('/__spa-fallback.html', route.request().url())
    const fallback = await route.fetch({ url: fallbackUrl.href })
    expect(fallback.ok()).toBe(true)
    expect(fallback.headers()['content-security-policy']).toMatch(/script-src 'self'( 'sha256-[A-Za-z0-9+/]{43}=')+;/)
    await route.fulfill({ response: fallback })
  }, { times: 1 })

  await page.goto('/')
  await page.getByRole('link', { name: /English/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(violations).toEqual([])
})
