import { extraStackAreas, technicalSkills } from "./data"

const FALLBACK_AREA = "Others"

/** { area: [{ name, icon, light, dark, keepOriginalColors }] }, built from technicalSkills in data.js. */
export const techCatalog = Object.fromEntries(
    Object.entries(technicalSkills).map(([area, items]) => [
        area,
        items.map(([name, asset, light, dark, keepOriginalColors = false]) => ({
            name,
            icon: new URL(`./assets/${asset}.svg`, import.meta.url).href,
            light,
            dark,
            keepOriginalColors
        }))
    ])
)

/** Every area except "Main", which only repeats the highlighted ones. */
export const techAreas = Object.entries(techCatalog).filter(([area]) => area !== "Main")

const areaByName = new Map()
const techByName = new Map()
techAreas.forEach(([area, items]) => items.forEach((tech) => {
    if (techByName.has(tech.name)) return
    areaByName.set(tech.name, area)
    techByName.set(tech.name, tech)
}))

/** [[area, technologies]] of a project, in the order of the catalog and without empty areas. */
export const groupStackByArea = (stack) =>
    techAreas
        .map(([area]) => [
            area,
            stack
                .filter((name) => (areaByName.get(name) ?? extraStackAreas[name] ?? FALLBACK_AREA) === area)
                .map((name) => techByName.get(name) ?? { name })
        ])
        .filter(([, items]) => items.length > 0)
