/**
 * content.js
 * ------------------------------------------------------------------
 * Content of the site in each language:
 *   /     -> English, straight from data.js
 *   /es/  -> Spanish: data.js with the texts of i18n/es.js on top
 * Components read it with useContent(); edit data.js and i18n/es.js.
 * ------------------------------------------------------------------
 */
import * as data from "./data"
import * as es from "./i18n/es"
import { localize, localizeByName, localizeProjects } from "./i18n/localize"

export const buildContent = (lang) => {
    if (lang !== "es") return { ...data, areaLabel: (area) => area }

    const contact = localize(data.contact, es.contact)
    const languages = localize(data.languages, es.languages)
    const ui = localize(data.ui, es.ui)

    return {
        ...data,
        profile: localize(data.profile, es.profile),
        contact,
        whatsappHref: data.buildWhatsappHref(contact),
        ui,
        experience: localize(data.experience, es.experience),
        softSkills: localizeByName(data.softSkills, es.softSkills),
        languages,
        portfolioLanguages: languages.filter((l) => l.showInPortfolio !== false),
        projects: localizeProjects(data.projects, es.projects),
        areaLabel: (area) => es.skillAreas[area] || area
    }
}

/** Language of the HTML that was loaded (<html lang>). */
export const pageLang = typeof document !== "undefined" && document.documentElement.lang === "es" ? "es" : "en"

/** Both languages, ready to switch without reloading (see context/LanguageContext.jsx). */
export const CONTENT = { en: buildContent("en"), es: buildContent("es") }
