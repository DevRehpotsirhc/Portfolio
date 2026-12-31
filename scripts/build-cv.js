/**
 * build-cv.js
 * ------------------------------------------------------------------
 *   npm run cv       -> generates public/main.tex (English) and compiles
 *                       it to public/main.pdf
 *   npm run cv-pdf   -> same, then replaces the PDFs downloaded from the
 *                       site: English (/) and Spanish (/es/)
 *
 * Both are the same CV, the SITE_ROLE of scripts/cv/roles.js, so they
 * always say the same thing in each language.
 *
 * The CVs per role (npm run cv:roles) live in build-role-cvs.js.
 * ------------------------------------------------------------------
 */
import { copyFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { compileTexToPdf } from "./cv/compilePdf.js"
import { loadData } from "./cv/loadData.js"
import { renderRoleCv } from "./cv/renderRoleCv.js"
import { resolveRole } from "./cv/roles.js"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const texFile = path.join(root, "public", "main.tex")
const localPdf = path.join(root, "public", "main.pdf")
// Must match the imports in src/hooks/useDownloadCV.js
const sitePdf = path.join(root, "src", "assets", "CV - Christopher Aponte.pdf")
const siteSpanishPdf = path.join(root, "src", "assets", "CV - Christopher Aponte (ES).pdf")

const SITE_ROLE = "fullstack"

const publish = process.argv.includes("--publish")
const rel = (file) => path.relative(root, file)

const renderSiteCv = (data, lang) => renderRoleCv(resolveRole(SITE_ROLE, data, lang), data, lang)

const buildSpanishPdf = async (data) => {
    const workDir = await mkdtemp(path.join(os.tmpdir(), "cv-es-"))
    try {
        const source = path.join(workDir, "cv-es.tex")
        await writeFile(source, renderSiteCv(data, "es"), "utf8")
        await compileTexToPdf(source, siteSpanishPdf)
    } finally {
        await rm(workDir, { recursive: true, force: true })
    }
}

try {
    const data = await loadData(root)

    // 1. LaTeX source (CRLF, like the rest of the repo on Windows)
    const tex = renderSiteCv(data, "en").replace(/\r?\n/g, "\r\n")
    const previous = await readFile(texFile, "utf8").catch(() => null)
    if (previous === tex) {
        console.log(`✔ ${rel(texFile)} already up to date`)
    } else {
        await writeFile(texFile, tex, "utf8")
        console.log(`✔ ${rel(texFile)} updated (${tex.split("\r\n").length} lines)`)
    }

    // 2. Local PDF next to main.tex
    const engine = await compileTexToPdf(texFile, localPdf)
    console.log(`✔ ${rel(localPdf)} compiled with ${engine}`)

    // 3. PDFs served by the "Download CV" button, one per language
    if (publish) {
        await copyFile(localPdf, sitePdf)
        console.log(`✔ ${rel(sitePdf)} replaced`)
        await buildSpanishPdf(data)
        console.log(`✔ ${rel(siteSpanishPdf)} replaced`)
        console.log("Rebuild/deploy the site to publish them")
    }
} catch (error) {
    console.error(`✖ ${error.message}`)
    process.exitCode = 1
}
