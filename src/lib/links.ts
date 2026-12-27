export const links = {
    // my.invoicerr.app does not serve an application yet: it redirects to the six-language waiting
    // list page, so every button pointing here has to name the waiting list and nothing else.
    app: 'https://my.invoicerr.app',
    demo: 'https://demo.invoicerr.app',
    docs: 'https://docs.invoicerr.app',
    selfHost: 'https://docs.invoicerr.app/docs/user-guide/docker-installation/',
    kubernetes: 'https://docs.invoicerr.app/docs/user-guide/kubernetes/',
    countries: 'https://docs.invoicerr.app/docs/developer-guide/country-support/',
    api: 'https://docs.invoicerr.app/docs/developer-guide/api-reference/',
    changelog: 'https://docs.invoicerr.app/changelog/',
    discord: 'https://discord.gg/6sDwqXFqnK',
    github: 'https://github.com/invoicerr-app/invoicerr',
    license: 'https://github.com/invoicerr-app/invoicerr/blob/dev/LICENSE',
    linkedin: 'https://www.linkedin.com/company/invoicerr-app',
    sponsor: 'https://github.com/sponsors/invoicerr-app',
    weblate: 'https://hosted.weblate.org/engage/invoicerr/',
    // Docs pages built by the `docs` plugin instance, hence the `/docs/legal/` prefix (same pattern
    // as `selfHost`/`kubernetes`/`api` above) rather than the bare `/legal/` a naive guess would use.
    termsOfService: 'https://docs.invoicerr.app/docs/legal/terms-of-service/',
    privacyPolicy: 'https://docs.invoicerr.app/docs/legal/privacy-policy/',
    dataProcessingAgreement: 'https://docs.invoicerr.app/docs/legal/data-processing-agreement/',
    legalNotice: 'https://docs.invoicerr.app/docs/legal/legal-notice/',
    cookiesAcceptableUse: 'https://docs.invoicerr.app/docs/legal/cookies-and-acceptable-use/',
    websitePrivacy: 'https://docs.invoicerr.app/website-privacy/',
} as const

/**
 * Whether the hosted version of Invoicerr accepts sign-ins.
 *
 * It does not today: my.invoicerr.app serves the waiting list page and there is no account to log
 * into, so the three "Log in" links (header on desktop, header in the mobile menu, footer) are
 * hidden. Set this to true on the day the hosted version opens, and all three
 * come back exactly where they were. Nothing else gates them.
 */
export const hostedLoginOpen = false

/**
 * Where "Join the waiting list" goes from a page in `lang`. The waiting list is written in six
 * languages (src/waitlist/languages.ts): a reader of one of them goes straight to their version, the
 * others to my.invoicerr.app, which picks one from Accept-Language.
 */
const WAITLIST_LANGUAGES = new Set(['fr', 'de', 'it', 'pl', 'pt'])

export function waitlistHref(lang: string): string {
    return WAITLIST_LANGUAGES.has(lang) ? `${links.app}/waitlist/${lang}/` : links.app
}
