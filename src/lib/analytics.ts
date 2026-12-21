// Cookieless audience measurement (self-hosted Umami). Without a website ID nothing is loaded or sent.
const websiteId = (import.meta.env.VITE_UMAMI_WEBSITE_ID as string | undefined)?.trim()

export const analyticsEnabled = Boolean(websiteId)

export function loadAnalytics() {
    // The same build is also served on my.invoicerr.app, which belongs to the application: never measured.
    if (!websiteId || window.location.hostname !== 'invoicerr.app') return

    const script = document.createElement('script')
    script.defer = true
    script.src = 'https://stats.invoicerr.app/script.js'
    script.dataset.websiteId = websiteId
    script.dataset.domains = 'invoicerr.app'
    script.dataset.doNotTrack = 'true'
    script.dataset.excludeSearch = 'true'
    script.dataset.excludeHash = 'true'
    document.head.appendChild(script)
}
