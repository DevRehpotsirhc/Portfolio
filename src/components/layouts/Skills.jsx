import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { CodeXml, HeartHandshake, Languages as LanguagesIcon } from "lucide-react"
import { TechnicalSkills } from "./TechnicalSkills"
import { SoftSkills } from "./SoftSkills"
import { Languages } from "./Languages"
import { ui } from "../../data"
import { onBeforeSectionScroll, setScrollTarget } from "../../hooks/scrollToSection"

gsap.registerPlugin(ScrollTrigger, useGSAP)

// The first tab is the one shown by default
const tabs = [
    { id: "technical", label: ui.skills.technical.title, icon: CodeXml, Panel: TechnicalSkills },
    { id: "soft", label: ui.skills.soft.title, icon: HeartHandshake, Panel: SoftSkills },
    { id: "languages", label: ui.skills.languages.title, icon: LanguagesIcon, Panel: Languages }
]

const lastIndex = tabs.length - 1

/*
 * Pinned horizontal scroll: while the section is pinned, scrolling down moves the
 * panels sideways (one tab after another) before the page carries on.
 * Only where the whole section fits on screen and motion is welcome; elsewhere the
 * tabs simply slide the panels.
 */
const PIN_QUERY = "(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)"

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

export const Skills = () => {
    const [activeIndex, setActiveIndex] = useState(0)
    const [pinned, setPinned] = useState(false)
    const [panelHeight, setPanelHeight] = useState(null)
    const sectionRef = useRef(null)
    const trackRef = useRef(null)
    const tabRefs = useRef([])
    const panelRefs = useRef([])
    const triggerRef = useRef(null)
    // Pinned mode: slides the track to a tab (set while the pin exists)
    const goToRef = useRef(null)
    // While a tab click scrolls the page, the zones passed on the way are ignored
    const lockRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add(PIN_QUERY, () => {
            const section = sectionRef.current
            const track = trackRef.current
            // Taller than the screen: pinning would hide part of it
            if (!section || !track || section.offsetHeight > window.innerHeight) return undefined

            // Pin the wrapper shared with the next section when there is one, so what comes
            // after Skills stays visible below while the panels move
            const pinTarget = section.closest("[data-skills-pin]") || section

            /*
             * The pinned stretch is split into one equal zone per tab. Crossing into another
             * zone slides the track there with a timed tween: no scrubbing or snapping, so
             * nothing pulls the page back and the panels never rest half-way.
             */
            // Scroll per tab: a short stretch (30% of the screen) so each tab change needs little scrolling
            const zoneLength = () => Math.round(window.innerHeight * 0.3)
            const xFor = (index) => -(panelRefs.current[index]?.offsetLeft || 0)
            let current = 0
            let wanted = 0
            let moving = false

            // Scroll may run ahead of the slides: move one tab at a time towards where the
            // scroll is, so a quick flick still shows every tab on the way (none is skipped)
            const step = () => {
                if (current === wanted) {
                    moving = false
                    return
                }
                moving = true
                current += Math.sign(wanted - current)
                setActiveIndex(current)
                gsap.to(track, {
                    x: xFor(current),
                    duration: Math.abs(wanted - current) > 0 ? 0.4 : 0.6,
                    ease: Math.abs(wanted - current) > 0 ? "power1.inOut" : "power3.out",
                    overwrite: true,
                    onComplete: step
                })
            }

            const follow = (index) => {
                wanted = index
                if (!moving) step()
            }

            // Tab clicks go straight to the chosen tab (no stops on the way)
            const goTo = (index) => {
                wanted = index
                current = index
                moving = false
                setActiveIndex(index)
                gsap.to(track, { x: xFor(index), duration: 0.65, ease: "power3.out", overwrite: true })
            }

            const trigger = ScrollTrigger.create({
                trigger: pinTarget,
                pin: pinTarget,
                // Start a little early: the empty space above the title is hidden under the header
                start: "top+=24 top",
                end: () => `+=${zoneLength() * tabs.length}`,
                onUpdate: (self) => {
                    // Hysteresis: a zone only changes once the scroll is 15% past its edge,
                    // so small trackpad bounces at a boundary don't flip the tab back and forth
                    const position = self.progress * tabs.length
                    const index = position > wanted - 0.15 && position < wanted + 1.15
                        ? wanted
                        : Math.min(lastIndex, Math.max(0, Math.floor(position)))
                    if (lockRef.current !== null) {
                        if (index === lockRef.current) lockRef.current = null
                        return
                    }
                    if (index !== wanted) follow(index)
                },
                // Fast jumps (header links) can skip the last update: settle on the edge tabs
                onLeaveBack: () => follow(0),
                onLeave: () => follow(lastIndex),
                // Resizes move the panels: put the track back on the current one at once
                onRefresh: () => gsap.set(track, { x: xFor(current) })
            })

            triggerRef.current = trigger
            goToRef.current = goTo
            setPinned(true)

            // Sections render lazily (content-visibility) and change height as they appear:
            // refresh the pin's start/end then. Never while it is pinned (that would jump) nor
            // while the page is scrolling: refresh() restores the scroll position, which cut
            // smooth scrolls (header links) short.
            // (GSAP wraps the pinned element in a .pin-spacer: its siblings are the sections above)
            const above = []
            const anchor = pinTarget.parentElement?.classList.contains("pin-spacer") ? pinTarget.parentElement : pinTarget
            for (let node = anchor.previousElementSibling; node; node = node.previousElementSibling) above.push(node)
            let timer = 0
            let pending = false
            let lastScroll = 0
            const markScroll = () => { lastScroll = performance.now() }
            window.addEventListener("scroll", markScroll, { passive: true })
            const refreshNow = () => {
                window.clearTimeout(timer)
                pending = false
                ScrollTrigger.refresh()
            }
            const refreshWhenIdle = () => {
                pending = true
                window.clearTimeout(timer)
                timer = window.setTimeout(() => {
                    if (trigger.isActive || performance.now() - lastScroll < 300) refreshWhenIdle()
                    else refreshNow()
                }, 300)
            }
            const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refreshWhenIdle)
            above.forEach((node) => observer?.observe(node))
            // The pinned sections too: Projects also renders lazily, and the pin keeps the height
            // it measured, so a stale size left a big gap before the footer
            ;[...pinTarget.children].forEach((node) => observer?.observe(node))

            // Before a header link scrolls, apply any pending refresh so targets are measured right
            const releaseBefore = onBeforeSectionScroll(() => { if (pending) refreshNow() })

            // Sections pinned along with Skills (Projects) sit inside the pinned stretch in the
            // layout: links to them must go past the stretch. When the pin ends the wrapper's top
            // is 24px above the screen (see `start`), so add the section's offset inside it.
            const releaseTargets = [...pinTarget.querySelectorAll(":scope > section[id]")]
                .filter((node) => node !== section)
                .map((node) => setScrollTarget(node.id, () =>
                    trigger.end + (node.getBoundingClientRect().top - pinTarget.getBoundingClientRect().top) - 24
                ))
            // Skills itself: just before the pin starts (its layout position moves once the pin has run)
            releaseTargets.push(setScrollTarget(section.id, () => trigger.start - 24), releaseBefore)

            return () => {
                releaseTargets.forEach((release) => release())
                observer?.disconnect()
                window.removeEventListener("scroll", markScroll)
                window.clearTimeout(timer)
                triggerRef.current = null
                goToRef.current = null
                setPinned(false)
            }
        })

        return () => mm.revert()
    }, { scope: sectionRef })

    // Without the pin, the viewport takes the height of the visible panel
    useEffect(() => {
        const panel = panelRefs.current[activeIndex]
        if (pinned || !panel || typeof ResizeObserver === "undefined") return undefined
        const observer = new ResizeObserver(() => setPanelHeight(panel.offsetHeight))
        observer.observe(panel)
        return () => observer.disconnect()
    }, [activeIndex, pinned])

    const selectTab = (index) => {
        setActiveIndex(index)
        const trigger = triggerRef.current
        if (!trigger) return

        // Pinned: slide straight to the tab, then scroll the page to the middle of its zone
        // without stopping on the tabs in between (that flickered through them)
        goToRef.current?.(index)
        lockRef.current = index
        window.setTimeout(() => { lockRef.current = null }, 1500)
        window.scrollTo({
            top: trigger.start + (trigger.end - trigger.start) * ((index + 0.5) / tabs.length),
            behavior: prefersReducedMotion() ? "auto" : "smooth"
        })
    }

    // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern)
    const handleKeyDown = (event) => {
        const next = {
            ArrowRight: (activeIndex + 1) % tabs.length,
            ArrowLeft: (activeIndex - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: lastIndex
        }[event.key]
        if (next === undefined) return

        event.preventDefault()
        selectTab(next)
        tabRefs.current[next]?.focus()
    }

    // pb-12 leaves room for the last panel's shadow; -mb-12 keeps the gap to the next section unchanged.
    // No `defer-render` here: its containment would break the fixed positioning used by the pin.
    return (
        <section ref={sectionRef} id="skills" className="relative mx-auto -mb-12 w-full max-w-7xl px-4 py-12 sm:px-8">
            <div className="mb-8 mt-15 flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-medium-500 dark:text-secundary-300">{ui.skills.eyebrow}</p>
                <h2 className="text-2xl font-semibold text-dark dark:text-white sm:text-3xl">{ui.skills.title}</h2>
            </div>

            <div
                role="tablist"
                aria-label={ui.skills.tabsLabel}
                onKeyDown={handleKeyDown}
                className="skill-tabs mb-6 grid grid-cols-3 gap-1.5 rounded-2xl p-1.5 sm:inline-grid sm:gap-2"
            >
                {tabs.map((tab, index) => {
                    const Icon = tab.icon
                    const selected = index === activeIndex

                    return (
                        <button
                            key={tab.id}
                            ref={(node) => { tabRefs.current[index] = node }}
                            type="button"
                            role="tab"
                            id={`skills-tab-${tab.id}`}
                            aria-selected={selected}
                            aria-controls={`skills-panel-${tab.id}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => selectTab(index)}
                            // Only the selected tab takes the shared <Button> look (thin border, 8px bottom edge, presses down)
                            className={`skill-tab flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-2 text-xs font-semibold sm:flex-row sm:gap-2 sm:px-5 sm:text-sm ${
                                selected
                                    ? "border border-b-8 border-medium-500 bg-medium-400 py-2 text-medium-50 shadow-md transition-all duration-200 hover:shadow-medium-500/90 active:translate-y-[3px] active:border-b-[5px] active:shadow-sm active:duration-75 dark:border-secundary-700 dark:bg-secundary-600 dark:text-white dark:hover:shadow-secundary-500/90"
                                    : "py-2.5"
                            }`}
                        >
                            <Icon className="size-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                            <span className="text-center leading-tight">{tab.label}</span>
                        </button>
                    )
                })}
            </div>

            {/* Viewport: clips the track sideways, at the section edges so the panel shadow (up to 28px) fits.
                The track gap must stay wider than the padding + that shadow, or the next panel shows */}
            <div
                className="skill-viewport -mx-4 -mb-14 overflow-hidden px-4 pb-14 pt-1 sm:-mx-8 sm:px-8"
                style={!pinned && panelHeight ? { height: `calc(${panelHeight}px + 3.75rem)` } : undefined}
            >
                <div
                    ref={trackRef}
                    data-pinned={pinned}
                    className="skill-track flex items-start gap-16"
                    style={{ "--slide": activeIndex }}
                >
                    {tabs.map((tab, index) => {
                        const TabPanel = tab.Panel

                        return (
                            <div
                                key={tab.id}
                                ref={(node) => { panelRefs.current[index] = node }}
                                role="tabpanel"
                                id={`skills-panel-${tab.id}`}
                                aria-labelledby={`skills-tab-${tab.id}`}
                                inert={index !== activeIndex}
                                className="skill-tabpanel w-full shrink-0"
                            >
                                <TabPanel showTitle={false} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
