// Screenshots of the comparison page from the prerendered build, served by `vite preview`.
// puppeteer-core is the copy that comes with the CI-only Lighthouse install, not a project dependency.
import { mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'

const puppeteer = createRequire('/tmp/ci-tools/package.json')('puppeteer-core')

const url = 'http://localhost:4173/compare/invoice-ninja/'
const out = 'screenshots'
const viewports = {
    desktop: { width: 1280, height: 800 },
    mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
}

await mkdir(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] })
try {
    for (const [name, viewport] of Object.entries(viewports)) {
        const page = await browser.newPage()
        const errors = []
        page.on('pageerror', (error) => errors.push(error.message))
        page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
        await page.setViewport(viewport)
        // Sections fade in on scroll; reduced motion shows them all at once.
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
        await page.goto(url, { waitUntil: 'networkidle0' })
        await page.evaluate(() => document.fonts.ready)

        const size = await page.evaluate(() => {
            const table = document.querySelector('main table').parentElement
            return {
                innerWidth: window.innerWidth,
                pageWidth: document.documentElement.scrollWidth,
                pageHeight: document.documentElement.scrollHeight,
                tableVisible: table.clientWidth,
                tableWidth: table.scrollWidth,
            }
        })
        console.log(name, JSON.stringify(size), 'errors:', JSON.stringify(errors))
        await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true })

        // A layout wider than the screen widens the mobile viewport, so both are checked.
        if (size.innerWidth !== viewport.width || size.pageWidth > viewport.width) {
            throw new Error(`${name}: the page is wider than ${viewport.width}px`)
        }

        if (name === 'mobile') {
            // The fixed header would be painted across the middle of an element taller than the screen.
            await page.addStyleTag({ content: 'header { visibility: hidden }' })
            const table = await page.$('main div:has(> table)')
            await table.evaluate((element) => (element.scrollLeft = element.scrollWidth))
            await table.screenshot({ path: `${out}/mobile-table-scrolled.png` })
        }
        await page.close()
    }
} finally {
    await browser.close()
}
