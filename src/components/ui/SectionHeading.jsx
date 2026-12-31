/** Small label + title that opens every section of the page. */
export const SectionHeading = ({ eyebrow, title, className = "", ref }) => (
    <div ref={ref} className={`flex flex-col gap-2 ${className}`}>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-medium-500 dark:text-secundary-300">{eyebrow}</p>
        <h2 className="text-2xl font-semibold text-dark dark:text-white sm:text-3xl">{title}</h2>
    </div>
)
