import { type HomeLocale, loadHomeLocale } from '@/i18n/home/context'
import { DEFAULT_HOME_LANGUAGE, HOME_LANGUAGES, type HomeLanguage, homePath, isHomeLanguage } from '@/i18n/home/languages'

// A content page written in several of the home page's languages, at "/<path>/" in English and
// "/<code>/<path>/" otherwise. A language exists once its catalog file does: nothing else lists it,
// so routes, hreflang, the sitemap and the footer switcher all follow from the files.

/** What every catalog must carry besides the page's own text. */
export interface LocalizedCopy {
    meta: {
        /** The <title>, and og:title / twitter:title. */
        title: string
        description: string
        /** The WebPage and breadcrumb name in the JSON-LD. */
        name: string
        /** Link text on /sitemap/. */
        label: string
    }
}

interface Definition<Copy extends LocalizedCopy> {
    /** Pathname in English, without a trailing slash. */
    path: string
    /** The heading it is listed under on /sitemap/. */
    section: string
    english: Copy
    /** `import.meta.glob(['./??.ts', '!./en.ts'])` from the page's catalog folder. */
    catalogs: Record<string, () => Promise<{ default: Copy }>>
}

export function defineLocalizedPage<Copy extends LocalizedCopy>({ path, section, english, catalogs }: Definition<Copy>) {
    const languages = HOME_LANGUAGES.filter((language) => language === DEFAULT_HOME_LANGUAGE || `./${language}.ts` in catalogs)
    const has = (value: unknown): value is HomeLanguage => isHomeLanguage(value) && languages.includes(value)

    return {
        path,
        section,
        english,
        languages,
        has,
        /** The page in `language`, with its trailing slash. */
        pathFor: (language: HomeLanguage) => `${homePath(language)}${path.slice(1)}/`,
        /** The text, and the home locale the header and footer are written in. */
        async load(language: HomeLanguage): Promise<{ home: HomeLocale; copy: Copy }> {
            const home = await loadHomeLocale(language)
            const copy = language === DEFAULT_HOME_LANGUAGE ? english : (await catalogs[`./${language}.ts`]()).default
            return { home, copy }
        },
    }
}

export type LocalizedPage = ReturnType<typeof defineLocalizedPage<LocalizedCopy>>
