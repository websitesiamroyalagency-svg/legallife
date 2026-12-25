import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

test.describe('prerendered homepages', () => {
  test.use({ javaScriptEnabled: false })

  test('both languages expose the existing service, guide and office pages before hydration', async ({ page }) => {
    for (const [path, lang, heading, other] of [
      ['/', 'ru', 'От сложных вопросов к реальным решениям', '/en/'],
      ['/en/', 'en', 'From complex questions to real solutions', '/'],
    ]) {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('h1')).toHaveText(heading)
      await expect(page.locator(`header a[href="${other}"]`)).toBeVisible()
      const links = await page.locator('a[href^="https://legallife.info/"]').evaluateAll(
        elements => elements.map(link => new URL((link as HTMLAnchorElement).href).pathname),
      )
      expect(new Set(links)).toEqual(new Set([
        'about/', 'services/', 'articles/', 'cases/', 'faq/', 'cookies.html', 'privacy.html',
        'services/company-due-diligence/', 'services/corporate-disputes/', 'services/property-due-diligence/',
        'services/nominee-shareholders/', 'services/business-consulting/', 'services/licences-permits/',
        'services/government-liaison/', 'articles/company-checklist/', 'articles/nominee-risk/', 'articles/property-checklist/',
      ].map(resource => path + resource).concat('/articles/company-checklist/')))
      await expect(page.locator('a[href="https://legallife.info/articles/company-checklist/#report"]')).toHaveAttribute('hreflang', 'ru')
    }
  })
})

test('old partner links keep their query and section on the English route', async ({ page }) => {
  await page.goto('/?lang=en&source=partner#practice-property')
  await expect(page).toHaveURL(/\/en\/\?source=partner#practice-property$/)
  await expect(page.locator('#practice-property')).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: /Service details/ }))
    .toHaveAttribute('href', 'https://legallife.info/en/services/property-due-diligence/')
})

test('both languages distinguish the free initial consultation from further work', async ({ page }) => {
  for (const [url, label, intro, agreement] of [
    ['/', /Первая консультация\s*Бесплатно/, 'Первая консультация бесплатна.', 'заранее согласуем с вами объём и стоимость работы'],
    ['/?lang=en', /Initial consultation\s*Free/, 'The initial consultation is free.', 'agree on the scope and fee before we start'],
  ] as const) {
    await page.goto(url)
    await page.getByRole('button', { name: label }).tap()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText(intro)
    await expect(dialog).toContainText(agreement)
    await page.keyboard.press('Escape')
    await expect(page.locator('#process')).toContainText(agreement)
    await expect(page.locator('#contact')).toContainText(intro)
  }
})

test('quick consultation stays available while reading and returns to the same place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [path, name, title] of [
    ['/', 'Быстрая связь', 'Первая консультация'],
    ['/en/', 'Quick contact', 'Initial consultation'],
  ]) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const bar = page.getByRole('navigation', { name })
    const consult = bar.getByRole('button', { name: new RegExp(title) })
    const dialog = page.getByRole('dialog', { name: title })
    await expect(consult).toBeInViewport({ ratio: 1 })
    for (const target of ['#practice', 'footer small', '#process']) {
      await page.locator(target).evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
      await expect(consult).toBeInViewport({ ratio: 1 })
      const position = await page.evaluate(() => window.scrollY)
      await consult.tap()
      await expect(dialog.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/66929030913')
      await expect(dialog.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+66929030913')
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(consult).toBeFocused()
      expect(await page.evaluate(() => window.scrollY)).toBe(position)
    }
  }
})

test('a situation opens its practice area and sets the first message topic', async ({ page }) => {
  await page.goto('/')
  const situation = page.getByRole('link', { name: 'Корпоративные споры', exact: true })
  await situation.focus()
  await page.keyboard.press('ArrowRight')
  const property = page.getByRole('link', { name: 'Недвижимость', exact: true })
  await expect(property).toBeFocused()
  await expect(page.locator('#practice-property')).toHaveAttribute('aria-expanded', 'true')
  await property.press('Enter')

  const area = page.getByRole('button', { name: 'Недвижимость' })
  await expect(area).toBeFocused()
  await expect(area).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText(/Проверим документы на объект/)).toBeVisible()

  const process = page.getByRole('region', { name: 'Как мы работаем' })
  const example = process.getByRole('button', { name: 'Пример первого сообщения' })
  await example.tap()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Покупаю квартиру')
  await dialog.getByRole('combobox').selectOption({ label: 'Покупка бизнеса' })
  await expect(dialog).toContainText('Планирую купить бизнес')
  await page.keyboard.press('Escape')
  await expect(example).toBeFocused()
})

test('a quick tap after a swipe opens the newly selected practice', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('footer small')).toContainText(/© \d{4}/)
  await page.evaluate(() => document.fonts.ready)
  await page.locator('#situations').evaluate(deck => deck.scrollIntoView({ behavior: 'instant' }))
  const link = page.locator('#situations a[href="#practice-disputes"]')
  const { x, y } = await link.evaluate(element => {
    const box = element.getBoundingClientRect()
    return { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) }
  })
  // Locator.tap waits for motion to stop, which would conceal the race.
  const client = await page.context().newCDPSession(page)
  for (const delta of [110, 80, 50, 20, -10, -40, -70, -100, -130]) {
    await client.send('Input.dispatchTouchEvent', {
      type: delta === 110 ? 'touchStart' : 'touchMove',
      touchPoints: [{ x: x + delta, y: y - 80 }],
    })
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  const selected = await page.locator('#situations [aria-hidden="false"] a').getAttribute('href')
  await page.touchscreen.tap(x, y)
  expect(selected).toBe('#practice-property')
  await expect(page.locator('#practice-property')).toBeFocused()
  await expect(page.locator('#practice-property')).toHaveAttribute('aria-expanded', 'true')
})

test('copying a sample is explicit and switching topics clears the result', async ({ page }) => {
  const writes: string[] = []
  await page.exposeFunction('copySample', (text: string) => {
    if (writes.length) throw new Error('Clipboard permission denied')
    writes.push(text)
  })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: Reflect.get(window, 'copySample') } })
  })
  await page.goto('/en/#practice-disputes')
  await page.getByRole('button', { name: 'Sample first message' }).click()
  const dialog = page.getByRole('dialog')
  const button = dialog.getByRole('button', { name: 'Copy message' })
  expect(writes).toEqual([])
  await button.click()
  await expect(dialog.getByRole('status')).toHaveText('Message copied')
  expect(writes).toEqual([await dialog.locator('p[aria-live]').innerText()])
  await dialog.getByRole('combobox').selectOption({ label: 'Buying a business' })
  await expect(dialog.getByRole('status')).toBeEmpty()
  await button.click()
  await expect(dialog.getByRole('status')).toContainText('copy it manually')
  await expect(dialog).toContainText('buying a business')
})

test('Back closes the sample and restores the previous practice and topic', async ({ page }) => {
  await page.goto('/#practice-property')
  const property = page.locator('#practice-property')
  await expect(property).toBeFocused()
  await page.goto('/#practice-companies')
  await expect(page.locator('#practice-companies')).toBeFocused()
  const example = page.getByRole('button', { name: 'Пример первого сообщения' })
  await example.tap()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Планирую купить бизнес')
  await page.goBack()
  await expect(dialog).toBeHidden()
  await expect(property).toBeFocused()
  await expect(property).toBeInViewport()
  await example.tap()
  await expect(dialog).toContainText('Покупаю квартиру')
})

test('Back to the unfragmented page closes the sample without refocusing its trigger', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('main a[href="#process"]').tap()
  const example = page.getByRole('button', { name: 'Пример первого сообщения' })
  await example.tap()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.goBack()
  await expect(dialog).toBeHidden()
  await expect(example).not.toBeFocused()
  await expect(page.locator('main a[href="#process"]')).toBeInViewport()
})

test('manual practice selection updates the card and sample without navigating', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#practice-companies')
  await expect(page.locator('#practice-companies')).toHaveAttribute('aria-expanded', 'true')
  const property = page.getByRole('button', { name: 'Недвижимость' })
  await property.press('Enter')
  await expect(property).toHaveAttribute('aria-expanded', 'true')
  await expect(property).toBeFocused()
  await expect(page).toHaveURL(/#practice-companies$/)
  await expect(page.getByRole('link', { name: 'Недвижимость', exact: true })).toBeVisible()
  await property.press('Enter')
  await page.getByRole('button', { name: 'Лицензии и разрешения' }).tap()
  await page.getByRole('button', { name: 'Пример первого сообщения' }).tap()
  await expect(page.getByRole('dialog')).toContainText('какие лицензии и разрешения')
})

test('every practice has a relevant message and the company section keeps the privacy guidance', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#practice-ownership')
  await expect(page.locator('#about')).toContainText('на русском или английском')
  await expect(page.locator('#about')).toContainText('Можно без имён и документов')
  await expect(page.locator('a[href="#feedback"], [data-placeholder=true]')).toHaveCount(0)
  const example = page.getByRole('button', { name: 'Пример первого сообщения' })
  for (const [area, text] of [
    ['ownership', 'структуру владения'], ['business', 'открыть бизнес'],
    ['permits', 'лицензии и разрешения'], ['authorities', 'тайское ведомство'],
    ['companies', 'купить бизнес'], ['disputes', 'оцениваем его долю'], ['property', 'Покупаю квартиру'],
  ]) {
    await page.goto('/#practice-' + area)
    await expect(page.locator('#practice-' + area)).toHaveAttribute('aria-expanded', 'true')
    await example.tap()
    await expect(page.getByRole('dialog')).toContainText(text)
    await page.keyboard.press('Escape')
  }
})

test('a shared English URL restores the language, practice and example after reload', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?source=partner#practice-permits')
  await page.getByRole('link', { name: /English/ }).tap()
  await expect(page).toHaveURL(/\/en\/\?source=partner#practice-permits$/)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('button', { name: 'Licences and permits' })).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('button', { name: 'Sample first message' }).tap()
  await expect(page.getByRole('dialog')).toContainText('which licences and permits')
  await page.keyboard.press('Escape')
  await page.getByRole('link', { name: /Русский/ }).tap()
  await expect(page).toHaveURL(new URL('/?source=partner#practice-permits', page.url()).href)
})

test('modified arrows remain available to browser shortcuts', async ({ page }) => {
  await page.goto('/#practice-companies')
  const card = page.getByRole('link', { name: 'Проверка компаний', exact: true })
  await card.focus()
  const allowed = await card.evaluate(link => link.dispatchEvent(new KeyboardEvent('keydown', {
    key: 'ArrowLeft', altKey: true, bubbles: true, cancelable: true,
  })))
  expect(allowed).toBe(true)
  await expect(card).toBeFocused()
})

test('practice fragments restore the disclosure, card and message across navigation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const property = page.getByRole('button', { name: 'Недвижимость' })
  const companies = page.getByRole('button', { name: 'Проверка компаний' })
  const propertyCard = page.getByRole('link', { name: 'Недвижимость', exact: true })
  await page.goto('/#practice-property')
  await expect(property).toHaveAttribute('aria-expanded', 'true')
  await expect(property).toBeFocused()
  await expect(property).toBeInViewport()
  await expect(propertyCard).toBeVisible()
  await page.reload()
  await expect(property).toHaveAttribute('aria-expanded', 'true')
  await expect(property).toBeInViewport()
  await page.getByRole('button', { name: 'Пример первого сообщения' }).tap()
  await expect(page.getByRole('dialog')).toContainText('Покупаю квартиру')
  await page.keyboard.press('Escape')

  await page.goto('/#practice-companies')
  await expect(companies).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: 'Проверка компаний', exact: true })).toBeVisible()
  await page.goBack()
  await expect(property).toHaveAttribute('aria-expanded', 'true')
  await expect(property).toBeFocused()
  await expect(propertyCard).toBeVisible()
  await property.tap()
  await expect(property).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('button', { name: 'Предыдущая ситуация' }).tap()
  await expect(page.getByRole('link', { name: 'Корпоративные споры', exact: true })).toBeVisible()
  await page.goForward()
  await expect(companies).toHaveAttribute('aria-expanded', 'true')
  await page.goto('/#practice-licenses-unknown')
  await expect(companies).toHaveAttribute('aria-expanded', 'true')
  await page.goto('/#practice-permits')
  await expect(page.getByRole('button', { name: 'Лицензии и разрешения' })).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('link', { name: 'Проверка компаний', exact: true })).toBeVisible()
})

test('smooth fragment navigation keeps the next heading visible after the previous panel closes', async ({ page }) => {
  await page.goto('/#practice-companies')
  const companies = page.locator('#practice-companies')
  await expect(companies).toHaveAttribute('aria-expanded', 'true')
  await expect(companies).toBeInViewport({ ratio: 1 })
  await page.goto('/#practice-property')
  const property = page.locator('#practice-property')
  await expect(property).toBeFocused()
  await expect(property).toHaveAttribute('aria-expanded', 'true')
  await expect(companies).not.toBeInViewport()
  await expect(property).toBeInViewport({ ratio: 1 })
})

test('Back and Forward return to the contact section and header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const contact = page.locator('#contact')
  const header = page.locator('header')
  await page.locator('main a[href="#contact"]').tap()
  await expect(contact).toBeInViewport()
  await page.locator('footer a[href="#top"]').tap()
  await expect(header).toBeInViewport()
  await page.getByRole('button', { name: 'Первая консультация' }).tap()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.goBack()
  await expect(dialog).toBeHidden()
  await expect(contact).toBeInViewport()
  await expect(contact).toBeFocused()
  await page.goForward()
  await expect(header).toBeInViewport()
  await expect(header).toBeFocused()
})

test.describe('desktop situation deck', () => {
  test.use({ hasTouch: false, viewport: { width: 1280, height: 800 } })

  test('continuous vertical wheel input advances cards and releases page scrolling', async ({ page }) => {
    await page.goto('/#practice-companies')
    const first = page.getByRole('link', { name: 'Проверка компаний', exact: true })
    await expect(first).toBeVisible()
    const prevented = await first.evaluate(link => {
      // Keep the input cadence independent of the browser worker's scheduling.
      return [1000, 1100, 1200, 1300].map(timeStamp => {
        const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: 60 })
        Object.defineProperty(event, 'timeStamp', { value: timeStamp })
        link.dispatchEvent(event)
        return event.defaultPrevented
      })
    })
    expect(prevented).toEqual([true, true, true, false])
    await expect(page.getByRole('link', { name: 'Недвижимость', exact: true })).toBeVisible()
  })
})

test('a static build hydrates in a different calendar year', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  const nextYear = new Date().getUTCFullYear() + 1
  await page.clock.setFixedTime(new Date(Date.UTC(nextYear, 0, 2)))
  await page.goto('/')
  await expect(page.getByRole('contentinfo')).toContainText(`© ${nextYear} LEGAL LIFE CO., LTD.`)
  expect(errors).toEqual([])
})

test('the mobile menu links to the company description in both languages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  for (const [menu, title] of [['Меню', 'О компании'], ['Menu', 'About us']]) {
    if (menu === 'Menu') await page.getByRole('link', { name: /English/ }).tap()
    await page.getByRole('button', { name: menu, exact: true }).tap()
    await page.locator('header').getByRole('link', { name: title }).tap()
    const about = page.getByRole('region', { name: title })
    await expect(about).toBeFocused()
    await expect(about.getByRole('heading', { name: title })).toBeInViewport()
    await page.goBack()
  }
})

test('the mobile menu leads to the full contact section in English', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /English/ }).tap()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.getByRole('button', { name: 'Menu' }).tap()
  await page.locator('header').getByRole('link', { name: 'Discuss your situation' }).tap()

  const contact = page.getByRole('region', { name: 'Discuss your situation' })
  await expect(contact).toBeFocused()
  await expect(contact.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/)
  await expect(contact.getByRole('link', { name: 'Call' })).toHaveAttribute('href', /^tel:\+\d+$/)
  const footer = page.getByRole('contentinfo')
  await expect(footer).toContainText('Main office in Pattaya')
  await footer.getByRole('link', { name: /top/i }).tap()
  await expect(page.locator('header')).toBeFocused()
})

test('each service prepares its own editable WhatsApp draft without sending it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const requests: string[] = []
  page.on('request', req => { if (req.url().startsWith('https://wa.me/')) requests.push(req.url()) })
  for (const [path, label] of [['/', 'Подготовить сообщение'], ['/en/', 'Draft a message']]) {
    for (const [index, area] of ['companies', 'disputes', 'property', 'ownership', 'business', 'permits', 'authorities'].entries()) {
      await page.goto(path + '#practice-' + area)
      const panel = page.locator('#practice')
      await expect(page.locator('#practice-' + area)).toHaveAttribute('aria-expanded', 'true')
      await panel.getByRole('button', { name: label }).tap()
      const dialog = page.getByRole('dialog')
      await expect(dialog.getByRole('combobox')).toHaveValue(String(index))
      const chat = dialog.getByRole('link', { name: /WhatsApp/ })
      const text = await dialog.locator('p[aria-live]').innerText()
      await expect(chat).toHaveAttribute('href', 'https://wa.me/66929030913?text=' + encodeURIComponent(text))
      await dialog.getByRole('combobox').selectOption({ index: 7 })
      await expect(chat).not.toHaveAttribute('href', 'https://wa.me/66929030913?text=' + encodeURIComponent(text))
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
    }
    expect(requests).toEqual([])
  }
})

test('contact and consultation use the returning practice or a neutral draft', async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [from, topic] of [
    ['/services/property-due-diligence/', 'Покупка квартиры'],
    ['/en/services/company-due-diligence/', 'Покупка бизнеса'],
    ['/services/government-liaison/', 'Работа с госорганами'],
    ['https://example.org/services/company-due-diligence/', 'Общий вопрос'],
    ['', 'Общий вопрос'],
  ]) {
    await page.goto('/#contact', { referer: from ? new URL(from, baseURL).href : undefined })
    await expect(page.locator('#contact')).toBeFocused()
    await page.locator('#contact').getByRole('button', { name: 'Подготовить сообщение' }).tap()
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('option:checked')).toHaveText(topic)
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: /Первая консультация/ }).tap()
    await expect(dialog).toContainText('без имён и документов')
    await dialog.getByRole('button', { name: 'Подготовить сообщение' }).tap()
    await expect(dialog.locator('option:checked')).toHaveText(topic)
    await dialog.getByRole('button', { name: 'К способам связи' }).tap()
    await expect(dialog.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/66929030913')
    await page.keyboard.press('Escape')
    await page.goto('/en/')
  }
})

test('old homepage section links lead to services and contact in both languages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const path of ['/', '/en/']) {
    for (const [before, after] of [['services', 'practice'], ['inquiry', 'contact']]) {
      await page.goto(path + '?source=partner#' + before)
      await expect(page.locator('#' + after)).toBeFocused()
      await expect(page.locator('#' + after)).toBeInViewport()
      await expect(page).toHaveURL(new URL(path + '?source=partner#' + after, page.url()).href)
    }
  }
})
