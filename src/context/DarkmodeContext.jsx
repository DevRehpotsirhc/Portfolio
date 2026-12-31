import { useEffect, useMemo, useState } from "react"
import { flushSync } from "react-dom"
import { DarkmodeContext } from "../hooks/useDarkmode"
import { prefersReducedMotion } from "../hooks/useReducedMotion"

const systemTheme = () => window.matchMedia("(prefers-color-scheme: dark)")

const applyThemeClass = (isDark) => document.documentElement.classList.toggle("dark", isDark)

const initialTheme = () => {
    const saved = sessionStorage.getItem("theme")
    return saved ? saved === "dark" : systemTheme().matches
}

/** Center of the control that triggered the change (falls back to the viewport center). */
const getRevealOrigin = () => {
    const rect = document.activeElement?.getBoundingClientRect()
    return document.activeElement !== document.body && (rect?.width || rect?.height)
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 }
}

export const DarkmodeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(initialTheme)

    useEffect(() => {
        applyThemeClass(isDark)
    }, [isDark])

    useEffect(() => {
        const media = systemTheme()
        const followSystem = (event) => setIsDark(event.matches)
        media.addEventListener("change", followSystem)
        return () => media.removeEventListener("change", followSystem)
    }, [])

    const value = useMemo(() => {
        const setTheme = (next) => {
            sessionStorage.setItem("theme", next ? "dark" : "light")

            const commit = () => {
                flushSync(() => setIsDark(next))
                applyThemeClass(next)
            }

            if (!document.startViewTransition || prefersReducedMotion()) {
                commit()
                return
            }

            // Circular reveal from the toggle
            const { x, y } = getRevealOrigin()
            const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
            document.startViewTransition(commit).ready
                .then(() => {
                    document.documentElement.animate(
                        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                        { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
                    )
                })
                .catch(() => {})
        }

        return [isDark, setTheme]
    }, [isDark])

    return <DarkmodeContext.Provider value={value}>{children}</DarkmodeContext.Provider>
}
