import { A, GuideHero, GuideSection, H3, List } from '@/components/guide-parts'

// Both sides get the same number of points and the same markup. Every statement about Invoice Ninja
// comes from its website or repository: recheck them and the date in the intro before editing.

const INVOICERR = 'https://github.com/invoicerr-app/invoicerr'
const WHAT_YOU_GET = `${INVOICERR}#what-you-get`
const DOCS = 'https://docs.invoicerr.app/docs'
const NINJA_REPO = 'https://github.com/invoiceninja/invoiceninja'
const NINJA_PRICING = 'https://invoiceninja.com/pricing-plans/'
const NINJA_FEATURES = 'https://invoiceninja.com/features/'
const NINJA_EINVOICING = 'https://invoiceninja.com/e-invoicing/'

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

function Strengths({ children }: { children: React.ReactNode }) {
    return <ol className="ml-1 list-decimal space-y-2 pl-5 marker:text-muted-foreground">{children}</ol>
}

function Point({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
    return (
        <li>
            <strong className="font-medium text-foreground">{title}</strong>
            {children}
        </li>
    )
}

export function CompareInvoiceNinja() {
    return (
        <>
            <GuideHero title="Invoicerr vs Invoice Ninja">
                Looking for an Invoice Ninja alternative? Here is what each product does better. We make Invoicerr, so read this with that in mind. Every fact links to its source and was checked on December 29, 2026. We did not test Invoice Ninja ourselves: statements about it come from its website and repository.
            </GuideHero>

            <GuideSection title="The short answer">
                <H3>Choose Invoice Ninja if</H3>
                <List>
                    <li>you want a hosted service you can sign up for today;</li>
                    <li>you want native desktop and mobile apps;</li>
                    <li>you need a payment gateway other than Stripe, PayPal or Mollie;</li>
                    <li>you prefer a stable release with a large user community.</li>
                </List>
                <H3>Choose Invoicerr if</H3>
                <List>
                    <li>you want an OSI-approved open-source license (AGPL-3.0);</li>
                    <li>you self-host and want every feature without buying a license;</li>
                    <li>you handle purchasing too: purchase orders, goods receipts, received invoices;</li>
                    <li>you are comfortable running a beta.</li>
                </List>
            </GuideSection>

            <GuideSection title="Side by side">
                <ComparisonTable
                    caption="Side by side"
                    columns={['Invoicerr 26.12 (beta)', 'Invoice Ninja 5']}
                    rows={[
                        [
                            'License',
                            <A href={`${INVOICERR}/blob/main/LICENSE`}>AGPL-3.0</A>,
                            <>
                                <A href={`${NINJA_REPO}/blob/v5-stable/LICENSE`}>Elastic License</A>, source-available
                            </>,
                        ],
                        ['Self-hosted price', 'Free', <A href={`${NINJA_REPO}#readme`}>Free; $40 per year white-label license to remove Invoice Ninja branding</A>],
                        [
                            'Hosted plans',
                            <>
                                Not open yet (<A href="https://my.invoicerr.app">waiting list</A>)
                            </>,
                            <A href={NINJA_PRICING}>Free up to 5 clients; Pro $14/month or $140/year; Enterprise from $18/month</A>,
                        ],
                        ['Quotes with e-signature, recurring invoices, client portal', <A href={WHAT_YOU_GET}>Yes</A>, <A href={NINJA_FEATURES}>Yes</A>],
                        ['Time tracking and expenses', <A href={WHAT_YOU_GET}>Yes</A>, <A href={NINJA_FEATURES}>Yes</A>],
                        [
                            'Online payments',
                            <A href={`${DOCS}/user-guide/billing/payment-methods/`}>Stripe, PayPal, Mollie</A>,
                            <A href={NINJA_FEATURES}>Stripe, PayPal, Square, GoCardless, Authorize.net, Mollie and more</A>,
                        ],
                        ['Apps', <A href={WHAT_YOU_GET}>Web, installable as a PWA</A>, <A href={NINJA_PRICING}>Web, macOS, Windows, Linux, iOS, Android</A>],
                        [
                            'E-invoice formats',
                            <A href={WHAT_YOU_GET}>Factur-X, UBL, CII, XRechnung, Peppol BIS, FatturaPA, FA(3)</A>,
                            <A href={NINJA_EINVOICING}>Peppol BIS (UBL), XRechnung, ZUGFeRD, Facturae, EN 16931; FatturaPA files (SdI delivery not live yet). Hosted: part of the Enterprise plan</A>,
                        ],
                        [
                            'Peppol network',
                            'Creates the files. Sending needs a third-party access point account and is only tested in a sandbox. Receiving over Peppol is not offered.',
                            <A href={NINJA_EINVOICING}>Send and receive. Hosted: Enterprise plan, 250 credits included. Self-hosted: white-label license plus paid credits</A>,
                        ],
                        [
                            'Bank transactions',
                            <A href={`${DOCS}/user-guide/billing/bank-reconciliation/`}>CSV and OFX statement import with matching</A>,
                            <A href={NINJA_PRICING}>Direct bank sync (hosted Enterprise plan)</A>,
                        ],
                        ['REST API', <A href={`${DOCS}/developer-guide/api-reference/`}>Yes</A>, <A href={NINJA_PRICING}>Yes (hosted: Pro and up)</A>],
                        ['MCP server for AI assistants', <A href={`${DOCS}/user-guide/ai-agents/`}>Yes</A>, <A href={`${NINJA_REPO}/blob/v5-stable/MCP.md`}>Yes, opt-in</A>],
                    ]}
                />
            </GuideSection>

            <GuideSection title="Where Invoice Ninja is stronger">
                <Strengths>
                    <Point title="Mature and widely used.">
                        {' '}
                        Stable releases, and <A href={NINJA_REPO}>about 10,800 GitHub stars</A> against about 740 for Invoicerr.
                    </Point>
                    <Point title="Hosted service available now">
                        , with a <A href={NINJA_PRICING}>free plan for up to 5 clients</A>.
                    </Point>
                    <Point title={<A href={NINJA_PRICING}>Native apps</A>}> for macOS, Windows, Linux, iOS and Android.</Point>
                    <Point title={<A href={NINJA_FEATURES}>Many more payment gateways</A>}>, including Square, GoCardless and Authorize.net.</Point>
                    <Point title={<A href={NINJA_EINVOICING}>Peppol sending and receiving</A>}> in 37+ countries, on the hosted Enterprise plan (250 credits included) or self-hosted with a white-label license and paid credits.</Point>
                    <Point title={<A href={NINJA_PRICING}>Connected to your other tools</A>}>: Zapier, Make and n8n (Pro and up), bank sync (Enterprise).</Point>
                </Strengths>
            </GuideSection>

            <GuideSection title="Where Invoicerr is stronger">
                <Strengths>
                    <Point title={<A href={`${INVOICERR}/blob/main/LICENSE`}>AGPL-3.0</A>}>, an OSI-approved open-source license.</Point>
                    <Point title={<A href={`${DOCS}/user-guide/self-hosting-billing/`}>No subscription or license fee when self-hosted</A>}>.</Point>
                    <Point title={<A href={WHAT_YOU_GET}>Poland's FA(3) format</A>}> is built in. Invoice Ninja's <A href={NINJA_EINVOICING}>e-invoicing page</A> does not list it and says it covers Poland through Peppol, with no direct KSeF connection.</Point>
                    <Point title={<A href={WHAT_YOU_GET}>Purchasing in the same place</A>}>: purchase orders, goods receipts, and received invoices read by OCR for you to approve.</Point>
                    <Point title={<A href={WHAT_YOU_GET}>Archiving and backups</A>}>: a legal archive per issued document with the country's retention period, and encrypted scheduled backups.</Point>
                    <Point title={<A href={WHAT_YOU_GET}>Single sign-on and several companies</A>}>: OpenID Connect, roles and multi-company on your own server.</Point>
                </Strengths>
            </GuideSection>

            <GuideSection title="What to know before you switch">
                <List>
                    <li>
                        Invoicerr 26.12 is a beta. The release marked "Latest" on GitHub is still the old 1.x line, so pick the newest 26.12 version on the <A href={`${INVOICERR}/releases`}>releases page</A>.
                    </li>
                    <li>
                        There is no one-click import from Invoice Ninja. You can <A href={`${DOCS}/user-guide/billing/migrating-from-another-tool/`}>import past invoices from CSV, Factur-X, UBL or CII files and continue your numbering</A>.
                    </li>
                    <li>The client portal and the signature page show a small "Powered by Invoicerr" line, and there is no setting to remove it.</li>
                </List>
                <p>
                    <A href={`${DOCS}/user-guide/docker-installation/`}>Self-host Invoicerr with Docker</A> · <A href="https://my.invoicerr.app">Join the cloud waiting list</A>
                </p>
            </GuideSection>

            <div className="mx-auto max-w-3xl px-5 pb-12">
                <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
                    Invoice Ninja is a trademark of its owner. Invoicerr is not affiliated with it. Something wrong or out of date? <A href={`${INVOICERR}/issues`}>Tell us on GitHub</A>.
                </p>
            </div>
        </>
    )
}
