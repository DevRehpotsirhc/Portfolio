import { useEffect, useEffectEvent, useRef, useState } from "react"
import { AlertTriangle, X } from "lucide-react"
import { usePresence } from "../../hooks/usePresence"
import { useContent } from "../../hooks/useContent"

const AUTO_CLOSE_MS = 2800

const Toast = ({ isOpen, state, onClose, title, message }) => {
    const { ui } = useContent()
    const [isPaused, setIsPaused] = useState(false)
    const remainingRef = useRef(AUTO_CLOSE_MS)
    const close = useEffectEvent(() => onClose())

    // Closes by itself; the countdown stops while the pointer or a finger is on it
    useEffect(() => {
        if (!isOpen || isPaused) return undefined

        const startedAt = Date.now()
        const timer = window.setTimeout(() => close(), remainingRef.current)
        return () => {
            window.clearTimeout(timer)
            remainingRef.current -= Date.now() - startedAt
        }
    }, [isOpen, isPaused])

    const pause = () => setIsPaused(true)
    const resume = () => setIsPaused(false)

    return (
        <div className="pointer-events-none fixed bottom-5 right-4 z-130 w-[min(92vw,24rem)] sm:bottom-6 sm:right-6" role="status" aria-live="polite">
            <article
                data-state={state}
                className="motion-toast pointer-events-auto rounded-2xl border border-b-6 border-medium-700 bg-medium-500/90 px-4 py-3 text-white shadow-xl shadow-medium-500/25 backdrop-blur-md dark:border-secundary-800 dark:bg-secundary-600/90 dark:text-secundary-50 dark:shadow-secundary-500/25"
                role="alert"
                onMouseEnter={pause}
                onMouseLeave={resume}
                onTouchStart={pause}
                onTouchEnd={resume}
                onTouchCancel={resume}
            >
                <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-7 items-center justify-center rounded-lg border border-current/20 bg-white/40 dark:bg-black/20">
                        <AlertTriangle className="size-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                        <h6 className="text-sm font-semibold leading-tight">{title}</h6>
                        <p className="mt-1 text-xs leading-relaxed opacity-90">{message}</p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={ui.close.alert}
                        className="inline-flex size-7 cursor-pointer items-center justify-center rounded-lg border border-current/20 bg-white/40 transition-colors hover:bg-white/60 dark:bg-black/20 dark:hover:bg-black/35"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            </article>
        </div>
    )
}

/** Toast at the bottom of the screen. */
export const Alert = (props) => {
    const { mounted, state } = usePresence(props.isOpen, 160)
    return mounted ? <Toast {...props} state={state} /> : null
}
