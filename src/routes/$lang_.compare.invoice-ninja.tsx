import { createFileRoute, notFound } from '@tanstack/react-router'

import { CompareInvoiceNinja } from '@/components/compare-invoice-ninja'
import { LocalizedPageShell } from '@/components/localized-page'
import { compareInvoiceNinja } from '@/i18n/compare/invoice-ninja/page'
import { DEFAULT_HOME_LANGUAGE, type HomeLanguage } from '@/i18n/home/languages'

// /fr/compare/invoice-ninja/ and the other languages that have a catalog. English has no /en/.
export const Route = createFileRoute('/$lang_/compare/invoice-ninja')({
    beforeLoad: ({ params }) => {
        if (!compareInvoiceNinja.has(params.lang) || params.lang === DEFAULT_HOME_LANGUAGE) throw notFound()
    },
    loader: ({ params }) => compareInvoiceNinja.load(params.lang as HomeLanguage),
    component: LocalizedCompareRoute,
})

function LocalizedCompareRoute() {
    const { home, copy } = Route.useLoaderData()
    return (
        <LocalizedPageShell home={home} page={compareInvoiceNinja}>
            <CompareInvoiceNinja copy={copy} />
        </LocalizedPageShell>
    )
}
