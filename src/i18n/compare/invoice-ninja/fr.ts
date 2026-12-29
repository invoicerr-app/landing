import type { CompareInvoiceNinjaCopy } from './type'

// The English text of /compare/invoice-ninja/, the source every other language is translated from.
//
// For whoever translates it: copy this file to `<code>.ts` (the codes of src/i18n/home/languages.ts),
// declare it as `const copy: CompareInvoiceNinjaCopy = { ... }` and `export default copy`. That file
// is all a language needs.
//   - `{name}…{/name}` wraps the words that become a link (`{b}` is bold). Keep the same markers,
//     around the matching words.
//   - `{date}` is the day the facts were checked, written by the page. Keep it.
//   - Facts, numbers, prices and product names stay as they are.
//   - Every statement about Invoice Ninja comes from its website or repository: recheck them and
//     the date in src/components/compare-invoice-ninja.tsx before changing one.

const copy: CompareInvoiceNinjaCopy = {
    meta: {
        title: 'Invoice Ninja alternative: Invoicerr vs Invoice Ninja',
        description:
            'Invoicerr vs Invoice Ninja: license, hosting, price, e-invoicing and features, with six strengths for each side. Every fact sourced and dated.',
        name: 'Invoicerr vs Invoice Ninja',
        label: 'Invoicerr vs Invoice Ninja',
    },
    title: 'Invoicerr vs Invoice Ninja',
    intro: 'Looking for an Invoice Ninja alternative? Here is what each product does better. We make Invoicerr, so read this with that in mind. Every fact links to its source and was checked on {date}. We did not test Invoice Ninja ourselves: statements about it come from its website and repository.',
    short: {
        heading: 'The short answer',
        ninjaHeading: 'Choose Invoice Ninja if',
        ninja: [
            'you want a hosted service you can sign up for today;',
            'you want native desktop and mobile apps;',
            'you need a payment gateway other than Stripe, PayPal or Mollie;',
            'you prefer a stable release with a large user community.',
        ],
        invoicerrHeading: 'Choose Invoicerr if',
        invoicerr: [
            'you want an OSI-approved open-source license (AGPL-3.0);',
            'you self-host and want every feature without buying a license;',
            'you handle purchasing too: purchase orders, goods receipts, received invoices;',
            'you are comfortable running a beta.',
        ],
    },
    table: {
        heading: 'Side by side',
        columns: ['Invoicerr 26.12 (beta)', 'Invoice Ninja 5'],
        rows: {
            license: {
                label: 'License',
                invoicerr: '{license}AGPL-3.0{/license}',
                ninja: '{ninjaLicense}Elastic License{/ninjaLicense}, source-available',
            },
            selfHostedPrice: {
                label: 'Self-hosted price',
                invoicerr: 'Free',
                ninja: '{ninjaReadme}Free; $40 per year white-label license to remove Invoice Ninja branding{/ninjaReadme}',
            },
            hostedPlans: {
                label: 'Hosted plans',
                invoicerr: 'Not open yet ({waitlist}waiting list{/waitlist})',
                ninja: '{ninjaPricing}Free up to 5 clients; Pro $14/month or $140/year; Enterprise from $18/month{/ninjaPricing}',
            },
            quotes: {
                label: 'Quotes with e-signature, recurring invoices, client portal',
                invoicerr: '{whatYouGet}Yes{/whatYouGet}',
                ninja: '{ninjaFeatures}Yes{/ninjaFeatures}',
            },
            time: {
                label: 'Time tracking and expenses',
                invoicerr: '{whatYouGet}Yes{/whatYouGet}',
                ninja: '{ninjaFeatures}Yes{/ninjaFeatures}',
            },
            payments: {
                label: 'Online payments',
                invoicerr: '{payments}Stripe, PayPal, Mollie{/payments}',
                ninja: '{ninjaFeatures}Stripe, PayPal, Square, GoCardless, Authorize.net, Mollie and more{/ninjaFeatures}',
            },
            apps: {
                label: 'Apps',
                invoicerr: '{whatYouGet}Web, installable as a PWA{/whatYouGet}',
                ninja: '{ninjaPricing}Web, macOS, Windows, Linux, iOS, Android{/ninjaPricing}',
            },
            formats: {
                label: 'E-invoice formats',
                invoicerr: '{whatYouGet}Factur-X, UBL, CII, XRechnung, Peppol BIS, FatturaPA, FA(3){/whatYouGet}',
                ninja: '{ninjaEinvoicing}Peppol BIS (UBL), XRechnung, ZUGFeRD, Facturae, EN 16931; FatturaPA files (SdI delivery not live yet). Hosted: part of the Enterprise plan{/ninjaEinvoicing}',
            },
            peppol: {
                label: 'Peppol network',
                invoicerr: 'Creates the files. Sending needs a third-party access point account and is only tested in a sandbox. Receiving over Peppol is not offered.',
                ninja: '{ninjaEinvoicing}Send and receive. Hosted: Enterprise plan, 250 credits included. Self-hosted: white-label license plus paid credits{/ninjaEinvoicing}',
            },
            bank: {
                label: 'Bank transactions',
                invoicerr: '{bank}CSV and OFX statement import with matching{/bank}',
                ninja: '{ninjaPricing}Direct bank sync (hosted Enterprise plan){/ninjaPricing}',
            },
            api: {
                label: 'REST API',
                invoicerr: '{api}Yes{/api}',
                ninja: '{ninjaPricing}Yes (hosted: Pro and up){/ninjaPricing}',
            },
            mcp: {
                label: 'MCP server for AI assistants',
                invoicerr: '{mcp}Yes{/mcp}',
                ninja: '{ninjaMcp}Yes, opt-in{/ninjaMcp}',
            },
        },
    },
    ninjaStronger: {
        heading: 'Where Invoice Ninja is stronger',
        points: [
            '{b}Mature and widely used.{/b} Stable releases, and {ninjaRepo}about 10,800 GitHub stars{/ninjaRepo} against about 740 for Invoicerr.',
            '{b}Hosted service available now{/b}, with a {ninjaPricing}free plan for up to 5 clients{/ninjaPricing}.',
            '{b}{ninjaPricing}Native apps{/ninjaPricing}{/b} for macOS, Windows, Linux, iOS and Android.',
            '{b}{ninjaFeatures}Many more payment gateways{/ninjaFeatures}{/b}, including Square, GoCardless and Authorize.net.',
            '{b}{ninjaEinvoicing}Peppol sending and receiving{/ninjaEinvoicing}{/b} in 37+ countries, on the hosted Enterprise plan (250 credits included) or self-hosted with a white-label license and paid credits.',
            '{b}{ninjaPricing}Connected to your other tools{/ninjaPricing}{/b}: Zapier, Make and n8n (Pro and up), bank sync (Enterprise).',
        ],
    },
    invoicerrStronger: {
        heading: 'Where Invoicerr is stronger',
        points: [
            '{b}{license}AGPL-3.0{/license}{/b}, an OSI-approved open-source license.',
            '{b}{selfHostingBilling}No subscription or license fee when self-hosted{/selfHostingBilling}{/b}.',
            "{b}{whatYouGet}Poland's FA(3) format{/whatYouGet}{/b} is built in. Invoice Ninja's {ninjaEinvoicing}e-invoicing page{/ninjaEinvoicing} does not list it and says it covers Poland through Peppol, with no direct KSeF connection.",
            '{b}{whatYouGet}Purchasing in the same place{/whatYouGet}{/b}: purchase orders, goods receipts, and received invoices read by OCR for you to approve.',
            "{b}{whatYouGet}Archiving and backups{/whatYouGet}{/b}: a legal archive per issued document with the country's retention period, and encrypted scheduled backups.",
            '{b}{whatYouGet}Single sign-on and several companies{/whatYouGet}{/b}: OpenID Connect, roles and multi-company on your own server.',
        ],
    },
    switching: {
        heading: 'What to know before you switch',
        points: [
            'Invoicerr 26.12 is a beta. The release marked "Latest" on GitHub is still the old 1.x line, so pick the newest 26.12 version on the {releases}releases page{/releases}.',
            'There is no one-click import from Invoice Ninja. You can {importDocs}import past invoices from CSV, Factur-X, UBL or CII files and continue your numbering{/importDocs}.',
            'The client portal and the signature page show a small "Powered by Invoicerr" line, and there is no setting to remove it.',
        ],
        cta: '{docker}Self-host Invoicerr with Docker{/docker} · {waitlist}Join the cloud waiting list{/waitlist}',
    },
    trademark: 'Invoice Ninja is a trademark of its owner. Invoicerr is not affiliated with it. Something wrong or out of date? {issues}Tell us on GitHub{/issues}.',
}

export default copy
