import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'

import { CompareInvoiceNinja } from '@/components/compare-invoice-ninja'
import Footer from '@/components/footer'
import Header from '@/components/header'

export const Route = createFileRoute('/compare/invoice-ninja')({
    component: CompareInvoiceNinjaRoute,
})

function CompareInvoiceNinjaRoute() {
    return (
        <MotionConfig reducedMotion="user">
            <Header />
            <main id="main" tabIndex={-1}>
                <CompareInvoiceNinja />
            </main>
            <Footer />
        </MotionConfig>
    )
}
