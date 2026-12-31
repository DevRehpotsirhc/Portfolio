import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Alert } from "../ui/Alert"
import { useProjectModalPreview } from "../../hooks/useProjectModalPreview"
import { extraStackAreas, technicalSkills } from "../../data"
import { useContent } from "../../hooks/useContent"

const SWIPE_THRESHOLD_PX = 40

const sectionTitleStyles = "mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-medium-500 dark:text-secundary-300"

const skillAreas = Object.entries(technicalSkills).filter(([area]) => area !== "Main")
const FALLBACK_AREA = "Others"

/** name -> { area, iconPath, light, dark }, taken from the technical skills catalog. */
const techByName = new Map()
skillAreas.forEach(([area, items]) => {
    items.forEach(([name, asset, light, dark]) => {
        if (!techByName.has(name)) {
            techByName.set(name, {
                area,
                iconPath: new URL(`../../assets/${asset}.svg`, import.meta.url).href,
                light,
                dark
            })
        }
    })
})

/** [[area, names]] in the same order as the skills catalog, without empty areas. */
const groupStackByArea = (stack) => {
    const areaOf = (name) => techByName.get(name)?.area ?? extraStackAreas[name] ?? FALLBACK_AREA

    return skillAreas
        .map(([area]) => [area, stack.filter((name) => areaOf(name) === area)])
        .filter(([, names]) => names.length > 0)
}

const StackItem = ({ name }) => {
    const tech = techByName.get(name)

    return (
        <li className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
            <span
                aria-hidden="true"
                style={tech ? { "--tech-light": tech.light, "--tech-dark": tech.dark } : undefined}
                className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    tech ? "bg-(--tech-light) dark:bg-(--tech-dark)" : "bg-slate-300 dark:bg-slate-700"
                }`}
            >
                {tech
                    ? <img src={tech.iconPath} alt="" className="size-4.5 object-contain brightness-0 dark:invert" />
                    : name.charAt(0).toUpperCase()}
            </span>
            <span translate="no">{name}</span>
        </li>
    )
}

const PreviewArrow = ({ direction, onClick }) => {
    const t = useContent().ui.projects
    const isNext = direction === "next"
    const Icon = isNext ? ChevronRight : ChevronLeft

    return (
        <button
            type="button"
            aria-label={isNext ? t.nextImage : t.prevImage}
            onClick={(event) => {
                event.stopPropagation()
                onClick()
            }}
            className={`fixed top-1/2 z-120 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white shadow-lg backdrop-blur-sm transition-[background-color,scale] duration-200 hover:bg-black/75 active:scale-90 ${
                isNext ? "right-3 sm:right-6" : "left-3 sm:left-6"
            }`}
        >
            <Icon className="size-6" />
        </button>
    )
}

export const ProjectModalContent = ({ project }) => {
    const { areaLabel, ui } = useContent()
    const t = ui.projects
    const [showPrivateAlert, setShowPrivateAlert] = useState(false)
    const { previewData, handlePreview, getPreviewFigureStyle } = useProjectModalPreview(project?.id)
    const thumbnailRefs = useRef([])
    const touchStartXRef = useRef(null)

    const collections = project?.collections ?? []
    const total = collections.length
    const canNavigate = Boolean(previewData?.visible) && total > 1

    const showImage = (direction) => {
        if (!previewData || total < 2) {
            return
        }

        const nextIndex = (previewData.index + (direction === "next" ? 1 : -1) + total) % total
        handlePreview("navigate", {
            image: collections[nextIndex],
            index: nextIndex,
            sourceElement: thumbnailRefs.current[nextIndex]
        })
    }

    // Arrow keys move between images; Escape closes only the preview, not the whole project modal.
    const isPreviewOpen = Boolean(previewData)

    useEffect(() => {
        if (!isPreviewOpen) {
            return undefined
        }

        const onKeyDown = (event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault()
                event.stopImmediatePropagation()
                showImage(event.key === "ArrowRight" ? "next" : "prev")
            } else if (event.key === "Escape") {
                event.stopImmediatePropagation()
                handlePreview("close")
            }
        }

        window.addEventListener("keydown", onKeyDown, true)
        return () => window.removeEventListener("keydown", onKeyDown, true)
    }, [isPreviewOpen, handlePreview, showImage])

    if (!project) {
        return null
    }

    return (
        <section className="space-y-7">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.longDescription}
            </p>

            {project.stack?.length ? (
                <article>
                    <h5 className={sectionTitleStyles}>{t.sections.stack}</h5>
                    <dl className="divide-y divide-slate-300/80 border-y border-slate-300/80 dark:divide-slate-700/70 dark:border-slate-700/70">
                        {groupStackByArea(project.stack).map(([area, items]) => (
                            <div key={area} className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[9rem_1fr]">
                                <dt className="text-sm sm:leading-7 text-slate-600 dark:text-slate-400">{areaLabel(area)}</dt>
                                <dd>
                                    <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                                        {items.map((name) => <StackItem key={name} name={name} />)}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </article>
            ) : null}

            {project.highlights?.length ? (
                <article>
                    <h5 className={sectionTitleStyles}>{t.sections.highlights}</h5>
                    <ul className="grid gap-x-8 gap-y-5 pt-1 sm:grid-cols-2">
                        {project.highlights.map((highlight) => (
                            <li key={highlight.title} className="flex items-start gap-3.5">
                                <span
                                    aria-hidden="true"
                                    className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-b-4 border-medium-700 bg-medium-500 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] dark:border-secundary-800 dark:bg-secundary-700"
                                >
                                    <highlight.icon className="size-5" />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-base font-semibold leading-snug text-dark dark:text-white">{highlight.title}</p>
                                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{highlight.detail}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </article>
            ) : null}

            {project.collections?.length ? (
                <article>
                    <h5 className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-medium-500 dark:text-secundary-300">
                        {t.sections.collection}
                    </h5>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {project.collections.map((image, index) => {
                            const collageClass = index % 5 === 0
                                ? "sm:col-span-2 sm:row-span-2"
                                : index % 5 === 3
                                    ? "sm:col-span-2"
                                    : ""

                            return (
                                <figure
                                    key={`${project.id}-collection-${index}`}
                                    className={`game-card group relative mb-1.5 min-h-24 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900/40 cursor-pointer ${collageClass}`}
                                >
                                    <img
                                        ref={(element) => { thumbnailRefs.current[index] = element }}
                                        src={image}
                                        alt={`${project.name} ${t.imageAlt.collection} ${index + 1}`}
                                        loading="lazy"
                                        onClick={(event) => handlePreview("toggle", { image, index, event })}
                                        onContextMenu={(event) => event.preventDefault()}
                                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                    />
                                </figure>
                            )
                        })}
                    </div>
                </article>
            ) : null}

            {project.links?.length ? (
                <article>
                    <h5 className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-medium-500 dark:text-secundary-300">
                        {t.sections.links}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                        {project.links.map((link, index) => {
                            const isPrivate = Boolean(link.isPrivate)

                            return (
                                <a
                                    key={`${project.id}-${link.href || link.label}-${index}`}
                                    href={isPrivate ? "#" : link.href}
                                    target={isPrivate ? undefined : "_blank"}
                                    rel={isPrivate ? undefined : "noreferrer"}
                                    onClick={(event) => {
                                        if (!isPrivate) {
                                            return
                                        }

                                        event.preventDefault()
                                        setShowPrivateAlert(true)
                                    }}
                                    className="inline-block rounded-lg border border-b-4 border-medium-700 bg-medium-500 px-3 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] transition-[translate,border-width,background-color] duration-200 hover:-translate-y-0.5 hover:bg-medium-600 active:translate-y-0.5 active:border-b-2 active:duration-75 dark:border-secundary-800 dark:bg-secundary-600 dark:hover:bg-secundary-700"
                                >
                                    {link.label}
                                </a>
                            )
                        })}
                    </div>
                </article>
            ) : null}

            <Alert
                isOpen={showPrivateAlert}
                onClose={() => setShowPrivateAlert(false)}
                title={t.privateLinkAlert.title}
                message={t.privateLinkAlert.message}
            />

            {previewData ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={t.expandedImageLabel}
                    onClick={() => handlePreview("close")}
                    className={`fixed inset-0 z-110 transition-colors duration-200 ease-in-out ${
                        previewData.visible ? "bg-black/85 opacity-100" : "bg-black/0 opacity-0"
                    }`}
                >
                    <figure
                        onClick={(event) => {
                            event.stopPropagation()
                            handlePreview("close")
                        }}
                        onTouchStart={(event) => {
                            touchStartXRef.current = event.touches[0]?.clientX ?? null
                        }}
                        onTouchEnd={(event) => {
                            const startX = touchStartXRef.current
                            touchStartXRef.current = null
                            const endX = event.changedTouches[0]?.clientX

                            if (startX === null || endX === undefined) {
                                return
                            }

                            const deltaX = endX - startX
                            if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
                                // Swallow the click that follows the swipe so it doesn't close the preview.
                                event.preventDefault()
                                showImage(deltaX < 0 ? "next" : "prev")
                            }
                        }}
                        className="fixed overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl shadow-black/40 transition-[transform,opacity] ease-in-out will-change-transform"
                        style={getPreviewFigureStyle(previewData)}
                    >
                        <img
                            src={previewData.image}
                            alt={`${project.name} ${t.imageAlt.expanded}`}
                            decoding="async"
                            draggable="false"
                            className="h-full w-full object-contain"
                        />
                    </figure>

                    {canNavigate ? (
                        <>
                            <PreviewArrow direction="prev" onClick={() => showImage("prev")} />
                            <PreviewArrow direction="next" onClick={() => showImage("next")} />
                            <p
                                aria-live="polite"
                                className="fixed bottom-4 left-1/2 z-120 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tabular-nums text-white"
                            >
                                {previewData.index + 1} / {total}
                            </p>
                        </>
                    ) : null}
                </div>
            ) : null}
        </section>
    )
}
