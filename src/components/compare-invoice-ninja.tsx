import { A, GuideHero, GuideSection, H3 } from '@/components/guide-parts'
import type { CompareInvoiceNinjaCopy } from '@/i18n/compare/invoice-ninja/type'
import { useHome } from '@/i18n/home/context'
import { rich } from '@/i18n/home/format'
import { waitlistHref } from '@/lib/links'

// The layout, the links and the date, common to every language. The text is in
// src/i18n/compare/invoice-ninja/. Both sides get the same number of points and the same markup.

/** The day the facts about both products were last checked at their sources. */
const CHECKED_ON = new Date(Date.UTC(2026, 11, 29))

const INVOICERR = 'https://github.com/invoicerr-app/invoicerr'
const DOCS = 'https://docs.invoicerr.app/docs'
const NINJA_REPO = 'https://github.com/invoiceninja/invoiceninja'
const NINJA_PRICING = 'https://invoiceninja.com/pricing-plans/'

const LINKS = {
    license: `${INVOICERR}/blob/main/LICENSE`,
    whatYouGet: `${INVOICERR}#what-you-get`,
    releases: `${INVOICERR}/releases`,
    issues: `${INVOICERR}/issues`,
    payments: `${DOCS}/user-guide/billing/payment-methods/`,
    bank: `${DOCS}/user-guide/billing/bank-reconciliation/`,
    api: `${DOCS}/developer-guide/api-reference/`,
    mcp: `${DOCS}/user-guide/ai-agents/`,
    selfHostingBilling: `${DOCS}/user-guide/self-hosting-billing/`,
    importDocs: `${DOCS}/user-guide/billing/migrating-from-another-tool/`,
    docker: `${DOCS}/user-guide/docker-installation/`,
    ninjaRepo: NINJA_REPO,
    ninjaLicense: `${NINJA_REPO}/blob/v5-stable/LICENSE`,
    ninjaReadme: `${NINJA_REPO}#readme`,
    ninjaMcp: `${NINJA_REPO}/blob/v5-stable/MCP.md`,
    ninjaPricing: NINJA_PRICING,
    ninjaFeatures: 'https://invoiceninja.com/features/',
    ninjaEinvoicing: 'https://invoiceninja.com/e-invoicing/',
}

/**
 * The guides' `Table` scrolls sideways on a phone, which would leave the second product off screen.
 * Below `sm` each row stacks here instead: the row label, then both values under their product name.
 * The roles keep the table semantics that browsers drop once the display changes.
 */
function ComparisonTable({ caption, columns, rows }: { caption: string; columns: [string, string]; rows: [string, React.ReactNode, React.ReactNode][] }) {
    return (
        <div className="rounded-2xl border border-border sm:overflow-x-auto">
            <table role="table" className="w-full border-collapse text-start text-sm max-sm:block sm:min-w-[560px]">
                <caption className="sr-only">{caption}</caption>
                <thead role="rowgroup" className="max-sm:sr-only">
                    <tr role="row" className="border-b border-border bg-muted/50">
                        <td role="cell" className="px-4 py-3 sm:px-6" />
                        {columns.map((column) => (
                            <th key={column} role="columnheader" scope="col" className="px-4 py-3 text-start font-medium text-foreground sm:px-6">
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody role="rowgroup" className="divide-y divide-border max-sm:block">
                    {rows.map(([label, ...values]) => (
                        <tr key={label} role="row" className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:p-4">
                            <th role="rowheader" scope="row" className="text-start align-top font-medium text-foreground max-sm:col-span-2 sm:px-6 sm:py-4">
                                {label}
                            </th>
                            {values.map((value, index) => (
                                <td
                                    key={columns[index]}
                                    role="cell"
                                    data-column={columns[index]}
                                    className="align-top leading-relaxed text-muted-foreground max-sm:mt-3 max-sm:before:mb-1 max-sm:before:block max-sm:before:text-xs max-sm:before:font-medium max-sm:before:text-foreground max-sm:before:content-[attr(data-column)] sm:px-6 sm:py-4"
                                >
                                    {value}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

const ROWS = ['license', 'selfHostedPrice', 'hostedPlans', 'quotes', 'time', 'payments', 'apps', 'formats', 'peppol', 'bank', 'api', 'mcp'] as const

/** `ms`/`ps` rather than the guides' `ml`/`pl`, so the markers follow the text in Arabic. */
const LIST = 'ms-1 space-y-2 ps-5'

export function CompareInvoiceNinja({ copy }: { copy: CompareInvoiceNinjaCopy }) {
    const { lang, locale } = useHome()
    // The home page's English formats as British; this page's English source is American.
    const date = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : locale, { dateStyle: 'long', timeZone: 'UTC' }).format(CHECKED_ON)

    const tags: Record<string, (children: string) => React.ReactNode> = {
        b: (children) => <strong className="font-medium text-foreground">{rich(children, tags)}</strong>,
    }
    for (const [name, href] of Object.entries({ ...LINKS, waitlist: waitlistHref(lang) })) {
        tags[name] = (children) => <A href={href}>{children}</A>
    }
    const text = (template: string) => rich(template, tags, { date })

    const bullets = (items: string[]) => (
        <ul className={`${LIST} list-disc marker:text-muted-foreground/50`}>
            {items.map((item) => (
                <li key={item}>{text(item)}</li>
            ))}
        </ul>
    )
    const numbered = (items: string[]) => (
        <ol className={`${LIST} list-decimal marker:text-muted-foreground`}>
            {items.map((item) => (
                <li key={item}>{text(item)}</li>
            ))}
        </ol>
    )

    return (
        <>
            <GuideHero title={copy.title}>{text(copy.intro)}</GuideHero>

            <GuideSection title={copy.short.heading}>
                <H3>{copy.short.ninjaHeading}</H3>
                {bullets(copy.short.ninja)}
                <H3>{copy.short.invoicerrHeading}</H3>
                {bullets(copy.short.invoicerr)}
            </GuideSection>

            <GuideSection title={copy.table.heading}>
                <ComparisonTable
                    caption={copy.table.heading}
                    columns={copy.table.columns}
                    rows={ROWS.map((id) => [copy.table.rows[id].label, text(copy.table.rows[id].invoicerr), text(copy.table.rows[id].ninja)])}
                />
            </GuideSection>

            <GuideSection title={copy.ninjaStronger.heading}>{numbered(copy.ninjaStronger.points)}</GuideSection>

            <GuideSection title={copy.invoicerrStronger.heading}>{numbered(copy.invoicerrStronger.points)}</GuideSection>

            <GuideSection title={copy.switching.heading}>
                {bullets(copy.switching.points)}
                <p>{text(copy.switching.cta)}</p>
            </GuideSection>

            <div className="mx-auto max-w-3xl px-5 pb-12">
                <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">{text(copy.trademark)}</p>
            </div>
        </>
    )
}
