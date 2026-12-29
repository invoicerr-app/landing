import { CalendarClock, ListChecks, Network, Server, Signpost } from 'lucide-react'

import { A, GuideHero, GuideSection, H3 } from '@/components/guide-parts'
import { Reveal } from '@/components/reveal'
import { links } from '@/lib/links'

// The copy was written and accepted outside this repository, with each claim checked against the
// application and the official sources: change the substance there first. Non-breaking spaces before
// French double punctuation are typography only.
const SOURCES = [
    {
        label: 'Entreprendre.Service-Public, facturation électronique (F23208)',
        href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23208',
        note: <>, vérifiée le 7 août 2026&nbsp;: calendrier, franchise en base, particuliers</>,
    },
    {
        label: 'Entreprendre.Service-Public, se mettre en conformité (F39785)',
        href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F39785',
        note: <>, vérifiée le 7 août 2026&nbsp;: ventes aux particuliers et à l'étranger, e-reporting</>,
    },
    {
        label: 'Code général des impôts, art. 289 bis',
        href: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053546660',
        note: <>&nbsp;: passage par une plateforme agréée</>,
    },
    {
        label: 'impots.gouv.fr, liste des plateformes agréées',
        href: 'https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees',
        note: <>&nbsp;: SUPER PDP et Iopole y figurent</>,
    },
]

export function LogicielOpenSourceFr() {
    return (
        <>
            <GuideHero title="Facturation électronique avec un logiciel open source">
                Invoicerr est un logiciel libre de facturation que vous pouvez héberger vous-même.
                <span className="mt-4 block">
                    Invoicerr n'est pas une plateforme agréée. Il se connecte à la vôtre&nbsp;: vous ouvrez
                    votre propre compte auprès d'elle, à ses conditions et à ses tarifs.
                </span>
            </GuideHero>

            <GuideSection icon={CalendarClock} title="Ce que la réforme demande">
                <p>
                    Depuis le 1er septembre 2026, toutes les entreprises assujetties à la TVA établies en
                    France doivent pouvoir recevoir des factures électroniques. Les PME et
                    micro-entreprises devront en émettre à partir du 1er septembre 2027.
                </p>
                <p>
                    Pour les grandes entreprises et les entreprises de taille intermédiaire, l'obligation
                    d'émettre s'applique depuis le 1er septembre 2026. La franchise en base de TVA ne
                    dispense ni de recevoir ni d'émettre.
                </p>
                <p>
                    La facture électronique concerne les ventes entre entreprises assujetties établies en
                    France. Elle passe par une plateforme agréée. Les factures adressées à un particulier
                    ou à un client établi à l'étranger n'en relèvent pas, mais certaines données de ces
                    ventes peuvent devoir être transmises à l'administration&nbsp;: c'est l'e-reporting.
                    Ne comptez pas encore sur Invoicerr pour cette transmission.
                </p>
            </GuideSection>

            <GuideSection icon={Network} title="Les plateformes raccordées">
                <H3>SUPER PDP&nbsp;: envoi, réception et statuts</H3>
                <p>
                    En bêta, Invoicerr envoie et reçoit vos factures électroniques par votre compte SUPER
                    PDP et suit leurs statuts. Ce raccordement est testé en bac à sable, pas encore en
                    production.
                </p>
                <p>
                    La réception a été essayée avec une facture envoyée à sa propre entreprise. Une
                    facture venant d'une autre société et le refus d'une facture reçue restent à tester
                    en conditions réelles.
                </p>
                <H3>Iopole&nbsp;: dépôt des factures</H3>
                <p>
                    En bêta, Invoicerr peut aussi déposer vos factures chez Iopole, avec votre compte
                    (testé en bac à sable). La réception et le suivi des statuts se font chez Iopole.
                </p>
            </GuideSection>

            <GuideSection icon={ListChecks} title="Ce qu'il vous reste à faire">
                <ol className="ml-1 list-decimal space-y-2 pl-5 marker:text-muted-foreground">
                    <li>Ouvrir un compte chez la plateforme et y faire vérifier votre entreprise.</li>
                    <li>Vous faire inscrire par elle dans l'annuaire pour recevoir vos factures.</li>
                    <li>Récupérer chez elle vos identifiants d'accès à l'API.</li>
                    <li>
                        Les saisir dans Invoicerr, dans les réglages de facturation électronique. Commencez
                        par l'environnement de test.
                    </li>
                    <li>
                        Renseigner dans le profil de votre société sa catégorie de taille et son
                        éventuelle appartenance à un groupe TVA. Tant que ces réponses manquent, Invoicerr
                        retient la première échéance, le 1er septembre 2026.
                    </li>
                </ol>
                <p>
                    Pour SUPER PDP, le{' '}
                    <A href={`${links.docs}/docs/user-guide/e-invoicing/superpdp/`}>guide de configuration</A>{' '}
                    (en anglais) détaille ces étapes.
                </p>
            </GuideSection>

            <GuideSection icon={Server} title="Si vous hébergez Invoicerr vous-même">
                <p>
                    La dernière version stable, 1.4.5c, ne contient aucun raccordement. Il faut installer
                    une <A href={`${links.github}/releases`}>préversion 26.12.0</A>, à essayer avant de lui
                    confier vos factures. Dans le guide d'installation, remplacez <code>latest</code> par
                    le numéro de cette préversion.
                </p>
                <p>
                    SUPER PDP n'accepte que les connexions venant d'adresses IP situées dans l'Union
                    européenne. Si vous hébergez Invoicerr vous-même, votre serveur doit sortir sur
                    Internet avec une adresse de l'Union européenne.
                </p>
                <p>
                    L'application tourne avec Docker, PostgreSQL et Redis. Les sauvegardes et les mises à
                    jour sont à votre charge. Une version hébergée arrive bientôt.
                </p>
                <p>
                    <A href={links.selfHost}>Guide d'installation</A>
                </p>
            </GuideSection>

            <GuideSection icon={Signpost} title="Pour aller plus loin">
                <ul className="space-y-2">
                    <li>
                        <A href="/facturation-electronique/">La réforme&nbsp;: qui est concerné, et à partir de quand</A>
                    </li>
                    <li>
                        <A href="/facturation-electronique/plateforme-agreee/">
                            Choisir sa plateforme agréée et s'y raccorder
                        </A>
                    </li>
                </ul>
            </GuideSection>

            <section className="mx-auto max-w-3xl px-5 py-12">
                <Reveal>
                    <h2 className="text-lg font-semibold tracking-tight">Sources</h2>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                        {SOURCES.map((source) => (
                            <li key={source.href}>
                                <A href={source.href}>{source.label}</A>
                                {source.note}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </section>
        </>
    )
}
