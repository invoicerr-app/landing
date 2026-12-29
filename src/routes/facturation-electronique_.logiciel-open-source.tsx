import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'

import { HomeLocaleProvider, loadHomeLocale } from '@/i18n/home/context'
import { LogicielOpenSourceFr } from '@/components/logiciel-open-source-fr'
import Footer from '@/components/footer'
import { GuideLinks } from '@/components/guide-links'
import Header from '@/components/header'

export const Route = createFileRoute('/facturation-electronique_/logiciel-open-source')({
    // The header and the footer in the page's language, like the page itself.
    loader: () => loadHomeLocale('fr'),
    component: LogicielOpenSourceRoute,
})

function LogicielOpenSourceRoute() {
    return (
        <HomeLocaleProvider value={Route.useLoaderData()}>
            <MotionConfig reducedMotion="user">
                <Header />
                <main id="main" tabIndex={-1} lang="fr">
                    <LogicielOpenSourceFr />
                    <GuideLinks current="/facturation-electronique/logiciel-open-source" />
                </main>
                <Footer />
            </MotionConfig>
        </HomeLocaleProvider>
    )
}
