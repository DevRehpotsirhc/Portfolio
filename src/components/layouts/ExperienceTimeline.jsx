import { useRef } from "react"
import { Tag } from "../ui/Tag"
import { Reveal } from "../ui/Reveal"
import { useScrollProgress } from "../../hooks/useScrollProgress"
import { companies } from "../../data"
import { useContent } from "../../hooks/useContent"

const normalizeTimeline = (data) => {
    if (!data || typeof data !== "object") {
        return []
    }

    return Object.entries(data)
        .map(([order, item]) => ({
            order: Number(order),
            ...item
        }))
        .filter((item) => Number.isFinite(item.order))
        .sort((a, b) => b.order - a.order)
}

const logoByCompany = Object.fromEntries(
    Object.values(companies || {}).map((company) => [company.name, company.image])
)

export const ExperienceTimeline = ({ data }) => {
    const { experience, ui } = useContent()
    const experiences = normalizeTimeline(data ?? experience)
    const trackRef = useRef(null)
    useScrollProgress(trackRef)

    return (
        <section id="experience" style={{ "--render-estimate": "1050px" }} className="defer-render relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-8">
            <div className="mb-10 mt-14 flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-medium-500 dark:text-secundary-300">{ui.experience.eyebrow}</p>
                <h2 className="text-2xl font-semibold text-dark dark:text-white sm:text-3xl">{ui.experience.title}</h2>
            </div>

            {/* Mobile: one rail on the left. md+: rail in the centre, cards alternate sides */}
            <div ref={trackRef} className="relative pl-8 sm:pl-12 md:pl-0">
                <span aria-hidden="true" className="absolute left-2.75 top-2 bottom-2 w-0.5 rounded-full bg-medium-200/80 dark:bg-secundary-800/80 md:left-1/2 md:-translate-x-1/2"></span>
                {/* Progress line: draws down the track as you read */}
                <span aria-hidden="true" className="timeline-progress absolute left-2.75 top-2 bottom-2 w-0.5 rounded-full bg-linear-to-b from-medium-500 via-medium-500 to-medium-500/0 dark:from-secundary-400 dark:via-secundary-400 dark:to-secundary-400/0 md:left-1/2 md:-translate-x-1/2"></span>

                {experiences.map((item, index) => {
                    const logo = logoByCompany[item.company]
                    const isLeft = index % 2 === 0

                    return (
                        <Reveal as="article" from={isLeft ? "left" : "right"} key={`${item.order}-${item.company}`} className="relative mb-8 last:mb-0 md:grid md:grid-cols-2 md:gap-16">
                            <span aria-hidden="true" className="timeline-dot absolute -left-8 top-7 ml-1.25 size-3.5 rounded-full border-[3px] border-white bg-medium-500 shadow-sm dark:border-background-dark dark:bg-secundary-400 sm:-left-12 md:left-1/2 md:ml-0 md:-translate-x-1/2"></span>

                            <div className={isLeft ? "md:col-start-1" : "md:col-start-2"}>
                                <div className="@container game-card rounded-2xl bg-white/85 p-5 backdrop-blur-sm dark:bg-dark/30 sm:p-6">
                                    <div className="flex flex-wrap items-start gap-4">
                                        {logo ? (
                                            <div className="size-12 shrink-0 place-items-center">
                                                <img src={logo} alt="" loading="lazy" decoding="async" className="size-full object-contain" />
                                            </div>
                                        ) : null}

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-lg font-semibold leading-tight text-dark dark:text-white sm:text-xl" translate="no">{item.company}</h3>
                                            <p className="mt-1 text-sm font-medium text-medium-600 dark:text-secundary-300">{item.position}</p>
                                        </div>

                                        <span className="game-chip rounded-md border-medium-200 border-b-medium-300 bg-medium-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-medium-700 dark:border-secundary-800 dark:border-b-secundary-700 dark:bg-secundary-900 dark:text-secundary-200">{item.years}</span>
                                    </div>

                                    <p className="mt-4 max-w-[68ch] text-sm leading-6 text-slate-600 text-pretty dark:text-slate-300">{item.desc}</p>

                                    {item.kpis?.length ? (
                                        <dl aria-label={ui.experience.kpisLabel} className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-medium-100 bg-medium-100 dark:border-secundary-800 dark:bg-secundary-800 @md:grid-cols-3">
                                            {item.kpis.map((kpi) => (
                                                <div key={`${item.company}-${kpi.label}`} className="flex flex-col-reverse justify-end gap-1 bg-medium-50 px-4 py-3 dark:bg-secundary-950">
                                                    <dt className="text-xs font-medium leading-4 text-slate-700 dark:text-slate-200">
                                                        {kpi.label}
                                                        {kpi.detail ? <span className="mt-1 block text-[11px] font-normal leading-4 text-slate-600 dark:text-slate-400">{kpi.detail}</span> : null}
                                                    </dt>
                                                    <dd className="text-2xl font-semibold tabular-nums tracking-tight text-medium-700 dark:text-secundary-200">{kpi.value}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    ) : null}

                                    {item.technologies?.length ? (
                                        <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-secundary-800/70">
                                            {item.technologies.map((tech) => (
                                                <Tag key={`${item.company}-${tech}`}><span translate="no">{tech}</span></Tag>
                                            ))}
                                        </ul>
                                    ) : null}
                                </div>
                            </div>
                        </Reveal>
                    )
                })}
            </div>
        </section>
    )
}
