import { useEffect, useState } from "react"

/**
 * Tracks whether an element is in the viewport.
 * With `once` (default) it stays true after the first intersection.
 * `initial` is the value until the browser reports the first one.
 */
export const useInView = (ref, { once = true, initial = false, rootMargin = "0px 0px -12% 0px", threshold = 0.1 } = {}) => {
    const [inView, setInView] = useState(initial)

    useEffect(() => {
        if (!ref.current) return undefined

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (once && !entry.isIntersecting) return
                setInView(entry.isIntersecting)
                if (once) observer.disconnect()
            },
            { rootMargin, threshold }
        )

        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [ref, once, rootMargin, threshold])

    return inView
}
