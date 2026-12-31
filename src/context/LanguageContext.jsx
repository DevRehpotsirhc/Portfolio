import { useCallback, useEffect, useMemo, useState } from "react"
import { flushSync } from "react-dom"
import { CONTENT, pageLang } from "../content"
import { LanguageContext } from "../hooks/useContent"
import { prefersReducedMotion } from "../hooks/useReducedMotion"

const langOfUrl = () => (/^\/es(\/|$)/.test(window.location.pathname) ? "es" : "en")

/** Keeps the document in line with what a full load of the other page would give. */
const updateDocument = (lang) => {
    document.documentElement.lang = lang
    document.title = CONTENT[lang].ui.pageTitle
    const canonical = document.querySelector('link[rel="canonical"]')
    const alternate = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`)
    if (canonical && alternate) canonical.href = alternate.href
}

/** Switches the whole site between / (English) and /es/ (Spanish) without reloading. */
export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(pageLang)

    /** Resolves when the texts have changed (the fade may still be running). */
    const show = useCallback((next) => {
        const commit = () => {
            flushSync(() => setLang(next))
            updateDocument(next)
        }

        if (!document.startViewTransition || prefersReducedMotion()) {
            commit()
            return Promise.resolve()
        }

        // The new page fades in over the old one, which stays still below: no flash in between
        const root = document.documentElement
        root.classList.add("switching-language")
        const transition = document.startViewTransition(commit)
        transition.finished.finally(() => root.classList.remove("switching-language"))
        transition.ready
            .then(() => {
                root.animate(
                    { opacity: [0, 1] },
                    { duration: 350, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
                )
            })
            .catch(() => {})
        return transition.updateCallbackDone
    }, [])

    const switchLanguage = useCallback((next, href) => {
        window.history.pushState(null, "", href)
        return show(next)
    }, [show])

    // Back / forward buttons
    useEffect(() => {
        const onPopState = () => {
            const next = langOfUrl()
            if (next !== document.documentElement.lang) show(next)
        }
        window.addEventListener("popstate", onPopState)
        return () => window.removeEventListener("popstate", onPopState)
    }, [show])

    const value = useMemo(() => ({ lang, content: CONTENT[lang], switchLanguage }), [lang, switchLanguage])

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
