const puppeteer = require('puppeteer')

describe('UI tests for example.com', () => {
  let browser
  let page

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: true })
    page = await browser.newPage()
    await page.goto('https://example.com')
  }, 30000)

  afterAll(async () => {
    await browser.close()
  })

  test('page title is correct', async () => {
    const title = await page.title()
    expect(title).toBe('Example Domain')
  })

  test('heading exists', async () => {
    const heading = await page.$('h1')
    expect(heading).not.toBeNull()
  })

  test('heading text is correct', async () => {
    const text = await page.$eval('h1', el => el.textContent)
    expect(text).toBe('Example Domain')
  })

  test('paragraph exists', async () => {
    const paragraph = await page.$('p')
    expect(paragraph).not.toBeNull()
  })

  test('link exists', async () => {
    const link = await page.$('a')
    expect(link).not.toBeNull()
  })
})
