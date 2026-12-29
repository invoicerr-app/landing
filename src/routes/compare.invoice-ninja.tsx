import { createFileRoute } from '@tanstack/react-router'

import { CompareInvoiceNinja } from '@/components/compare-invoice-ninja'
import { LocalizedPageShell } from '@/components/localized-page'
import { compareInvoiceNinja } from '@/i18n/compare/invoice-ninja/page'

export const Route = createFileRoute('/compare/invoice-ninja')({
    loader: () => compareInvoiceNinja.load('en'),
    component: CompareInvoiceNinjaRoute,
})

function CompareInvoiceNinjaRoute() {
    const { home, copy } = Route.useLoaderData()
    return (
        <LocalizedPageShell home={home} page={compareInvoiceNinja}>
            <CompareInvoiceNinja copy={copy} />
        </LocalizedPageShell>
    )
}
