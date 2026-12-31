/** Raised translucent box that holds the content of a section. */
export const Panel = ({ className = "rounded-2xl", children }) => (
    <article className={`game-panel bg-white/80 p-5 backdrop-blur-sm dark:bg-dark/30 ${className}`}>{children}</article>
)
