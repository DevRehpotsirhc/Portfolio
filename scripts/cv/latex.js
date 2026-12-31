/** LaTeX helpers of the CV template (renderRoleCv.js). */

const LATEX_SPECIALS = {
    "\\": "\\textbackslash{}",
    "&": "\\&",
    "%": "\\%",
    "$": "\\$",
    "#": "\\#",
    "_": "\\_",
    "{": "\\{",
    "}": "\\}",
    "~": "\\textasciitilde{}",
    "^": "\\textasciicircum{}"
}

/** Escapes LaTeX special characters in plain text. */
export const escapeLatex = (value) => String(value).replace(/[\\&%$#_{}~^]/g, (char) => LATEX_SPECIALS[char])

/** Escapes the characters that break \url / \href arguments. */
export const escapeUrl = (value) => String(value).replace(/[%#]/g, (char) => `\\${char}`)

/** ["August 2024", "July 2026"] -> "August 2024 -- July 2026" */
export const formatPeriod = (period) => (Array.isArray(period) ? period : [period]).map(escapeLatex).join(" -- ")

/** "573194749249" -> "+57 319 4749249" (country code + 3-digit prefix + number) */
export const formatPhone = (digits) => {
    const clean = String(digits).replace(/\D/g, "")
    return `+${clean.slice(0, 2)} ${clean.slice(2, 5)} ${clean.slice(5)}`
}

/** itemize environment; `separator` goes between items (blank line for multi-line items). */
export const itemize = (items, separator = "\n") =>
    `\\begin{itemize}\n${items.map((item) => `    \\item ${item}`).join(separator)}\n\\end{itemize}`
