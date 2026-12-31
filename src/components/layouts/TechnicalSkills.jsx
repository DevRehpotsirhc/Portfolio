import { useState } from "react"
import { Card } from "../ui/Card"
import { Modal } from "../ui/Modal"
import { Panel } from "../ui/Panel"
import { Reveal } from "../ui/Reveal"
import { techAreas, techCatalog } from "../../techCatalog"
import { useContent } from "../../hooks/useContent"

const revealDelay = (index) => Math.min(index * 60, 300)

const TechCard = ({ tech, className, imageClassName, textClassName }) => (
    <Card className={`justify-center gap-2 rounded-xl px-3 ${className}`} lightBg={tech.light} darkBg={tech.dark}>
        <img
            src={tech.icon}
            alt={`${tech.name} logo`}
            className={`object-contain ${imageClassName} ${tech.keepOriginalColors ? "" : "brightness-0 dark:invert"}`}
            loading="lazy"
        />
        <p className={`text-slate-700 dark:text-slate-200 ${textClassName}`}><span translate="no">{tech.name}</span></p>
    </Card>
)

const TapHand = () => (
    <span className="show-all-hand" aria-hidden="true">
        <svg viewBox="0 0 64 78" focusable="false">
            <g fill="currentColor">
                <rect x="6" y="34" width="54" height="42" rx="17" />
                <rect x="2" y="46" width="13" height="24" rx="6.5" transform="rotate(-22 8.5 58)" />
                <rect x="8" y="4" width="12" height="46" rx="6" />
                <rect x="22" y="12" width="12" height="38" rx="6" />
                <rect x="36" y="17" width="12" height="33" rx="6" />
                <rect x="50" y="24" width="11" height="27" rx="5.5" />
            </g>
        </svg>
        <span className="show-hand-tip" />
    </span>
)

export const TechnicalSkills = () => {
    const { areaLabel, ui } = useContent()
    const t = ui.skills.technical
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            <Panel>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                    {techCatalog.Main.map((tech, index) => (
                        <Reveal key={tech.name} className="flex" delay={revealDelay(index)}>
                            <TechCard
                                tech={tech}
                                className="group min-h-28 py-4"
                                imageClassName="mb-1 size-14 transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                                textClassName="text-sm font-semibold"
                            />
                        </Reveal>
                    ))}

                    <Reveal className="flex" delay={revealDelay(techCatalog.Main.length)}>
                        <Card
                            as="button"
                            title={t.showAllTitle}
                            onClick={() => setIsModalOpen(true)}
                            className="group relative flex w-full min-h-25 items-center justify-center text-center transition-all duration-200 hover:-translate-y-0.5 show-all-hint"
                        >
                            <TapHand />
                            <p className="text-xl show-all-tap">{t.showAll}</p>
                        </Card>
                    </Reveal>
                </div>
            </Panel>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} subtitle={t.modalSubtitle} title={t.modalTitle}>
                {techAreas.map(([area, items]) => (
                    <section key={area}>
                        <h5 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-slate-700 dark:text-slate-200">{areaLabel(area)}</h5>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                            {items.map((tech) => (
                                <TechCard key={tech.name} tech={tech} className="min-h-24 py-3" imageClassName="size-12" textClassName="text-xs font-medium" />
                            ))}
                        </div>
                    </section>
                ))}
            </Modal>
        </>
    )
}
