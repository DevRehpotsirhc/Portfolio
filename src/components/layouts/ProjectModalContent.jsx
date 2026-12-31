import { useState } from "react"
import { Alert } from "../ui/Alert"
import { ImageGallery } from "../ui/ImageGallery"
import { groupStackByArea } from "../../techCatalog"
import { useContent } from "../../hooks/useContent"

const DetailSection = ({ title, titleGap = "mb-3", children }) => (
    <article>
        <h5 className={`text-xs font-semibold uppercase tracking-[0.22em] text-medium-500 dark:text-secundary-300 ${titleGap}`}>{title}</h5>
        {children}
    </article>
)

const StackItem = ({ name, icon, light, dark }) => (
    <li className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
        <span
            aria-hidden="true"
            style={{ "--tech-light": light, "--tech-dark": dark }}
            className={`flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                icon ? "bg-(--tech-light) dark:bg-(--tech-dark)" : "bg-slate-300 dark:bg-slate-700"
            }`}
        >
            {icon ? <img src={icon} alt="" className="size-4.5 object-contain brightness-0 dark:invert" /> : name.charAt(0).toUpperCase()}
        </span>
        <span translate="no">{name}</span>
    </li>
)

const Highlight = ({ icon: Icon, title, detail }) => (
    <li className="flex items-start gap-3.5">
        <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-b-4 border-medium-700 bg-medium-500 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] dark:border-secundary-800 dark:bg-secundary-700"
        >
            <Icon className="size-5" />
        </span>
        <div className="min-w-0">
            <p className="text-base font-semibold leading-snug text-dark dark:text-white">{title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{detail}</p>
        </div>
    </li>
)

/** Private links don't navigate: they call `onPrivate`. */
const ProjectLink = ({ href, label, isPrivate, onPrivate }) => {
    const behavior = isPrivate
        ? { href: "#", onClick: (event) => { event.preventDefault(); onPrivate() } }
        : { href, target: "_blank", rel: "noreferrer" }

    return (
        <a
            {...behavior}
            className="inline-block rounded-lg border border-b-4 border-medium-700 bg-medium-500 px-3 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] transition-[translate,border-width,background-color] duration-200 hover:-translate-y-0.5 hover:bg-medium-600 active:translate-y-0.5 active:border-b-2 active:duration-75 dark:border-secundary-800 dark:bg-secundary-600 dark:hover:bg-secundary-700"
        >
            {label}
        </a>
    )
}

export const ProjectModalContent = ({ project }) => {
    const { areaLabel, ui } = useContent()
    const t = ui.projects
    const [showPrivateAlert, setShowPrivateAlert] = useState(false)
    const { name, longDescription, stack, highlights, collections, links } = project

    return (
        <section className="space-y-7">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{longDescription}</p>

            {stack?.length ? (
                <DetailSection title={t.sections.stack}>
                    <dl className="divide-y divide-slate-300/80 border-y border-slate-300/80 dark:divide-slate-700/70 dark:border-slate-700/70">
                        {groupStackByArea(stack).map(([area, items]) => (
                            <div key={area} className="grid gap-x-4 gap-y-2 py-3 sm:grid-cols-[9rem_1fr]">
                                <dt className="text-sm sm:leading-7 text-slate-600 dark:text-slate-400">{areaLabel(area)}</dt>
                                <dd>
                                    <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                                        {items.map((tech) => <StackItem key={tech.name} {...tech} />)}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </DetailSection>
            ) : null}

            {highlights?.length ? (
                <DetailSection title={t.sections.highlights}>
                    <ul className="grid gap-x-8 gap-y-5 pt-1 sm:grid-cols-2">
                        {highlights.map((highlight) => <Highlight key={highlight.title} {...highlight} />)}
                    </ul>
                </DetailSection>
            ) : null}

            {collections?.length ? (
                <DetailSection title={t.sections.collection} titleGap="mb-2">
                    <ImageGallery images={collections} name={name} />
                </DetailSection>
            ) : null}

            {links?.length ? (
                <DetailSection title={t.sections.links} titleGap="mb-2">
                    <div className="flex flex-wrap gap-2">
                        {links.map((link) => (
                            <ProjectLink key={link.href || link.label} {...link} onPrivate={() => setShowPrivateAlert(true)} />
                        ))}
                    </div>
                </DetailSection>
            ) : null}

            <Alert isOpen={showPrivateAlert} onClose={() => setShowPrivateAlert(false)} {...t.privateLinkAlert} />
        </section>
    )
}
