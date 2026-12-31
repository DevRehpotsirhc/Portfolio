import { useEffect, useRef, useState } from "react"

const OPEN_MS = 320
const CLOSE_MS = 300
const PADDING = 16
const MAX_WIDTH = 1152

/** Largest centered box with this aspect ratio that fits on the screen. */
const centeredRect = (aspectRatio) => {
    const maxHeight = Math.floor(window.innerHeight * 0.92) - PADDING
    const width = Math.min(window.innerWidth - PADDING * 2, MAX_WIDTH, maxHeight * aspectRatio)
    const height = width / aspectRatio
    return { top: (window.innerHeight - height) / 2, left: (window.innerWidth - width) / 2, width, height }
}

const rectsOf = (image) => {
    const { top, left, width, height } = image.getBoundingClientRect()
    const aspectRatio = image.naturalWidth && image.naturalHeight ? image.naturalWidth / image.naturalHeight : width / height
    return { origin: { top, left, width, height }, target: centeredRect(aspectRatio || 1) }
}

/** Expands a thumbnail to the center of the screen and flies back to it on close. */
export const useImagePreview = () => {
    // { index, origin, target, visible } while there is an expanded image
    const [preview, setPreview] = useState(null)
    const frameRef = useRef(0)
    const timerRef = useRef(0)

    const update = (changes) => setPreview((prev) => prev && { ...prev, ...changes })

    const clearTimers = () => {
        window.cancelAnimationFrame(frameRef.current)
        window.clearTimeout(timerRef.current)
    }

    useEffect(() => clearTimers, [])

    const isOpen = Boolean(preview)
    useEffect(() => {
        if (!isOpen) return undefined
        const recenter = () =>
            setPreview((prev) => prev && { ...prev, target: centeredRect(prev.target.width / prev.target.height) })
        window.addEventListener("resize", recenter)
        return () => window.removeEventListener("resize", recenter)
    }, [isOpen])

    const open = (index, image) => {
        clearTimers()
        setPreview({ index, ...rectsOf(image), visible: false })
        // First painted on top of the thumbnail, then it grows
        frameRef.current = window.requestAnimationFrame(() => update({ visible: true }))
    }

    /** Swaps the image in place; closing then flies back to the new thumbnail. */
    const show = (index, image) => update({ index, ...rectsOf(image) })

    const close = () => {
        clearTimers()
        update({ visible: false })
        timerRef.current = window.setTimeout(() => setPreview(null), CLOSE_MS)
    }

    const { origin, target, visible } = preview ?? {}
    const figureStyle = preview && {
        ...target,
        opacity: visible ? 1 : 0.96,
        transform: visible
            ? "translate3d(0, 0, 0) scale(1)"
            : `translate3d(${origin.left - target.left}px, ${origin.top - target.top}px, 0) scale(${origin.width / target.width}, ${origin.height / target.height})`,
        transformOrigin: "top left",
        transitionDuration: `${visible ? OPEN_MS : CLOSE_MS}ms`
    }

    return { preview, figureStyle, open, show, close }
}
