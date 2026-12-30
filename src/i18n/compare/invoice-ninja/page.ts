import { defineLocalizedPage } from '@/i18n/pages/localized-page'

import { en } from './en'
import type { CompareInvoiceNinjaCopy } from './type'

export const compareInvoiceNinja = defineLocalizedPage<CompareInvoiceNinjaCopy>({
    path: '/compare/invoice-ninja',
    section: 'Comparisons',
    english: en,
    catalogs: import.meta.glob<{ default: CompareInvoiceNinjaCopy }>(['./??.ts', '!./en.ts']),
})
