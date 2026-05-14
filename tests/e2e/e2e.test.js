const puppeteer = require('puppeteer')

describe('E2E user scenarios for example.com', () => {
  let browser
  let page

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: true })
    page = await browser.newPage()
  }, 30000)

  afterAll(async () => {
    await browser.close()
  })

  test('user opens homepage and sees correct heading', async () => {
    await page.goto('https://example.com')

    const heading = await page.$eval('h1', el => el.textContent)

    expect(heading).toBe('Example Domain')
  })

  test('user sees page description', async () => {
    await page.goto('https://example.com')

    const paragraphText = await page.$eval('p', el => el.textContent)

    expect(paragraphText).toContain('This domain is for use in documentation examples')
  })

  test('user clicks More information link', async () => {
    await page.goto('https://example.com')

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.click('a')
    ])

    expect(page.url()).toContain('iana.org')
  })

  test('user can return to example page', async () => {
    await page.goto('https://example.com')

    const title = await page.title()

    expect(title).toBe('Example Domain')
  })

  test('page contains More information link text', async () => {
    await page.goto('https://example.com')

    const linkText = await page.$eval('a', el => el.textContent)

    expect(linkText).toContain('Learn more')
  })
})