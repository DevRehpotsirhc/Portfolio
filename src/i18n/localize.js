/** Deep-merges a translation over the English content: anything not translated keeps the original value. */
export const localize = (base, translation) => {
    if (translation === undefined) return base
    if (Array.isArray(base) && Array.isArray(translation)) {
        // Lists of objects are matched by position (keeps icons, values...); lists of texts are replaced
        return base.some((item) => item && typeof item === "object") ? base.map((item, i) => localize(item, translation[i])) : translation
    }
    if (base && typeof base === "object" && translation && typeof translation === "object") {
        return Object.fromEntries(Object.entries(base).map(([key, value]) => [key, localize(value, translation[key])]))
    }
    return translation
}

/** Translates objects whose keys are visible names: { "Teamwork": {...} } -> { "Trabajo en equipo": {...} } */
export const localizeByName = (base, translations) =>
    Object.fromEntries(
        Object.entries(base).map(([key, value]) => {
            const { name = key, ...translation } = translations[key] || {}
            return [name, localize(value, translation)]
        })
    )

/** Slides are keyed by image; their translations are a list in the same order. */
export const localizeProjects = (projects, translations) =>
    localizeByName(
        Object.fromEntries(
            Object.entries(projects).map(([key, project]) => {
                const texts = translations[key]?.slides || []
                const slides = Object.entries(project.slides).map(([image, text], i) => [image, texts[i] ?? text])
                return [key, { ...project, slides: Object.fromEntries(slides) }]
            })
        ),
        Object.fromEntries(Object.entries(translations).map(([key, value]) => [key, { ...value, slides: undefined }]))
    )
