import { FileSignature, HardHat, Percent, Send, Server, SplitSquareHorizontal, Wallet } from 'lucide-react'

import { A, GuideHero, GuideSection } from '@/components/guide-parts'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { links } from '@/lib/links'

// The first use-case page, and the model for the next ones. Its copy was written and accepted outside
// this repository, with each product claim checked against the application: change the substance there
// first. Non-breaking spaces before French double punctuation and percent signs are typography only.
const SOURCES = [
    {
        label: 'BOFiP, numéro et date de la facture, § 60',
        href: 'https://bofip.impots.gouv.fr/bofip/140-PGP.html/identifiant=BOI-TVA-DECLA-30-20-20-10-20131018',
    },
    {
        label: 'BOFiP, travaux dans les logements',
        href: 'https://bofip.impots.gouv.fr/bofip/1742-PGP.html',
    },
    { label: 'Entreprendre.Service-Public, facturation', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23208' },
    { label: 'Entreprendre.Service-Public, documents commerciaux', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F37371' },
]

export function FacturationArtisanFr() {
    return (
        <>
            <GuideHero
                title="Devis et factures pour artisans, sur votre propre serveur"
                actions={
                    <>
                        <Button size="lg" asChild className="h-11 px-6 text-base active:scale-[0.98]">
                            <a href={links.selfHost}>Installer avec Docker</a>
                        </Button>
                        <Button size="lg" variant="outline" asChild className="h-11 px-6 text-base active:scale-[0.98]">
                            <a href={links.demo}>Voir la démo</a>
                        </Button>
                    </>
                }
            >
                Invoicerr est un logiciel libre (AGPL-3.0) de devis et de facturation. Vous l'installez sur
                votre serveur, gratuitement, et vos clients comme vos factures restent chez vous. Il faut
                savoir lancer une application avec Docker, ou avoir quelqu'un qui s'en charge pour vous.
            </GuideHero>

            <GuideSection icon={FileSignature} title="Faire signer le devis">
                <p>
                    Chaque ligne du devis a sa quantité, son unité, son prix, sa remise et son taux de TVA.
                    Les prestations et les fournitures qui reviennent souvent se rangent dans un catalogue
                    d'articles.
                </p>
                <p>
                    Votre client reçoit un lien par e-mail et signe en ligne avec un code à usage unique, sans
                    créer de compte. S'il a signé sur papier, vous marquez le devis comme accepté et vous
                    joignez le scan.
                </p>
            </GuideSection>

            <GuideSection icon={SplitSquareHorizontal} title="Demander un acompte, puis le solde">
                <p>
                    Depuis le devis, vous répartissez le montant en plusieurs factures, par exemple 30&nbsp;% à
                    la commande et 70&nbsp;% à la fin des travaux. Invoicerr les crée en brouillon, chacune
                    avec son échéance. Vous relisez le libellé et vous validez chaque facture le moment venu.
                </p>
                <p>
                    La facture de solde doit faire référence aux factures d'acompte. Invoicerr ne reporte pas
                    leur numéro&nbsp;: ajoutez-le dans les notes avant de valider.
                </p>
                <p>
                    Cette répartition demande un devis à un seul taux de TVA. Si le vôtre mélange plusieurs
                    taux, vous pouvez demander un acompte, choisir son taux, puis établir la facture de solde
                    à la main.
                </p>
            </GuideSection>

            <GuideSection icon={Percent} title="La TVA et les mentions">
                <p>
                    Les taux français de 20, 10, 5,5 et 2,1&nbsp;% se choisissent ligne par ligne. En
                    franchise en base, vous activez l'exonération&nbsp;: les lignes passent à 0&nbsp;% et la
                    mention «&nbsp;TVA non applicable, art.&nbsp;293&nbsp;B du CGI&nbsp;» s'imprime.
                </p>
                <p>
                    Pour des travaux à taux réduit dans un logement achevé depuis plus de deux ans, le client
                    certifie sur le devis ou la facture que les conditions sont remplies. Invoicerr n'ajoute
                    pas cette mention, écrivez-la dans les notes.
                </p>
                <p>
                    Si votre métier est soumis à l'assurance décennale, joignez l'attestation de votre
                    assureur à vos devis et à vos factures. Si une autre assurance professionnelle est
                    obligatoire, indiquez-y cette assurance, les coordonnées de l'assureur ou du garant et la
                    couverture géographique, dans un champ personnalisé ou dans les notes.
                </p>
            </GuideSection>

            <GuideSection icon={Send} title="La facture électronique">
                <p>
                    Depuis le 1er septembre 2026, les entreprises assujetties à la TVA doivent pouvoir
                    recevoir des factures électroniques. Les PME et les micro-entreprises devront en émettre à
                    partir du 1er septembre 2027, franchise en base comprise.
                </p>
                <p>
                    Invoicerr n'est pas une plateforme agréée. Vous ouvrez votre propre compte chez SUPER PDP
                    ou Iopole, à leurs conditions et à leurs tarifs, et vous saisissez vos identifiants dans
                    les réglages. Ces raccordements sont en bêta, testés en bac à sable, pas encore en
                    production. Avec Iopole, la réception et le suivi des statuts se font chez Iopole. La
                    facture destinée à un professionnel français part alors par cette plateforme quand vous la
                    validez. Les factures d'acompte et de solde partent aussi par la plateforme, mais
                    Invoicerr ne les identifie pas encore comme telles dans le fichier transmis.
                </p>
                <p>
                    Déclarez aussi la taille de votre entreprise et votre éventuelle appartenance à un groupe
                    TVA. Tant que ces réponses manquent, Invoicerr applique le calendrier des grandes
                    entreprises et exige déjà une plateforme.
                </p>
                <p>
                    Les factures aux particuliers ne sont en principe pas des factures électroniques au sens
                    de la réforme. Certaines de leurs données peuvent devoir être transmises à
                    l'administration, à partir du 1er septembre 2027 pour les PME et les
                    micro-entreprises&nbsp;: ne comptez pas sur Invoicerr pour cette transmission aujourd'hui.
                </p>
                <p>
                    <A href="/facturation-electronique/">Comprendre la réforme</A>
                    <span aria-hidden="true"> · </span>
                    <A href="/facturation-electronique/plateforme-agreee/">Choisir sa plateforme agréée</A>
                </p>
            </GuideSection>

            <GuideSection icon={Wallet} title="Suivre les paiements">
                <p>
                    Un client paie en deux fois&nbsp;? Vous enregistrez chaque versement et la facture reste
                    partiellement payée jusqu'au dernier. Les factures en retard sont signalées dans la liste,
                    et des relances automatiques peuvent partir pour les factures envoyées avec Invoicerr.
                </p>
            </GuideSection>

            <GuideSection icon={HardHat} title="Pour les chantiers suivis à l'avancement">
                <p>
                    Invoicerr ne gère ni les situations de travaux à l'avancement ni la retenue de garantie.
                    Si vos marchés en demandent, prenez un logiciel spécialisé dans le bâtiment.
                </p>
            </GuideSection>

            <GuideSection icon={Server} title="Installer Invoicerr">
                <p>
                    La version auto-hébergée est gratuite. Elle tourne avec Docker, PostgreSQL et Redis&nbsp;;
                    les sauvegardes et les mises à jour sont à votre charge. Une version hébergée arrive
                    bientôt.
                </p>
                <p>
                    <A href={links.selfHost}>Guide d'installation</A>
                </p>
            </GuideSection>

            <section className="mx-auto max-w-3xl px-5 py-12">
                <Reveal>
                    <h2 className="text-lg font-semibold tracking-tight">Sources</h2>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                        {SOURCES.map((source) => (
                            <li key={source.href}>
                                <A href={source.href}>{source.label}</A>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </section>
        </>
    )
}
