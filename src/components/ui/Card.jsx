const BUTTON_STYLES = "border border-b-8 rounded-xl py-2 px-3 cursor-pointer active:translate-y-[3px] active:border-b-[5px] active:duration-75 bg-background-light border-slate-300 hover:bg-medium-400 hover:border-medium-500 text-slate-700 dark:text-slate-300 hover:text-white dark:bg-slate-700 dark:border-dark/60 dark:hover:border-secundary-700 dark:hover:bg-secundary-600 font-bold dark:hover:text-dark"
const CARD_STYLES = "game-card w-full flex flex-col items-center text-center bg-(--card-light-bg) dark:bg-(--card-dark-bg) text-[#0f172a] dark:text-[#f8fafc]"

/** Raised card, optionally tinted (`lightBg` / `darkBg`). With as="button" it looks and presses like a button. */
export const Card = ({ as: Component = "div", className = "", lightBg, darkBg, children, ...props }) => {
    if (Component === "button") {
        return <button type="button" className={`${BUTTON_STYLES} ${className}`} {...props}>{children}</button>
    }

    return (
        <Component
            className={`${CARD_STYLES} ${lightBg || darkBg ? "game-card--tinted" : ""} ${className}`}
            style={{ "--card-light-bg": lightBg ?? "transparent", "--card-dark-bg": darkBg ?? "transparent" }}
            {...props}
        >
            {children}
        </Component>
    )
}
