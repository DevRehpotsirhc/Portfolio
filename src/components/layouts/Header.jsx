import { useEffect, useRef, useState } from "react"
import { Cog, Menu, X } from "lucide-react"
import { ContactLinks } from "../ui/ContactLinks"
import { DownloadCVButton } from "../ui/DownloadCVButton"
import { ThemeToggle } from "../ui/ThemeToggle"
import { useClickOutside } from "../../hooks/useClickOutside"
import { useContent } from "../../hooks/useContent"
import { usePresence } from "../../hooks/usePresence"
import { useScrollSpy } from "../../hooks/useScrollSpy"
import { scrollToSection } from "../../hooks/scrollToSection"

const HINT_MS = 1900

// As the screen narrows, links move from the bar (`bar`) to the drop-down menu (`menu`)
const SECTIONS = [
    { id: "about", bar: "min-[420px]:block", menu: "min-[420px]:hidden" },
    { id: "experience", bar: "min-[520px]:block", menu: "min-[520px]:hidden" },
    { id: "skills", bar: "min-[620px]:block", menu: "min-[620px]:hidden" },
    { id: "projects", bar: "min-[720px]:block", menu: "min-[720px]:hidden" }
]
const SECTION_IDS = SECTIONS.map(({ id }) => id)

const NavLink = ({ id, label, isCurrent, onNavigate, className, underlineClassName }) => (
    <a
        href={`#${id}`}
        onClick={(event) => {
            event.preventDefault()
            onNavigate?.()
            scrollToSection(id)
        }}
        aria-current={isCurrent ? "location" : undefined}
        className={`group relative transition-colors duration-300 aria-[current=location]:text-medium-600 dark:aria-[current=location]:text-secundary-300 ${className}`}
    >
        {label}
        <span className={`block h-0.5 w-full scale-x-0 bg-current transition-transform ${underlineClassName}`} />
    </a>
)

export const Header = ({ showHeader = false }) => {
    const { profile, ui } = useContent()
    const activeSection = useScrollSpy(SECTION_IDS)
    const [menuOpen, setMenuOpen] = useState(false)
    const [contactOpen, setContactOpen] = useState(false)
    const [hintPlayed, setHintPlayed] = useState(false)
    const [wasShown, setWasShown] = useState(false)
    const menuPresence = usePresence(menuOpen, 150)
    const menuRef = useRef(null)
    const menuButtonRef = useRef(null)
    const contactRef = useRef(null)

    // The first time, the header arrives with the contact panel open as a hint; hiding it closes everything
    if (showHeader !== wasShown) {
        setWasShown(showHeader)
        setContactOpen(showHeader && !hintPlayed)
        if (showHeader) setHintPlayed(true)
        else setMenuOpen(false)
    }

    useEffect(() => {
        if (!hintPlayed) return undefined
        const timer = window.setTimeout(() => setContactOpen(false), HINT_MS)
        return () => window.clearTimeout(timer)
    }, [hintPlayed])

    useClickOutside([menuRef, menuButtonRef], () => setMenuOpen(false), menuOpen)
    useClickOutside([contactRef], () => setContactOpen(false), contactOpen)

    // From 720px on every link is in the bar
    useEffect(() => {
        const media = window.matchMedia("(min-width: 720px)")
        const closeMenu = () => setMenuOpen(false)
        media.addEventListener("change", closeMenu)
        return () => media.removeEventListener("change", closeMenu)
    }, [])

    return (
        <div className="flex">
            <div className="fixed left-1/2 -translate-x-1/2 top-[calc(env(safe-area-inset-top)+0.5rem)] w-[85%] max-w-7xl z-20 dark:text-slate-400 text-slate-600 font-semibold max-[720px]:text-sm min-[1000px]:text-base transform-gpu transform-3d">
                <header
                    className={`flex items-center justify-between
                    p-2 px-4 sm:px-5 h-[25dvh] max-h-17 top-2 rounded-xl bg-background-light backdrop-blur-md isolate shadow-lg shadow-medium-500/50 border border-b-9 rounded-b-2xl border-slate-300
                    dark:bg-background-dark dark:border-dark/60 dark:shadow-secundary-500/30
                    ${showHeader ? "animation-open" : "-translate-y-25 transform transition-all duration-300"}`}
                >
                    <section
                        ref={contactRef}
                        className="group relative flex items-center justify-center gap-2 cursor-default"
                        onClick={() => setContactOpen(!contactOpen)}
                        onMouseEnter={() => setContactOpen(true)}
                        onMouseLeave={() => setContactOpen(false)}
                    >
                        <Cog className={`size-6 group-hover:rotate-180 ${contactOpen ? "rotate-180" : ""} transition-all transform duration-500`} />
                        <span translate="no">{profile.name}</span>

                        <article className={`absolute top-full -left-7 max-[640px]:-left-6 w-fit opacity-0 -translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out ${contactOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "pointer-events-none"}`}>
                            <div className="flex flex-col w-50 max-[300px]:pr-0 max-[300px]:w-[85dvw] mt-9 max-h-[70dvh] overflow-y-auto p-2 pt-0 pb-3 gap-2">
                                <div className="flex flex-wrap items-center gap-2 m-auto">
                                    <DownloadCVButton />
                                    <ContactLinks />
                                </div>
                            </div>
                        </article>
                    </section>

                    <nav aria-label={ui.header.navAriaLabel} className="flex items-center space-x-4">
                        <ThemeToggle />

                        {SECTIONS.map(({ id, bar }) => (
                            <NavLink
                                key={id}
                                id={id}
                                label={ui.header.links[id]}
                                isCurrent={id === activeSection}
                                className={`hidden ${bar}`}
                                underlineClassName="origin-left duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-aria-[current=location]:scale-x-100"
                            />
                        ))}

                        <button
                            ref={menuButtonRef}
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="min-[720px]:hidden min-[620px]:block relative size-6 cursor-pointer"
                        >
                            <Menu className={`size-6 absolute inset-0 transition-all duration-200 transform ${menuOpen ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`} />
                            <X className={`size-6 absolute inset-0 transition-all duration-200 transform ${menuOpen ? "opacity-100 rotate-0 z-10 scale-100" : "opacity-0 -rotate-90 z-0 scale-0"}`} />
                        </button>
                    </nav>
                </header>

                {menuPresence.mounted && (
                    <div ref={menuRef} data-state={menuPresence.state} className="motion-drop absolute top-full right-0 mt-2 w-full min-[300px]:w-[34dvw] bg-background-light dark:bg-background-dark dark:border-dark/60 backdrop-blur-md shadow-lg p-3 flex flex-col space-y-4 overflow-x-auto border border-slate-300 border-b-10 rounded-b-2xl rounded-xl shadow-medium-500/30 dark:shadow-secundary-500/15">
                        <span className="text-xs font-light">
                            {ui.header.mobileMenuTitle}
                            <div className="flex mt-1 bg-slate-300 dark:bg-dark w-full h-px"></div>
                        </span>
                        {SECTIONS.map(({ id, menu }) => (
                            <NavLink
                                key={id}
                                id={id}
                                label={ui.header.links[id]}
                                isCurrent={id === activeSection}
                                onNavigate={() => setMenuOpen(false)}
                                className={`w-full text-center ${menu}`}
                                underlineClassName="duration-300 group-hover:scale-x-50 group-aria-[current=location]:scale-x-50"
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
