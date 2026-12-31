import { useEffect, useRef, useState } from "react"
import { Languages } from "lucide-react"
import { useContent, useLanguage } from "../../hooks/useContent"
import { prefersReducedMotion } from "../../hooks/useReducedMotion"

const SWITCH_MS = 320
// How long EN / ES stay in sight after a click: on touch screens there is no hover to show them
const REVEAL_MS = 1400

// EN on the top-left and ES on the bottom-right, each one with its own solid colour while active
const OPTIONS = [
    { lang: "en", label: "EN", position: "left-0 top-0 origin-top-left", color: "text-primary-600 dark:text-primary-300" },
    { lang: "es", label: "ES", position: "bottom-0 right-0 origin-bottom-right", color: "text-complementary-600 dark:text-complementary-300" }
]
const INACTIVE = "scale-70 text-slate-500 dark:text-slate-400"

/**
 * Translate icon that shows "EN / ES", set diagonally, on hover, focus or click: the current language is big and in colour. On click the other one
 * grows while this one shrinks, and the slash spins. It is a real link (search engines, open in
 * a new tab), but a normal click changes the language without reloading.
 */
export const LanguageLink = () => {
    const { ui } = useContent()
    const { lang: current, switchLanguage } = useLanguage()
    const { title, href, lang } = ui.languageLink
    // Language the button already shows while the page has not changed yet
    const [target, setTarget] = useState(null)
    const [revealed, setRevealed] = useState(false)
    const timerRef = useRef(0)
    const revealTimerRef = useRef(0)
    const lit = target ?? current

    useEffect(() => () => {
        window.clearTimeout(timerRef.current)
        window.clearTimeout(revealTimerRef.current)
    }, [])

    const handleClick = (event) => {
        if (!switchLanguage || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        window.clearTimeout(timerRef.current)
        window.clearTimeout(revealTimerRef.current)
        setRevealed(true)
        revealTimerRef.current = window.setTimeout(() => setRevealed(false), REVEAL_MS)

        // Second click before the page changes: go back
        if (target) {
            setTarget(null)
            return
        }

        // The button reacts right on the click. Translating the page blocks the browser for a
        // moment, so it waits for the button: doing both at once delayed and froze the animation
        setTarget(lang)
        timerRef.current = window.setTimeout(
            () => switchLanguage(lang, href).finally(() => setTarget(null)),
            prefersReducedMotion() ? 0 : SWITCH_MS
        )
    }

    return (
        <a
            href={href}
            hrefLang={lang}
            title={title}
            aria-label={title}
            onClick={handleClick}
            className="language-link group relative flex size-10 shrink-0 select-none items-center justify-center rounded-md transition-[scale] duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medium-500"
        >
            <Languages className="size-6 text-dark dark:text-white" strokeWidth={2.5} aria-hidden="true" />
            {/* Outside the flow, so showing it moves nothing. The padding bridges the gap to the icon */}
            <span
                className={`absolute right-full top-1/2 -translate-y-1/2 pr-1 transition-[opacity,translate] duration-200 ease-out group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none ${
                    revealed ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0"
                }`}
            >
                <span className="relative block h-11 w-13 text-xl font-extrabold leading-none">
                    {OPTIONS.map(({ lang: option, label, position, color }) => (
                        <span
                            key={option}
                            translate="no"
                            data-active={option === lit}
                            className={`absolute transition-[scale,color] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${position} ${option === lit ? color : INACTIVE}`}
                            style={{ transitionDuration: `${SWITCH_MS}ms` }}
                        >
                            {label}
                        </span>
                    ))}
                    {/* Half a turn leaves the slash as it was, so it can spin on every change */}
                    <span
                        className="absolute left-1/2 top-1/2 h-0.5 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-400 transition-[rotate] ease-out motion-reduce:transition-none dark:bg-slate-500"
                        style={{ rotate: lit === "es" ? "135deg" : "-45deg", transitionDuration: `${SWITCH_MS}ms` }}
                    />
                </span>
            </span>
        </a>
    )
}
