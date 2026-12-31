/**
 * build-role-cvs.js
 * ------------------------------------------------------------------
 *   npm run cv:roles                    -> every role, in English and Spanish
 *   npm run cv:roles -- frontend qa     -> only those roles
 *   npm run cv:roles -- --out=C:\folder -> another destination
 *
 * Writes <Desktop>/CVs/<Role>/<Name>_CV_<Role>_<EN|ES>.pdf. The content of
 * each role is in scripts/cv/roles.js.
 * ------------------------------------------------------------------
 */
import { existsSync } from "node:fs"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import { compileTexToPdf } from "./cv/compilePdf.js"
import { loadData } from "./cv/loadData.js"
import { renderRoleCv } from "./cv/renderRoleCv.js"
import { resolveRole, roles } from "./cv/roles.js"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const args = process.argv.slice(2)
const outArg = args.find((arg) => arg.startsWith("--out="))?.slice("--out=".length)
const requested = args.filter((arg) => !arg.startsWith("--"))

// OneDrive moves the desktop, and its folder name depends on the Windows language
const findDesktop = () =>
    ["OneDrive/Escritorio", "OneDrive/Desktop", "Desktop", "Escritorio"].map((dir) => path.join(os.homedir(), dir)).find((dir) => existsSync(dir)) ||
    os.homedir()

const outDir = outArg ? path.resolve(outArg) : path.join(findDesktop(), "CVs")

const workDir = await mkdtemp(path.join(os.tmpdir(), "cv-roles-"))
try {
    const unknown = requested.filter((id) => !roles[id])
    if (unknown.length) throw new Error(`Unknown role: ${unknown.join(", ")}. Available: ${Object.keys(roles).join(", ")}`)

    const data = await loadData(root)
    for (const id of requested.length ? requested : Object.keys(roles)) {
        const { folder } = roles[id]
        await mkdir(path.join(outDir, folder), { recursive: true })
        for (const lang of ["en", "es"]) {
            const texFile = path.join(workDir, `${id}-${lang}.tex`)
            const pdfFile = path.join(outDir, folder, `Christopher_Aponte_CV_${folder.replace(/\W+/g, "_")}_${lang.toUpperCase()}.pdf`)
            await writeFile(texFile, renderRoleCv(resolveRole(id, data, lang), data, lang), "utf8")
            await compileTexToPdf(texFile, pdfFile)
            console.log(`✔ ${path.relative(outDir, pdfFile)}`)
        }
    }
    console.log(`\nDone: ${outDir}`)
} catch (error) {
    console.error(`✖ ${error.message}`)
    process.exitCode = 1
} finally {
    await rm(workDir, { recursive: true, force: true })
}
