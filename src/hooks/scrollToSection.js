/**
 * Smooth-scrolls to a section by its hash ("#projects").
 *
 * A component that moves a section away from its layout position (e.g. the pinned
 * horizontal scroll in Skills, which holds Projects in place for a while) registers
 * the real scroll position for it with `setScrollTarget`; everything else falls back
 * to `scrollIntoView`.
 */
const targets = new Map()
const beforeScroll = new Set()

export const setScrollTarget = (id, getTop) => {
    targets.set(id, getTop)
    return () => {
        if (targets.get(id) === getTop) targets.delete(id)
    }
}

// Runs right before every section scroll (e.g. to settle pending layout measurements)
export const onBeforeSectionScroll = (callback) => {
    beforeScroll.add(callback)
    return () => beforeScroll.delete(callback)
}

export const scrollToSection = (hash, { behavior = "smooth" } = {}) => {
    beforeScroll.forEach((callback) => callback())
    const id = String(hash).replace(/^#/, "")
    const top = targets.get(id)?.()

    if (Number.isFinite(top)) {
        window.scrollTo({ top, behavior })
        return
    }

    document.getElementById(id)?.scrollIntoView({ behavior })
}
