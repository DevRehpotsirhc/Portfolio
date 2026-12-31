import { ChevronLeft, ChevronRight } from "lucide-react"

const variantStyles = {
    // Compact control inside the image pager
    pager: { button: "size-8 hover:bg-white/20", icon: "size-5" },
    // Fixed at the sides of the screen, over an expanded image
    floating: {
        button: "fixed top-1/2 z-120 size-11 -translate-y-1/2 border border-white/25 bg-black/50 shadow-lg backdrop-blur-sm hover:bg-black/75",
        icon: "size-6"
    }
}

/** Round "previous / next image" arrow. */
export const ArrowControlButton = ({ direction, variant = "pager", ariaLabel, onClick, disabled = false, className = "" }) => {
    const Icon = direction === "next" ? ChevronRight : ChevronLeft
    const styles = variantStyles[variant]

    return (
        <button
            type="button"
            aria-label={ariaLabel}
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-[background-color,scale,opacity] duration-200 active:scale-90 active:duration-75 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:active:scale-100 ${styles.button} ${className}`}
        >
            <Icon className={styles.icon} />
        </button>
    )
}
