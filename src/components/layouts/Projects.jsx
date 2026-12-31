import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ArrowControlButton } from "../ui/ArrowControlButton"
import { Modal } from "../ui/Modal"
import { Panel } from "../ui/Panel"
import { SectionHeading } from "../ui/SectionHeading"
import { ProjectModalContent } from "./ProjectModalContent"
import { useContent } from "../../hooks/useContent"
import { useInView } from "../../hooks/useInView"
import { useSwipe } from "../../hooks/useSwipe"

const AUTO_SLIDE_SECONDS = 6

const toEntries = (projects) => Object.entries(projects).map(([name, config]) => ({
    ...config,
    name,
    slides: Object.entries(config.slides).map(([image, description]) => ({ image, description }))
}))

const useWindowFocused = () => {
    const [focused, setFocused] = useState(() => document.visibilityState === "visible")

    useEffect(() => {
        const onFocus = () => setFocused(true)
        const onBlur = () => setFocused(false)
        const onVisibility = () => setFocused(document.visibilityState === "visible")
        window.addEventListener("focus", onFocus)
        window.addEventListener("blur", onBlur)
        document.addEventListener("visibilitychange", onVisibility)
        return () => {
            window.removeEventListener("focus", onFocus)
            window.removeEventListener("blur", onBlur)
            document.removeEventListener("visibilitychange", onVisibility)
        }
    }, [])

    return focused
}

/** Loads every slide once the section is close: the visible project first, the rest in idle time. */
const usePreloadSlides = (sectionRef, projects) => {
    const isNear = useInView(sectionRef, { rootMargin: "800px 0px", threshold: 0 })

    useEffect(() => {
        if (!isNear) return undefined

        const whenIdle = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 200))
        const cancelIdle = window.cancelIdleCallback || window.clearTimeout
        const preload = ({ image }) => {
            const img = new Image()
            img.decoding = "async"
            img.src = image
        }

        projects[0].slides.forEach(preload)
        const rest = projects.slice(1).flatMap(({ slides }) => slides)
        let handle = 0
        const next = () => {
            if (!rest.length) return
            preload(rest.shift())
            handle = whenIdle(next)
        }
        handle = whenIdle(next)
        return () => cancelIdle(handle)
    }, [isNear, projects])
}

/** Labelled "previous / next project" button: says where it goes, unlike a bare arrow. */
const ProjectNavButton = ({ direction, label, ariaLabel, onClick }) => {
    const isNext = direction === "next"
    const Icon = isNext ? ChevronRight : ChevronLeft

    return (
        <button
            type="button"
            aria-label={ariaLabel}
            onClick={onClick}
            className={`group/nav flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-b-4 border-medium-700 bg-medium-500 px-3 py-1.5 text-white shadow-sm transition-[translate,border-width,background-color,box-shadow] duration-200 hover:bg-medium-600 hover:shadow-md active:translate-y-0.5 active:border-b-2 active:duration-75 dark:border-secundary-800 dark:bg-secundary-700 dark:hover:bg-secundary-800 ${
                isNext ? "flex-row-reverse text-right" : "text-left"
            }`}
        >
            <Icon className={`size-5 shrink-0 transition-transform duration-300 ${isNext ? "group-hover/nav:translate-x-0.5" : "group-hover/nav:-translate-x-0.5"}`} />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/95">{label}</span>
        </button>
    )
}

export const Projects = () => {
    const { projects: projectsData, ui } = useContent()
    const t = ui.projects
    const projects = useMemo(() => toEntries(projectsData), [projectsData])
    const sectionRef = useRef(null)
    const headingRef = useRef(null)
    const [projectIndex, setProjectIndex] = useState(0)
    const [slideByProject, setSlideByProject] = useState({})
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isPaused, setIsPaused] = useState(false)
    // One extra second after choosing an image by hand
    const [manualDelayBoost, setManualDelayBoost] = useState(false)
    const isSectionVisible = useInView(sectionRef, { once: false, rootMargin: "0px", threshold: 0.35 })
    const isWindowFocused = useWindowFocused()
    usePreloadSlides(sectionRef, projects)

    const at = (index) => (index + projects.length) % projects.length
    const selected = projects[projectIndex]
    const prevProject = projects[at(projectIndex - 1)]
    const nextProject = projects[at(projectIndex + 1)]
    const slideIndex = slideByProject[selected.id] ?? 0
    const slide = selected.slides[slideIndex]
    const lastSlide = selected.slides.length - 1

    // Previous slide stays underneath while the new one fades in, so there is never a blank frame.
    const [imageLayers, setImageLayers] = useState({ current: slide.image, previous: null })
    if (imageLayers.current !== slide.image) {
        setImageLayers({ current: slide.image, previous: imageLayers.current })
    }

    const isAutoplayRunning = !isPaused && isSectionVisible && isWindowFocused && !isModalOpen
    const autoplaySeconds = Math.max(selected.slideDurationSeconds ?? AUTO_SLIDE_SECONDS, 1) + (manualDelayBoost ? 1 : 0)

    /** Projects always open on their first image. */
    const showProject = (index) => {
        const target = at(index)
        setManualDelayBoost(false)
        setSlideByProject((prev) => ({ ...prev, [projects[target].id]: 0 }))
        setProjectIndex(target)
    }

    const chooseProject = (index) => {
        showProject(index)
        headingRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    // Manual image navigation stays inside the current project; only autoplay rolls over to the next one.
    const showSlide = (index) => {
        const target = Math.min(Math.max(index, 0), lastSlide)
        if (target === slideIndex) return
        setManualDelayBoost(true)
        setSlideByProject((prev) => ({ ...prev, [selected.id]: target }))
    }
    const moveSlide = (direction) => showSlide(slideIndex + (direction === "next" ? 1 : -1))
    const swipe = useSwipe(moveSlide)

    const advance = useEffectEvent(() => {
        setManualDelayBoost(false)
        setSlideByProject((prev) => ({ ...prev, [selected.id]: slideIndex < lastSlide ? slideIndex + 1 : 0 }))
        if (slideIndex === lastSlide) showProject(projectIndex + 1)
    })

    useEffect(() => {
        if (!isAutoplayRunning) return undefined
        const timer = window.setTimeout(() => advance(), autoplaySeconds * 1000)
        return () => window.clearTimeout(timer)
    }, [isAutoplayRunning, autoplaySeconds, projectIndex, slideIndex])

    const handleKeyDown = (event) => {
        const direction = { ArrowRight: "next", ArrowLeft: "prev" }[event.key]
        if (!direction) return
        event.preventDefault()
        moveSlide(direction)
    }

    const closeDetails = () => {
        setIsModalOpen(false)
        setIsPaused(false)
    }

    return (
        <section ref={sectionRef} id="projects" style={{ "--render-estimate": "1150px" }} className="defer-render mx-auto w-full max-w-7xl px-4 pb-12 pt-16 sm:px-8">
            <SectionHeading ref={headingRef} className="mb-8" eyebrow={t.eyebrow} title={t.title} />

            <Panel className="rounded-3xl">
                <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_16rem]">
                    <article
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                        onTouchStart={(event) => {
                            setIsPaused(true)
                            swipe.onTouchStart(event)
                        }}
                        onTouchEnd={(event) => {
                            setIsPaused(false)
                            swipe.onTouchEnd(event)
                        }}
                        onTouchCancel={() => setIsPaused(false)}
                        onKeyDown={handleKeyDown}
                        className="group relative h-120 w-full overflow-hidden rounded-4xl border-2 border-b-8 border-medium-500 bg-medium-300 shadow-[inset_0_2px_0_rgb(255_255_255/0.25),0_20px_40px_-22px_rgb(71_69_204/0.6)] dark:border-[#16334d] dark:bg-dark dark:shadow-[0_20px_40px_-22px_rgb(69_202_204/0.35)] text-left cursor-pointer"
                    >
                        {/* Transparent full-area button: opens details without nesting the arrow buttons inside it */}
                        <button
                            type="button"
                            aria-label={`${t.openDetails}: ${selected.name}`}
                            onClick={() => setIsModalOpen(true)}
                            className="absolute inset-0 z-10 cursor-pointer rounded-4xl focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-medium-300 dark:focus-visible:outline-secundary-300"
                        />
                        <div className="absolute inset-0 transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                            {imageLayers.previous ? (
                                <img
                                    src={imageLayers.previous}
                                    alt=""
                                    aria-hidden="true"
                                    className="absolute inset-0 h-full w-full object-cover opacity-85"
                                />
                            ) : null}
                            <img
                                key={slide.image}
                                src={slide.image}
                                alt={`${selected.name} ${t.imageAlt.slide} ${slideIndex + 1}`}
                                className="slide-image-in absolute inset-0 h-full w-full object-cover opacity-85"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>

                        <div className="absolute inset-0 bg-linear-to-b from-medium-950/85 via-medium-950/30 to-medium-950/20 dark:from-dark/85 dark:via-dark/30 dark:to-dark/20" />

                        {/* Image pager: arrows sit next to one dot per image, so they clearly move images.
                            The active dot doubles as the autoplay timer. */}
                        <div
                            role="group"
                            aria-label={t.slidesNavLabel}
                            className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/15 bg-dark/55 p-1 backdrop-blur-md sm:left-auto sm:right-5 sm:translate-x-0"
                        >
                            <ArrowControlButton
                                direction="prev"
                                ariaLabel={t.prevImage}
                                disabled={slideIndex === 0}
                                onClick={() => moveSlide("prev")}
                            />
                            <div className="flex items-center">
                                {selected.slides.map(({ image }, index) => {
                                    const isCurrent = index === slideIndex
                                    return (
                                        <button
                                            key={image}
                                            type="button"
                                            aria-label={t.slideDotLabel.replace("{n}", index + 1).replace("{total}", selected.slides.length)}
                                            aria-current={isCurrent ? "true" : undefined}
                                            onClick={() => showSlide(index)}
                                            className="group/dot flex h-8 cursor-pointer items-center px-1"
                                        >
                                            <span
                                                className={`relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                                    isCurrent ? "w-7 bg-white/30" : "w-2 bg-white/55 group-hover/dot:bg-white/90"
                                                }`}
                                            >
                                                {isCurrent ? (
                                                    <span
                                                        key={`${selected.id}-${slideIndex}-${autoplaySeconds}-${isAutoplayRunning}`}
                                                        className={`absolute inset-0 rounded-full bg-white ${isAutoplayRunning ? "autoplay-bar" : ""}`}
                                                        style={{ "--autoplay-duration": `${autoplaySeconds}s` }}
                                                    />
                                                ) : null}
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>
                            <ArrowControlButton
                                direction="next"
                                ariaLabel={t.nextImage}
                                disabled={slideIndex === lastSlide}
                                onClick={() => moveSlide("next")}
                            />
                        </div>

                        <div className="relative flex h-full flex-col justify-between p-6 text-slate-100">
                            <div className="space-y-2">
                                <div key={selected.id} className="slide-text-in space-y-2">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-medium-300 dark:text-secundary-200">{selected.category}</p>
                                    <h3 className="text-2xl font-semibold leading-tight sm:text-4xl">{selected.name}</h3>
                                </div>
                                <p
                                    key={`${selected.id}-${slideIndex}`}
                                    className="slide-text-in max-w-xl text-sm text-slate-200 sm:text-base"
                                    style={{ "--text-delay": "80ms" }}
                                >
                                    {slide.description}
                                </p>
                            </div>
                        </div>
                    </article>

                    <aside className="game-panel flex max-h-88 self-start flex-col overflow-hidden rounded-2xl bg-background-light/70 dark:bg-background-dark/65 md:max-h-120">
                        <p className="z-20 border-b border-medium-300/70 bg-background-light/95 px-3 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-medium-600 backdrop-blur-sm dark:border-dark/70 dark:bg-background-dark/95 dark:text-secundary-300">{t.moreProjects}</p>
                        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2">
                            {projects.map((project, index) => {
                            const preview = project.slides[slideByProject[project.id] ?? 0]

                            return (
                                <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => chooseProject(index)}
                                    data-active={index === projectIndex}
                                    className="game-card group relative mb-1.5 min-h-24 w-full shrink-0 overflow-hidden rounded-xl text-left cursor-pointer"
                                >
                                    <img src={preview.image} alt={`${project.name} ${t.imageAlt.preview}`} className="absolute inset-0 h-full w-full object-cover transition-[scale] duration-500 group-hover:scale-105" loading="lazy" />
                                    <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/70" />
                                    <div className="relative flex h-full flex-col justify-between p-3 text-slate-100">
                                        <h4 className="text-sm font-semibold leading-tight">{project.name}</h4>
                                        <p className="line-clamp-2 text-xs text-slate-200">{preview.description}</p>
                                    </div>
                                </button>
                            )
                        })}
                        </div>
                    </aside>
                </div>

                    <footer className="mt-4 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
                        <small className="text-xs font-medium text-medium-700 dark:text-secundary-300">{t.clickHint}</small>

                        <nav aria-label={t.projectNavLabel} className="flex items-center justify-between gap-2 sm:justify-end">
                            <ProjectNavButton
                                direction="prev"
                                label={t.prevShort}
                                ariaLabel={`${t.prevProject}: ${prevProject.name}`}
                                onClick={() => chooseProject(projectIndex - 1)}
                            />
                            <p className="min-w-12 text-center text-xs font-semibold tabular-nums text-medium-700 dark:text-secundary-300" aria-live="polite">
                                {projectIndex + 1} / {projects.length}
                            </p>
                            <ProjectNavButton
                                direction="next"
                                label={t.nextShort}
                                ariaLabel={`${t.nextProject}: ${nextProject.name}`}
                                onClick={() => chooseProject(projectIndex + 1)}
                            />
                        </nav>
                    </footer>
            </Panel>

            <Modal isOpen={isModalOpen} onClose={closeDetails} title={selected.name} subtitle={selected.category} ariaLabel={t.modalAriaLabel}>
                <ProjectModalContent project={selected} />
            </Modal>
        </section>
    )
}
