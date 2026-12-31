import { describe, it, expect } from "vitest"
import * as data from "../../src/data"
import { renderRoleCv } from "./renderRoleCv"
import { resolveRole, roles } from "./roles"

describe.each(Object.keys(roles))("role %s", (id) => {
    it.each(["en", "es"])("renders in %s without missing texts", (lang) => {
        const tex = renderRoleCv(resolveRole(id, data, lang), data, lang)
        expect(tex.trimEnd().endsWith("\\end{document}")).toBe(true)
        expect(tex).not.toMatch(/undefined|\[object/)
    })

    it("has a Spanish text for every bullet", () => {
        const [en, es] = ["en", "es"].map((lang) => resolveRole(id, data, lang))
        en.experience.forEach((job, i) => job.bullets.forEach((bullet, j) => expect(es.experience[i].bullets[j]).not.toBe(bullet)))
        expect(es.summary).not.toBe(en.summary)
    })
})
