import type { CompareInvoiceNinjaCopy } from './type'

const copy: CompareInvoiceNinjaCopy = {
    meta: {
        title: 'Alternative à Invoice Ninja : Invoicerr vs Invoice Ninja',
        description: 'Invoicerr vs Invoice Ninja : licence, hébergement, prix, facture électronique, fonctions. Six points forts de chaque côté, tout sourcé et daté.',
        name: 'Invoicerr vs Invoice Ninja',
        label: 'Invoicerr vs Invoice Ninja',
    },
    title: 'Invoicerr vs Invoice Ninja',
    intro: "Vous cherchez une alternative à Invoice Ninja ? Voici ce que chacun fait mieux que l'autre. Nous éditons Invoicerr, lisez donc cette page en le sachant. Chaque fait renvoie à sa source et a été vérifié le {date}. Nous n'avons pas testé Invoice Ninja nous-mêmes : ce que nous en disons vient de son site web et de son dépôt.",
    short: {
        heading: 'En bref',
        ninjaHeading: 'Choisissez Invoice Ninja si',
        ninja: [
            "vous voulez un service hébergé auquel vous pouvez vous inscrire dès aujourd'hui ;",
            'vous voulez des applications natives pour ordinateur et mobile ;',
            'il vous faut une passerelle de paiement autre que Stripe, PayPal ou Mollie ;',
            "vous préférez une version stable, avec une grande communauté d'utilisateurs.",
        ],
        invoicerrHeading: 'Choisissez Invoicerr si',
        invoicerr: [
            "vous voulez une licence open source approuvée par l'OSI (AGPL-3.0) ;",
            'vous hébergez vous-même et voulez toutes les fonctions sans acheter de licence ;',
            'vous gérez aussi vos achats : bons de commande, bons de réception, factures reçues ;',
            'utiliser une version bêta ne vous gêne pas.',
        ],
    },
    table: {
        heading: 'Côte à côte',
        columns: [
            'Invoicerr 26.12 (bêta)',
            'Invoice Ninja 5',
        ],
        rows: {
            license: {
                label: 'Licence',
                invoicerr: '{license}AGPL-3.0{/license}',
                ninja: '{ninjaLicense}Elastic License{/ninjaLicense}, code source disponible',
            },
            selfHostedPrice: {
                label: 'Prix en auto-hébergement',
                invoicerr: 'Gratuit',
                ninja: '{ninjaReadme}Gratuit ; licence marque blanche à 40 $ par an pour retirer la marque Invoice Ninja{/ninjaReadme}',
            },
            hostedPlans: {
                label: 'Offres hébergées',
                invoicerr: "Pas encore ouvertes ({waitlist}liste d'attente{/waitlist})",
                ninja: "{ninjaPricing}Gratuit jusqu'à 5 clients ; Pro à 14 $/mois ou 140 $/an ; Enterprise à partir de 18 $/mois{/ninjaPricing}",
            },
            quotes: {
                label: 'Devis avec signature électronique, factures récurrentes, portail client',
                invoicerr: '{whatYouGet}Oui{/whatYouGet}',
                ninja: '{ninjaFeatures}Oui{/ninjaFeatures}',
            },
            time: {
                label: 'Suivi du temps et dépenses',
                invoicerr: '{whatYouGet}Oui{/whatYouGet}',
                ninja: '{ninjaFeatures}Oui{/ninjaFeatures}',
            },
            payments: {
                label: 'Paiements en ligne',
                invoicerr: '{payments}Stripe, PayPal, Mollie{/payments}',
                ninja: "{ninjaFeatures}Stripe, PayPal, Square, GoCardless, Authorize.net, Mollie et d'autres{/ninjaFeatures}",
            },
            apps: {
                label: 'Applications',
                invoicerr: '{whatYouGet}Web, installable en PWA{/whatYouGet}',
                ninja: '{ninjaPricing}Web, macOS, Windows, Linux, iOS, Android{/ninjaPricing}',
            },
            formats: {
                label: 'Formats de facture électronique',
                invoicerr: '{whatYouGet}Factur-X, UBL, CII, XRechnung, Peppol BIS, FatturaPA, FA(3){/whatYouGet}',
                ninja: "{ninjaEinvoicing}Peppol BIS (UBL), XRechnung, ZUGFeRD, Facturae, EN 16931 ; fichiers FatturaPA (transmission au SdI pas encore active). En hébergé : inclus dans l'offre Enterprise{/ninjaEinvoicing}",
            },
            peppol: {
                label: 'Réseau Peppol',
                invoicerr: "Crée les fichiers. L'envoi nécessite un compte chez un point d'accès tiers et n'est testé qu'en bac à sable. La réception par Peppol n'est pas proposée.",
                ninja: '{ninjaEinvoicing}Envoi et réception. En hébergé : offre Enterprise, 250 crédits inclus. En auto-hébergement : licence marque blanche et crédits payants{/ninjaEinvoicing}',
            },
            bank: {
                label: 'Transactions bancaires',
                invoicerr: '{bank}Import de relevés CSV et OFX avec rapprochement{/bank}',
                ninja: '{ninjaPricing}Synchronisation bancaire directe (offre hébergée Enterprise){/ninjaPricing}',
            },
            api: {
                label: 'API REST',
                invoicerr: '{api}Oui{/api}',
                ninja: "{ninjaPricing}Oui (en hébergé : à partir de l'offre Pro){/ninjaPricing}",
            },
            mcp: {
                label: 'Serveur MCP pour assistants IA',
                invoicerr: '{mcp}Oui{/mcp}',
                ninja: '{ninjaMcp}Oui, à activer{/ninjaMcp}',
            },
        },
    },
    ninjaStronger: {
        heading: "Ce qu'Invoice Ninja fait mieux",
        points: [
            '{b}Mature et très utilisé.{/b} Des versions stables, et {ninjaRepo}environ 10 800 étoiles sur GitHub{/ninjaRepo} contre environ 740 pour Invoicerr.',
            "{b}Service hébergé disponible dès maintenant{/b}, avec une {ninjaPricing}offre gratuite jusqu'à 5 clients{/ninjaPricing}.",
            '{b}{ninjaPricing}Applications natives{/ninjaPricing}{/b} pour macOS, Windows, Linux, iOS et Android.',
            '{b}{ninjaFeatures}Bien plus de passerelles de paiement{/ninjaFeatures}{/b}, dont Square, GoCardless et Authorize.net.',
            "{b}{ninjaEinvoicing}Envoi et réception par Peppol{/ninjaEinvoicing}{/b} dans 37 pays et plus, avec l'offre hébergée Enterprise (250 crédits inclus) ou en auto-hébergement avec une licence marque blanche et des crédits payants.",
            "{b}{ninjaPricing}Connecté à vos autres outils{/ninjaPricing}{/b} : Zapier, Make et n8n (à partir de l'offre Pro), synchronisation bancaire (Enterprise).",
        ],
    },
    invoicerrStronger: {
        heading: "Ce qu'Invoicerr fait mieux",
        points: [
            "{b}{license}AGPL-3.0{/license}{/b}, une licence open source approuvée par l'OSI.",
            '{b}{selfHostingBilling}Ni abonnement ni frais de licence en auto-hébergement{/selfHostingBilling}{/b}.',
            "{b}{whatYouGet}Le format polonais FA(3){/whatYouGet}{/b} est intégré. La {ninjaEinvoicing}page sur la facturation électronique{/ninjaEinvoicing} d'Invoice Ninja ne le mentionne pas et indique couvrir la Pologne via Peppol, sans connexion directe à KSeF.",
            '{b}{whatYouGet}Les achats au même endroit{/whatYouGet}{/b} : bons de commande, bons de réception et factures reçues lues par OCR, que vous validez.',
            '{b}{whatYouGet}Archivage et sauvegardes{/whatYouGet}{/b} : une archive légale pour chaque document émis, avec la durée de conservation du pays, et des sauvegardes planifiées et chiffrées.',
            '{b}{whatYouGet}Authentification unique et plusieurs entreprises{/whatYouGet}{/b} : OpenID Connect, rôles et multi-entreprise sur votre propre serveur.',
        ],
    },
    switching: {
        heading: "À savoir avant de changer d'outil",
        points: [
            "Invoicerr 26.12 est une bêta. La version marquée « Latest » sur GitHub appartient encore à l'ancienne branche 1.x : choisissez donc la version 26.12 la plus récente sur la {releases}page des versions{/releases}.",
            "Il n'existe pas d'import en un clic depuis Invoice Ninja. Vous pouvez {importDocs}importer vos anciennes factures à partir de fichiers CSV, Factur-X, UBL ou CII et poursuivre votre numérotation{/importDocs}.",
            'Le portail client et la page de signature affichent une petite mention « Propulsé par Invoicerr », et aucun réglage ne permet de la retirer.',
        ],
        cta: "{docker}Auto-hébergez Invoicerr avec Docker{/docker} · {waitlist}Rejoignez la liste d'attente du cloud{/waitlist}",
    },
    trademark: "Invoice Ninja est une marque de son propriétaire. Invoicerr n'y est pas affilié. Une erreur ou une information périmée ? {issues}Signalez-la sur GitHub{/issues}.",
}

export default copy
