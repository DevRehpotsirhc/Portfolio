import { useEffect, useEffectEvent, useRef } from "react"
import { ArrowControlButton } from "./ArrowControlButton"
import { useContent } from "../../hooks/useContent"
import { useImagePreview } from "../../hooks/useImagePreview"
import { useSwipe } from "../../hooks/useSwipe"

// Collage: in every group of five, the first image is large and the fourth one wide
const collageClass = (index) => ({ 0: "sm:col-span-2 sm:row-span-2", 3: "sm:col-span-2" }[index % 5] ?? "")

/** Collage of thumbnails; a click expands the image, with arrows, keys and swipes to move between them. */
export const ImageGallery = ({ images, name }) => {
    const t = useContent().ui.projects
    const thumbnailRefs = useRef([])
    const { preview, figureStyle, open, show, close } = useImagePreview()
    const isOpen = Boolean(preview)

    const move = (direction) => {
        if (!preview?.visible || images.length < 2) return
        const index = (preview.index + (direction === "next" ? 1 : -1) + images.length) % images.length
        show(index, thumbnailRefs.current[index])
    }
    const swipe = useSwipe(move)

    // Escape closes only the expanded image, not the modal behind it
    const onKeyDown = useEffectEvent((event) => {
        const direction = { ArrowRight: "next", ArrowLeft: "prev" }[event.key]
        if (!direction && event.key !== "Escape") return
        event.preventDefault()
        event.stopImmediatePropagation()
        if (direction) move(direction)
        else close()
    })

    useEffect(() => {
        if (!isOpen) return undefined
        const listener = (event) => onKeyDown(event)
        window.addEventListener("keydown", listener, true)
        return () => window.removeEventListener("keydown", listener, true)
    }, [isOpen])

    return (
        <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {images.map((image, index) => (
                    <figure
                        key={image}
                        className={`game-card group relative mb-1.5 min-h-24 cursor-pointer overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900/40 ${collageClass(index)}`}
                    >
                        <img
                            ref={(element) => { thumbnailRefs.current[index] = element }}
                            src={image}
                            alt={`${name} ${t.imageAlt.collection} ${index + 1}`}
                            loading="lazy"
                            onClick={(event) => open(index, event.currentTarget)}
                            onContextMenu={(event) => event.preventDefault()}
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                    </figure>
                ))}
            </div>

            {preview ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={t.expandedImageLabel}
                    onClick={close}
                    className={`fixed inset-0 z-110 transition-colors duration-200 ease-in-out ${preview.visible ? "bg-black/85 opacity-100" : "bg-black/0 opacity-0"}`}
                >
                    <figure
                        {...swipe}
                        className="fixed overflow-hidden rounded-2xl border border-white/20 bg-slate-900 shadow-2xl shadow-black/40 transition-[transform,opacity] ease-in-out will-change-transform"
                        style={figureStyle}
                    >
                        <img
                            src={images[preview.index]}
                            alt={`${name} ${t.imageAlt.expanded}`}
                            decoding="async"
                            draggable="false"
                            className="h-full w-full object-contain"
                        />
                    </figure>

                    {preview.visible && images.length > 1 ? (
                        // Clicks on the controls must not close the image
                        <div onClick={(event) => event.stopPropagation()}>
                            <ArrowControlButton variant="floating" direction="prev" ariaLabel={t.prevImage} onClick={() => move("prev")} className="left-3 sm:left-6" />
                            <ArrowControlButton variant="floating" direction="next" ariaLabel={t.nextImage} onClick={() => move("next")} className="right-3 sm:right-6" />
                            <p
                                aria-live="polite"
                                className="fixed bottom-4 left-1/2 z-120 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tabular-nums text-white"
                            >
                                {preview.index + 1} / {images.length}
                            </p>
                        </div>
                    ) : null}
                </div>
            ) : null}
        </>
    )
}
