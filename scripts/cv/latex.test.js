import { describe, it, expect } from "vitest"
import { escapeLatex, escapeUrl, formatPeriod, formatPhone } from "./latex"

describe("escapeLatex", () => {
    it("escapes LaTeX special characters", () => {
        expect(escapeLatex("C# & 100% $x_1 {a} ~^\\")).toBe(
            "C\\# \\& 100\\% \\$x\\_1 \\{a\\} \\textasciitilde{}\\textasciicircum{}\\textbackslash{}"
        )
    })
})

describe("formatPhone", () => {
    it("formats a Colombian WhatsApp number", () => {
        expect(formatPhone("573194749249")).toBe("+57 319 4749249")
    })
})

describe("escapeUrl", () => {
    it("escapes what breaks a link", () => {
        expect(escapeUrl("https://example.com/a#b%20")).toBe("https://example.com/a\\#b\\%20")
    })
})

describe("formatPeriod", () => {
    it("joins start and end", () => {
        expect(formatPeriod(["2022", "2024"])).toBe("2022 -- 2024")
    })
})
