import { MotionConfig } from 'motion/react'

import Footer from '@/components/footer'
import Header from '@/components/header'
import { HomeLocaleProvider, type HomeLocale } from '@/i18n/home/context'
import type { LocalizedPage } from '@/i18n/pages/localized-page'

/** The frame of a translated content page: header and footer in the page's language. */
export function LocalizedPageShell({ home, page, children }: { home: HomeLocale; page: Pick<LocalizedPage, 'has' | 'pathFor'>; children: React.ReactNode }) {
    return (
        <HomeLocaleProvider value={home}>
            <MotionConfig reducedMotion="user">
                <Header />
                <main id="main" tabIndex={-1}>
                    {children}
                </main>
                <Footer languagePath={(language) => (page.has(language) ? page.pathFor(language) : language === 'en' ? '/' : `/${language}/`)} />
            </MotionConfig>
        </HomeLocaleProvider>
    )
}
