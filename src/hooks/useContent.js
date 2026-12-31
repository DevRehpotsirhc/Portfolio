import { createContext, useContext } from "react"
import { CONTENT, pageLang } from "../content"

// Without a provider (stories, tests) the content is that of the page language
export const LanguageContext = createContext({ lang: pageLang, content: CONTENT[pageLang], switchLanguage: null })

/** Texts and data of the site in the current language. */
export const useContent = () => useContext(LanguageContext).content

/** { lang, switchLanguage } */
export const useLanguage = () => useContext(LanguageContext)
