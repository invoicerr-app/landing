// Screenshots of the comparison page from the prerendered build, served by `vite preview`.
// puppeteer-core is the copy that comes with the CI-only Lighthouse install, not a project dependency.
import { existsSync, readFileSync } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'

const puppeteer = createRequire('/tmp/ci-tools/package.json')('puppeteer-core')

const url = 'http://localhost:4173/compare/invoice-ninja/'
// Until the Arabic text exists, right to left is checked on the English page, mirrored.
const arabic = existsSync('dist/ar/compare/invoice-ninja/index.html')
const rtlUrl = arabic ? 'http://localhost:4173/ar/compare/invoice-ninja/' : url
const out = 'screenshots'
const desktop = { width: 1280, height: 800 }
const mobile = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
const narrow = { width: 320, height: 640, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
const french = 'http://localhost:4173/fr/compare/invoice-ninja/'
const shots = {
    desktop: { url, viewport: desktop },
    mobile: { url, viewport: mobile },
    narrow: { url, viewport: narrow },
    'fr-desktop': { url: french, viewport: desktop },
    'fr-mobile': { url: french, viewport: mobile },
    'fr-narrow': { url: french, viewport: narrow },
    'rtl-desktop': { url: rtlUrl, viewport: desktop, mirror: !arabic },
    'rtl-mobile': { url: rtlUrl, viewport: mobile, mirror: !arabic },
}

await mkdir(out, { recursive: true })
console.log('sitemap:', readFileSync('dist/sitemap.xml', 'utf8').match(/[^<>]*\/compare\/[^<>]*/g).join(' '))
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] })
try {
    for (const [name, shot] of Object.entries(shots)) {
        const { viewport } = shot
        const page = await browser.newPage()
        const errors = []
        page.on('pageerror', (error) => errors.push(error.message))
        page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
        await page.setViewport(viewport)
        // Sections fade in on scroll; reduced motion shows them all at once.
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
        await page.goto(shot.url, { waitUntil: 'networkidle0' })
        if (shot.mirror) await page.evaluate(() => (document.documentElement.dir = 'rtl'))
        await page.evaluate(() => document.fonts.ready)

        const size = await page.evaluate(() => {
            const table = document.querySelector('main table').parentElement
            return {
                innerWidth: window.innerWidth,
                pageWidth: document.documentElement.scrollWidth,
                pageHeight: document.documentElement.scrollHeight,
                tableVisible: table.clientWidth,
                tableWidth: table.scrollWidth,
                lang: document.documentElement.lang,
                dir: document.documentElement.dir || 'ltr',
                canonical: document.querySelector('link[rel=canonical]').href,
                ogLocale: document.querySelector('meta[property="og:locale"]').content,
                hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((link) => link.hreflang).join(' '),
            }
        })
        console.log(name, JSON.stringify(size), 'errors:', JSON.stringify(errors))
        await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true })

        // Both products have to be readable without scrolling the table sideways.
        if (size.tableWidth > size.tableVisible) {
            throw new Error(`${name}: the table scrolls sideways`)
        }

        // A layout wider than the screen widens the mobile viewport, so both are checked.
        if (size.innerWidth !== viewport.width || size.pageWidth > viewport.width) {
            throw new Error(`${name}: the page is wider than ${viewport.width}px`)
        }
        await page.close()
    }
} finally {
    await browser.close()
}
