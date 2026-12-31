import { useRef } from "react"

const THRESHOLD_PX = 40

/** Touch handlers that call `onSwipe("next" | "prev")` after a horizontal swipe. */
export const useSwipe = (onSwipe) => {
    const startRef = useRef(null)

    const onTouchStart = (event) => {
        const { clientX: x, clientY: y } = event.touches[0]
        startRef.current = { x, y }
    }

    const onTouchEnd = (event) => {
        const start = startRef.current
        startRef.current = null
        if (!start) return

        const { clientX, clientY } = event.changedTouches[0]
        const deltaX = clientX - start.x
        if (Math.abs(deltaX) < THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(clientY - start.y)) return

        // Swallows the click that follows, so the swipe does not open or close anything (none follows a scroll)
        if (event.cancelable) event.preventDefault()
        onSwipe(deltaX < 0 ? "next" : "prev")
    }

    return { onTouchStart, onTouchEnd }
}
