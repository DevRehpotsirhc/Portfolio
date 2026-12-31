import { describe, it, expect } from "vitest"
import { readFileSync } from "node:fs"
import * as data from "./data"
import * as es from "./i18n/es"
import { buildContent } from "./content"

const spanish = buildContent("es")
const KEYS = ["profile", "contact", "ui", "experience", "softSkills", "portfolioLanguages", "projects"]

/** Multi-word texts in document order; links, styles, technologies and the CV block do not need translation. */
const SAME_IN_BOTH = [data.profile.name, "Hugging Face"]

const texts = (value, key = "") => {
    if (["href", "years", "cvPeriod", "stack", "technologies", "iconClassName", "icon", "collections", "flag", "image", "company", "languageLink"].includes(key)) return []
    if (typeof value === "string") return value.includes(" ") ? [value] : []
    if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => texts(v, k))
    return []
}

describe("Spanish content", () => {
    it.each(KEYS)("%s has no text left in English", (key) => {
        const english = new Set(texts(data[key]))
        const same = texts(spanish[key]).filter((text) => english.has(text) && !SAME_IN_BOTH.includes(text))
        expect(same).toEqual([])
    })

    it("projects keep their images, icons and number of slides", () => {
        const [en, translated] = [data.projects, spanish.projects].map(Object.values)
        translated.forEach((project, i) => {
            expect(Object.keys(project.slides)).toEqual(Object.keys(en[i].slides))
            expect(project.highlights.map((h) => h.icon)).toEqual(en[i].highlights.map((h) => h.icon))
        })
    })

    it("translations only point to existing projects, soft skills and categories", () => {
        for (const [translated, source] of [[es.projects, data.projects], [es.softSkills, data.softSkills], [es.skillAreas, data.technicalSkills]]) {
            expect(Object.keys(translated).filter((key) => !(key in source))).toEqual([])
        }
    })

    it("English content is data.js untouched", () => {
        expect(buildContent("en").ui).toBe(data.ui)
    })
})

describe.each([["index.html", "en", "/"], ["es/index.html", "es", "/es/"]])("%s", (file, lang, url) => {
    const html = readFileSync(new URL(`../${file}`, import.meta.url), "utf8")

    it("declares its language, canonical and both alternates", () => {
        expect(html).toContain(`<html lang="${lang}">`)
        expect(html).toContain(`<link rel="canonical" href="https://christopher.it.com${url}" />`)
        for (const [code, href] of [["en", "/"], ["es", "/es/"], ["x-default", "/"]]) {
            expect(html).toContain(`<link rel="alternate" hreflang="${code}" href="https://christopher.it.com${href}" />`)
        }
    })

    it("has the title used when switching language without reloading", () => {
        const title = html.match(/<title[^>]*>(.*?)<\/title>/)[1].replace("&amp;", "&")
        expect(title).toBe(buildContent(lang).ui.pageTitle)
    })

    it("has valid structured data", () => {
        const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
        expect(JSON.parse(json)["@graph"]).toHaveLength(3)
    })
})
