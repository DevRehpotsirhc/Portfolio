import { useEffect, useState } from "react"
import { companies as companiesData } from "../../data"
import { useContent } from "../../hooks/useContent"

const MIN_SLOT_WIDTH = 120

// Newest first
const companies = Object.values(companiesData).reverse()

const DoubleLine = ({ className }) => (
    <div className={`pointer-events-none absolute inset-x-0 flex flex-col gap-0.5 ${className}`}>
        <span className="h-px bg-medium-500/70 dark:bg-secundary-300/70" />
        <span className="h-px bg-medium-500/70 dark:bg-secundary-300/70" />
    </div>
)

export const CompaniesMarquee = () => {
    const { ui } = useContent()
    const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth)

    useEffect(() => {
        const update = () => setViewportWidth(window.innerWidth)
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [])

    // Two identical sets, each wider than the screen, make the loop seamless
    const itemsPerSet = Math.max(companies.length * 4, Math.ceil((viewportWidth * 1.25) / MIN_SLOT_WIDTH))
    const items = Array.from({ length: itemsPerSet }, (_, index) => companies[index % companies.length])

    return (
        <section aria-label={ui.companies.ariaLabel} className="relative my-2 w-full overflow-hidden py-2">
            <DoubleLine className="top-0" />
            <div className="overflow-hidden">
                <div className="company-marquee-track flex w-max items-center">
                    {[0, 1].map((set) => (
                        <div key={set} className="company-marquee-set flex items-center gap-0">
                            {items.map((company, index) => (
                                <div key={index} className="flex h-12 w-30 shrink-0 items-center justify-center sm:h-12 sm:w-36">
                                    <img src={company.image} alt={company.name} className="block h-10 w-24 object-contain sm:h-11 sm:w-28" />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <DoubleLine className="bottom-0" />
        </section>
    )
}
