// The words of each line (hints, channel details) are in the home page's copy, src/i18n/home/,
// keyed by these codes. Read from the app's own country catalogues (backend/src/modules/documents/*/data/<country>.json) on
// 2026-09-17. A row is only listed when the catalogue holds it: the uneven shape is the point.
export interface CountryFacts {
    code: 'FR' | 'DE' | 'IT' | 'PL' | 'PT'
    name: string
    /** The language of the identifiers' names (N° TVA intracommunautaire, USt-IdNr.), for lang="". */
    lang: 'fr' | 'de' | 'it' | 'pl' | 'pt'
    identifiers: { label: string; required?: boolean; hint?: 'siren' | 'ustid' }[]
    vatRates: number[]
    format?: string
    channel: { name: string; detail: string }
    retention?: { years: number; source: string }
}

export const countries: CountryFacts[] = [
    {
        code: 'FR',
        lang: 'fr',
        name: 'France',
        identifiers: [
            { label: 'SIREN / SIRET', required: true, hint: 'siren' },
            { label: 'N° TVA intracommunautaire' },
        ],
        vatRates: [20, 10, 5.5, 2.1, 0],
        format: 'Factur-X',
        channel: { name: 'PDP', detail: 'In beta: SUPER PDP or Iopole, approved platforms, with your own account; Chorus Pro for public buyers.' },
        retention: { years: 10, source: 'C. com. art. L123-22' },
    },
    {
        code: 'DE',
        lang: 'de',
        name: 'Germany',
        identifiers: [{ label: 'USt-IdNr.', hint: 'ustid' }, { label: 'Handelsregisternummer' }],
        vatRates: [19, 7, 0],
        format: 'XRechnung',
        channel: { name: 'E-mail', detail: 'PDF with the e-invoice XML attached.' },
        retention: { years: 8, source: 'UStG § 14b' },
    },
    {
        code: 'IT',
        lang: 'it',
        name: 'Italy',
        identifiers: [{ label: 'Partita IVA' }, { label: 'Codice Fiscale' }, { label: 'Codice Destinatario (SdI)' }],
        vatRates: [22, 10, 5, 4, 0],
        format: 'FatturaPA',
        channel: { name: 'SdI', detail: 'In beta: national clearance, reached by certified e-mail (PEC). Sending not yet tested.' },
    },
    {
        code: 'PL',
        lang: 'pl',
        name: 'Poland',
        identifiers: [{ label: 'NIP' }],
        vatRates: [23, 8, 5, 0],
        format: 'FA(3)',
        channel: { name: 'KSeF', detail: 'In beta: national clearance; the tax office returns the invoice number.' },
        retention: { years: 5, source: 'Ustawa o VAT art. 112' },
    },
    {
        code: 'PT',
        lang: 'pt',
        name: 'Portugal',
        identifiers: [{ label: 'NIF / NIPC', required: true }, { label: 'NIF para efeitos de IVA' }],
        vatRates: [23, 13, 6, 0],
        channel: { name: 'E-mail', detail: 'PDF with the e-invoice XML attached.' },
        retention: { years: 10, source: 'CIVA art. 52.º' },
    },
]
