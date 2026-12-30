// Renders every route to HTML at build time and writes each one into its own dist/<path>/index.html,
// so that what a crawler, or a reader with JavaScript off, receives already contains the text,
// instead of an empty <div id="root">. The browser then hydrates that markup rather than building it
// from scratch. Also writes 404.html and llms-full.txt, the way it always has.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import TurndownService from 'turndown'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const shellPath = path.join(root, 'dist', 'index.html')
const SITE = 'https://invoicerr.app'

// Same Organization and WebSite nodes as the <script type="application/ld+json"> in index.html. Every
// non-home page repeats them (each page's structured data is read independently, so there is no
// cross-document @id resolution to rely on). Keep the three in sync by hand if any changes; there is
// no single source shared between the hand-written index.html and this file.
const organization = {
    '@type': 'Organization',
    '@id': `${SITE}/#organization`,
    name: 'Invoicerr',
    url: `${SITE}/`,
    logo: `${SITE}/apple-touch-icon.png`,
    description: 'Invoicerr is an open-source invoicing application, released under AGPL-3.0, that can be self-hosted. A hosted version is coming soon and is not open yet.',
    sameAs: ['https://github.com/invoicerr-app/invoicerr', 'https://www.linkedin.com/company/invoicerr-app'],
}
const website = {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: `${SITE}/`,
    name: 'Invoicerr',
    description: 'Open-source invoicing, in the cloud or on your own server.',
    inLanguage: 'en',
    publisher: { '@id': `${SITE}/#organization` },
}

function escapeHtml(value) {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Swaps the per-page <title>, meta description, canonical, Open Graph/Twitter title+description and
// JSON-LD out of the shared shell. Everything else (favicons, theme-color, the inline theme script,
// og:image) stays the homepage's, since there is no separate image or icon for these pages yet.
// `lang` is optional and only needed for a page written in a language other than the shell's own
// English (today, only /facturation-electronique): it swaps the <html lang> attribute and og:locale,
// both of which a plain regex replace on title/description would otherwise leave stuck on English.
// `alternates` is optional too, and only the waiting list uses it: the same page written six times
// over needs every version to name the other five, plus an x-default. `referrerPolicy` is optional
// as well and only the guides the Worker reads set it; the comment where they do says why.
function injectHead(shell, { title, description, canonical, jsonLd, lang, ogLocale, dir, alternates, referrerPolicy }) {
    const escapedTitle = escapeHtml(title)
    const escapedDescription = escapeHtml(description)
    let out = shell
        .replace(/<title>[^<]*<\/title>/, `<title>${escapedTitle}</title>`)
        .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapedDescription}" />`)
        .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
        .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
        .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapedTitle}" />`)
        .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapedDescription}" />`)
        .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapedTitle}" />`)
        .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapedDescription}" />`)
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`)
    if (lang) {
        // `ogLocale` when the language's own territory is not its code in capitals (ja_JP, not ja_JA).
        const locale = ogLocale ?? `${lang}_${lang.toUpperCase()}`
        out = out
            .replace(/<html lang="[^"]*">/, `<html lang="${lang}"${dir === 'rtl' ? ' dir="rtl"' : ''}>`)
            .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${locale}" />`)
    }
    if (alternates?.length) {
        const tags = alternates.map(({ hreflang, href }) => `    <link rel="alternate" hreflang="${hreflang}" href="${href}" />\n`).join('')
        out = out.replace('</head>', `${tags}  </head>`)
    }
    if (referrerPolicy) {
        out = out.replace('</head>', `    <meta name="referrer" content="${referrerPolicy}" />\n  </head>`)
    }
    return out
}

// A translation has the English catalog's keys, list lengths and `{markers}`. The types say the same,
// but only for a file that declares them.
function catalogProblems(english, copy, at = 'copy') {
    if (typeof english === 'string') {
        if (typeof copy !== 'string' || !copy.trim()) return [`${at}: missing text`]
        const markers = (text) => (text.match(/\{\/?\w+\}/g) ?? []).sort().join(' ')
        return markers(english) === markers(copy) ? [] : [`${at}: expected the markers ${markers(english) || '(none)'}`]
    }
    if (typeof copy !== 'object' || copy === null) return [`${at}: missing`]
    const keys = new Set([...Object.keys(english), ...Object.keys(copy)])
    return [...keys].flatMap((key) =>
        key in english ? catalogProblems(english[key], copy[key], `${at}.${key}`) : [`${at}.${key}: not in the English catalog`],
    )
}

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'warn' })

try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')

    // The waiting list's six pages describe themselves: their titles and descriptions are the ones
    // the copy already carries, in the language they are written in, rather than a second set kept
    // in step by hand down here.
    const { WAITLIST_COPY } = await vite.ssrLoadModule('/src/waitlist/copy.ts')
    const { LANGUAGES, DEFAULT_LANGUAGE, pagePath, pageUrl } = await vite.ssrLoadModule('/src/waitlist/languages.ts')

    const waitlistAlternates = [
        ...LANGUAGES.map((language) => ({ hreflang: language, href: pageUrl(language) })),
        { hreflang: 'x-default', href: pageUrl(DEFAULT_LANGUAGE) },
    ]

    const waitlistPages = LANGUAGES.map((language) => {
        const copy = WAITLIST_COPY[language]
        const url = pagePath(language).replace(/\/$/, '')
        const canonical = pageUrl(language)
        return {
            url,
            outDir: path.join(root, 'dist', ...pagePath(language).split('/').filter(Boolean)),
            // One entry in llms-full.txt rather than six near-identical ones. The English version
            // carries the four warnings an answer engine would quote; the other five say the same.
            llms: language === DEFAULT_LANGUAGE,
            head: {
                title: copy.meta.title,
                description: copy.meta.description,
                canonical,
                // English is the shell's own language, and passing it would turn og:locale into the
                // nonexistent "en_EN".
                lang: language === DEFAULT_LANGUAGE ? undefined : language,
                alternates: waitlistAlternates,
                jsonLd: {
                    '@context': 'https://schema.org',
                    '@graph': [
                        organization,
                        website,
                        {
                            '@type': 'WebPage',
                            '@id': `${canonical}#webpage`,
                            url: canonical,
                            name: copy.heading,
                            description: copy.meta.description,
                            inLanguage: language,
                            isPartOf: { '@id': `${SITE}/#website` },
                            breadcrumb: { '@id': `${canonical}#breadcrumb` },
                        },
                        {
                            '@type': 'BreadcrumbList',
                            '@id': `${canonical}#breadcrumb`,
                            itemListElement: [
                                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                                { '@type': 'ListItem', position: 2, name: copy.eyebrow, item: canonical },
                            ],
                        },
                    ],
                },
            },
        }
    })

    // The country guides and the pages around them describe themselves in src/content/pages.ts, the
    // same table the pages read to link to each other. Each is written in one language and has no
    // translation, so none of them carries hreflang: that attribute tells a search engine two URLs
    // are the same content in two languages, which is not true of a French guide and a German one.
    const { CONTENT_PAGES } = await vite.ssrLoadModule('/src/content/pages.ts')

    const contentPages = CONTENT_PAGES.map((page) => {
        const canonical = `${SITE}${page.path}/`
        return {
            url: page.path,
            outDir: path.join(root, 'dist', ...page.path.split('/').filter(Boolean)),
            head: {
                title: page.title,
                description: page.description,
                canonical,
                // English is the shell's own language, and passing it would turn og:locale into the
                // nonexistent "en_EN".
                lang: page.lang === 'en' ? undefined : page.lang,
                jsonLd: {
                    '@context': 'https://schema.org',
                    '@graph': [
                        organization,
                        website,
                        {
                            '@type': 'WebPage',
                            '@id': `${canonical}#webpage`,
                            url: canonical,
                            name: page.name,
                            description: page.description,
                            inLanguage: page.lang,
                            isPartOf: { '@id': `${SITE}/#website` },
                            breadcrumb: { '@id': `${canonical}#breadcrumb` },
                        },
                        {
                            '@type': 'BreadcrumbList',
                            '@id': `${canonical}#breadcrumb`,
                            itemListElement: [
                                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                                ...page.breadcrumb.map((crumb, index) => ({
                                    '@type': 'ListItem',
                                    position: index + 2,
                                    name: crumb.name,
                                    item: `${SITE}${crumb.path}/`,
                                })),
                            ],
                        },
                    ],
                },
            },
        }
    })

    const shell = await readFile(shellPath, 'utf8')
    if (!shell.includes('<div id="root"></div>')) {
        throw new Error('dist/index.html no longer holds an empty <div id="root"></div> to fill.')
    }

    // The home page in its other fourteen languages, /fr/ to /ko/. Each names all fifteen as
    // alternates, "/" included, and "/" names them back: hreflang only counts when it goes both
    // ways. Their structured data is the home page's own (index.html), with the FAQ in the page's
    // language and a WebPage node saying which language that is.
    const { HOME_LANGUAGES, DEFAULT_HOME_LANGUAGE, LANGUAGE_INFO, homePath, homeUrl } = await vite.ssrLoadModule('/src/i18n/home/languages.ts')
    const { loadHomeLocale } = await vite.ssrLoadModule('/src/i18n/home/context.ts')
    const { plain } = await vite.ssrLoadModule('/src/i18n/home/format.tsx')
    const homeAlternates = [
        ...HOME_LANGUAGES.map((language) => ({ hreflang: LANGUAGE_INFO[language].tag, href: homeUrl(language) })),
        { hreflang: 'x-default', href: homeUrl(DEFAULT_HOME_LANGUAGE) },
    ]
    const homeJsonLd = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(shell)[1])
    const homePages = []
    for (const language of HOME_LANGUAGES) {
        if (language === DEFAULT_HOME_LANGUAGE) continue
        const { copy } = await loadHomeLocale(language)
        const info = LANGUAGE_INFO[language]
        const canonical = homeUrl(language)
        const graph = homeJsonLd['@graph'].map((node) =>
            node['@type'] === 'FAQPage'
                ? {
                      ...node,
                      '@id': `${canonical}#faq`,
                      inLanguage: info.tag,
                      mainEntity: copy.faq.items.map((item) => ({
                          '@type': 'Question',
                          name: item.question,
                          acceptedAnswer: { '@type': 'Answer', text: plain(item.answer) },
                      })),
                  }
                : node,
        )
        graph.push({
            '@type': 'WebPage',
            '@id': `${canonical}#webpage`,
            url: canonical,
            name: copy.meta.title,
            description: copy.meta.description,
            inLanguage: info.tag,
            isPartOf: { '@id': `${SITE}/#website` },
        })
        homePages.push({
            url: homePath(language).replace(/\/$/, ''),
            outDir: path.join(root, 'dist', language),
            // llms-full.txt carries the English home page; the other fourteen say the same.
            llms: false,
            head: {
                title: copy.meta.title,
                description: copy.meta.description,
                canonical,
                lang: info.tag,
                ogLocale: info.ogLocale,
                dir: info.dir,
                alternates: homeAlternates,
                jsonLd: { ...homeJsonLd, '@graph': graph },
            },
        })
    }

    // Content pages written in several home page languages (src/i18n/pages/): one page per catalog
    // file, each naming all the others, x-default being English.
    const { LOCALIZED_PAGES } = await vite.ssrLoadModule('/src/i18n/pages/index.ts')
    const localizedPages = []
    for (const definition of LOCALIZED_PAGES) {
        const urlFor = (language) => `${SITE}${definition.pathFor(language)}`
        const alternates = [
            ...definition.languages.map((language) => ({ hreflang: LANGUAGE_INFO[language].tag, href: urlFor(language) })),
            { hreflang: 'x-default', href: urlFor(DEFAULT_HOME_LANGUAGE) },
        ]
        for (const language of definition.languages) {
            const { copy } = await definition.load(language)
            const problems = catalogProblems(definition.english, copy)
            if (problems.length) {
                throw new Error(`${definition.path} in "${language}" differs from the English catalog:\n  ${problems.join('\n  ')}`)
            }
            const info = LANGUAGE_INFO[language]
            const canonical = urlFor(language)
            const url = definition.pathFor(language).replace(/\/$/, '')
            localizedPages.push({
                url,
                outDir: path.join(root, 'dist', ...url.split('/').filter(Boolean)),
                llms: language === DEFAULT_HOME_LANGUAGE,
                // Added to dist/sitemap.xml below: a new language is one new file, nothing else.
                generatedSitemap: true,
                head: {
                    title: copy.meta.title,
                    description: copy.meta.description,
                    canonical,
                    lang: language === DEFAULT_HOME_LANGUAGE ? undefined : info.tag,
                    ogLocale: info.ogLocale,
                    dir: info.dir,
                    alternates,
                    jsonLd: {
                        '@context': 'https://schema.org',
                        '@graph': [
                            organization,
                            website,
                            {
                                '@type': 'WebPage',
                                '@id': `${canonical}#webpage`,
                                url: canonical,
                                name: copy.meta.name,
                                description: copy.meta.description,
                                inLanguage: info.tag,
                                isPartOf: { '@id': `${SITE}/#website` },
                                breadcrumb: { '@id': `${canonical}#breadcrumb` },
                            },
                            {
                                '@type': 'BreadcrumbList',
                                '@id': `${canonical}#breadcrumb`,
                                itemListElement: [
                                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                                    { '@type': 'ListItem', position: 2, name: copy.meta.name, item: canonical },
                                ],
                            },
                        ],
                    },
                },
            })
        }
    }

    // The home page keeps its hand-written head as-is (no injectHead call): index.html already
    // carries the right <title>, description, canonical and JSON-LD for "/".
    const pages = [
        { url: '/', outDir: path.join(root, 'dist'), head: null, alternates: homeAlternates },
        ...homePages,
        ...contentPages,
        ...localizedPages,
        ...waitlistPages,
        {
            url: '/sitemap',
            outDir: path.join(root, 'dist', 'sitemap'),
            llms: false,
            head: {
                title: 'Sitemap: every page of invoicerr.app',
                description: 'Every page of invoicerr.app: the home page in fifteen languages, the e-invoicing guides and the waiting list.',
                canonical: `${SITE}/sitemap/`,
                jsonLd: { '@context': 'https://schema.org', '@graph': [organization, website, { '@type': 'WebPage', '@id': `${SITE}/sitemap/#webpage`, url: `${SITE}/sitemap/`, name: 'Sitemap', inLanguage: 'en', isPartOf: { '@id': `${SITE}/#website` } }] },
            },
        },
    ]

    // Measured in a browser on 2026-09-23, not assumed: with the modern default referrer policy
    // (strict-origin-when-cross-origin) a click from invoicerr.app to my.invoicerr.app arrives with
    // `Referer: https://invoicerr.app/` and no path at all, because the two are different origins.
    // The Worker's first rule reads that path to tell which guide sent the reader, so without this
    // the rule can never fire and every reader falls through to Accept-Language.
    //
    // The policy below is the pre-2020 default: the full URL travels to any https destination, and
    // nothing at all travels to an http one. It is set on the non-English guides alone, which are the only
    // pages whose own URL the Worker needs to read; the rest of the site keeps the browser default.
    // Take it away and the language falls back to Accept-Language, silently. The list is the Worker's
    // own GUIDE_LANGUAGES table, so the two cannot name different pages.
    const { GUIDE_LANGUAGES } = await vite.ssrLoadModule('/src/waitlist/languages.ts')
    for (const page of pages) {
        if (page.url in GUIDE_LANGUAGES) page.head.referrerPolicy = 'no-referrer-when-downgrade'
    }

    // public/sitemap.xml is written by hand. A page rendered here but missing from it is never
    // submitted; a URL listed there but not rendered here is served the noindex 404.html. Either
    // one is silent in production, so it stops the build instead.
    const sitemap = await readFile(path.join(root, 'public', 'sitemap.xml'), 'utf8')
    const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]))
    const rendered = new Set(pages.filter((page) => !page.generatedSitemap).map((page) => (page.url === '/' ? `${SITE}/` : `${SITE}${page.url}/`)))
    const notInSitemap = [...rendered].filter((url) => !inSitemap.has(url))
    const notRendered = [...inSitemap].filter((url) => !rendered.has(url))
    if (notInSitemap.length || notRendered.length) {
        throw new Error(
            `public/sitemap.xml and the rendered pages disagree.\n  rendered, not in the sitemap: ${notInSitemap.join(', ') || 'none'}\n  in the sitemap, not rendered: ${notRendered.join(', ') || 'none'}`,
        )
    }

    const entries = localizedPages.map((page) => `  <url>\n    <loc>${SITE}${page.url}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`)
    await writeFile(path.join(root, 'dist', 'sitemap.xml'), sitemap.replace('</urlset>', `${entries.join('')}</urlset>`))

    const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' })
    turndown.remove(['svg', 'picture', 'script', 'style'])
    // `remove` skips void elements, so images need a rule of their own.
    turndown.addRule('no-images', { filter: 'img', replacement: () => '' })

    const llmsFullSections = []
    let totalBytes = 0

    for (const page of pages) {
        let body = await render(page.url)

        // React 19 emits a <link rel="preload"> for every eagerly loaded image it renders. In the
        // browser those live in <head>; renderToString has no <head> to hoist them into, so they come
        // out at the top of the body markup and hydration then reports a mismatch. Take them out, and
        // keep only the one the author marked as high priority: the hero screenshot on "/", the
        // largest element above its fold. /facturation-electronique renders no such image, so this is
        // a no-op for it.
        const preloads = body.match(/<link rel="preload"[^>]*\/>/g) ?? []
        body = body.replace(/<link rel="preload"[^>]*\/>/g, '')
        const hero = preloads
            .filter((tag) => tag.includes('fetchPriority="high"'))
            .map((tag) => tag.replace(' fetchPriority="high"', ' fetchpriority="high"'))

        let pageShell = page.head ? injectHead(shell, page.head) : shell
        // "/" keeps its hand-written head and only gains the hreflang set of its translations.
        if (!page.head && page.alternates) {
            pageShell = pageShell.replace('</head>', `${page.alternates.map(({ hreflang, href }) => `    <link rel="alternate" hreflang="${hreflang}" href="${href}" />\n`).join('')}  </head>`)
        }
        const filled = pageShell
            .replace('</head>', `${hero.map((tag) => `  ${tag}\n`).join('')}</head>`)
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`)

        await mkdir(page.outDir, { recursive: true })
        await writeFile(path.join(page.outDir, 'index.html'), filled)
        totalBytes += body.length

        // `llms` defaults to true: every page written before the waiting list belongs in there.
        if (page.llms === false) continue

        const canonical = page.head ? page.head.canonical : `${SITE}/`
        const title = page.head ? page.head.title : 'Invoicerr'
        const markdown = turndown
            .turndown(body)
            .replace(/\[\]\([^)]*\)/g, '')
            .replace(/\]\(\//g, `](${SITE}/`)
            .replace(/\]\(#/g, `](${SITE}/#`)
            .replace(/\n{3,}/g, '\n\n')
            .trim()
        llmsFullSections.push(`# ${title}: full text of ${canonical}\n\n${markdown}`)
    }

    // GitHub Pages serves 404.html for any unknown path, which is how the client-side router gets a
    // chance to resolve the URL, for every path except the ones above, which now have a real static
    // file of their own and never reach this fallback. That page keeps the plain shell (the
    // prerendered markup belongs to specific URLs and hydrating it under a different one would only
    // make React throw it away) and says noindex, because a page that answers 404 has no business in
    // an index.
    const notFound = shell.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />')
    if (!notFound.includes('content="noindex"')) {
        throw new Error('index.html no longer carries the robots meta tag the 404 page overrides.')
    }
    await writeFile(path.join(root, 'dist', '404.html'), notFound)

    // llms-full.txt (https://llmstxt.org): every page's own text as Markdown, converted from the
    // markup rendered just above rather than written by hand, so it can never say something the page
    // does not. Screenshots and icons carry nothing a reader of plain text could use, so they are
    // dropped instead of left as empty image links.
    await writeFile(path.join(root, 'dist', 'llms-full.txt'), `${llmsFullSections.join('\n\n---\n\n')}\n`)

    console.log(
        `prerender: ${pages.length} page(s), ${(totalBytes / 1024).toFixed(1)} kB of markup total, 404.html and llms-full.txt written`,
    )
} finally {
    await vite.close()
}
