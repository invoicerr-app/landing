import type { LocalizedCopy } from '@/i18n/pages/localized-page'

// The shape of every language file of this page. Lists are tuples: both products keep the same
// number of points in every language.

type Four = [string, string, string, string]
type Six = [string, string, string, string, string, string]
type Three = [string, string, string]

interface Row {
    label: string
    invoicerr: string
    ninja: string
}

export interface CompareInvoiceNinjaCopy extends LocalizedCopy {
    title: string
    intro: string
    short: { heading: string; ninjaHeading: string; ninja: Four; invoicerrHeading: string; invoicerr: Four }
    table: {
        heading: string
        /** Invoicerr first, then Invoice Ninja. */
        columns: [string, string]
        rows: Record<
            | 'license'
            | 'selfHostedPrice'
            | 'hostedPlans'
            | 'quotes'
            | 'time'
            | 'payments'
            | 'apps'
            | 'formats'
            | 'peppol'
            | 'bank'
            | 'api'
            | 'mcp',
            Row
        >
    }
    ninjaStronger: { heading: string; points: Six }
    invoicerrStronger: { heading: string; points: Six }
    switching: { heading: string; points: Three; cta: string }
    trademark: string
}
