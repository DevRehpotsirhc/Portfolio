import { useMemo, useRef } from "react"
import { useInView } from "../../hooks/useInView"
import { Card } from "../ui/Card"
import { portfolioLanguages as languagesData, ui } from "../../data"

const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"]
const t = ui.skills.languages

/* How many CEFR steps are reached: native speakers fill the whole scale */
const stepsReached = (language) => {
    if (/native/i.test(language.level)) return CEFR.length
    const index = CEFR.indexOf(String(language.level).toUpperCase())
    return index >= 0 ? index + 1 : Math.round((language.proficiency || 0) * CEFR.length)
}

/* "Upper Intermediate (B2)" -> "Upper Intermediate"; hidden when it only repeats the level */
const descriptorOf = (language) => {
    const text = String(language.cvLevel || "").replace(/\s*\(.*?\)\s*/g, "").trim()
    return text && text.toLowerCase() !== String(language.level).toLowerCase() ? text : ""
}

export const Languages = ({ showTitle = true }) => {
    const languages = useMemo(() => languagesData, [])
    const listRef = useRef(null)
    const inView = useInView(listRef)

    return (
        <article className="game-panel rounded-2xl bg-white/80 p-5 backdrop-blur-sm dark:bg-dark/30">
            {showTitle ? <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white">{t.title}</h3> : null}

            <div ref={listRef} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {languages.map((language) => {
                    const reached = stepsReached(language)
                    const isNative = reached === CEFR.length && /native/i.test(language.level)
                    const descriptor = descriptorOf(language)

                    return (
                        <Card
                            key={language.language}
                            data-native={isNative}
                            className="language-card overflow-hidden rounded-xl bg-slate-50/80 p-5 dark:bg-dark/40"
                        >
                            {/* Oversized, faded flag bleeding off the corner gives each card its own colour */}
                            {language.flag ? (
                                <img
                                    src={language.flag}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                    className="pointer-events-none absolute -right-12 -top-14 -z-10 size-44 rounded-full object-cover opacity-[0.13] blur-[2px] dark:opacity-[0.1]"
                                />
                            ) : null}

                            <div className="flex w-full items-start justify-between gap-4 text-left">
                                <div className="flex min-w-0 items-center gap-3">
                                    {language.flag ? (
                                        <img
                                            src={language.flag}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="size-12 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-white outline outline-slate-300 dark:ring-dark dark:outline-slate-600"
                                        />
                                    ) : null}
                                    <div className="min-w-0">
                                        <p className="text-lg font-semibold leading-tight text-slate-800 dark:text-slate-100">{language.language}</p>
                                        {descriptor ? <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{descriptor}</p> : null}
                                    </div>
                                </div>

                                {/* The level is the headline of the card */}
                                <p className="language-level game-chip shrink-0 rounded-xl px-3.5 py-1.5 text-2xl font-extrabold leading-none tracking-tight tabular-nums">
                                    <span className="sr-only">{t.levelPrefix} </span>
                                    <span translate="no">{language.level}</span>
                                </p>
                            </div>

                            {/* CEFR scale: one segment per step, filled up to the level */}
                            <div className="mt-5 w-full" role="img" aria-label={`${t.proficiency}: ${language.level}`}>
                                <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
                                    {CEFR.map((step, index) => {
                                        const filled = index < reached
                                        const current = index === reached - 1

                                        return (
                                            <div key={step} className="flex flex-col gap-1.5">
                                                <span className="h-2.5 overflow-hidden rounded-full bg-slate-200 shadow-[inset_0_1px_2px_rgb(15_23_42/0.15)] dark:bg-slate-800">
                                                    {filled ? (
                                                        <span
                                                            className="cefr-fill block h-full rounded-full"
                                                            data-on={inView}
                                                            style={{ "--i": index }}
                                                        />
                                                    ) : null}
                                                </span>
                                                <span className={`text-center text-[11px] tabular-nums ${current ? "font-bold text-slate-800 dark:text-white" : filled ? "font-medium text-slate-600 dark:text-slate-300" : "text-slate-400 dark:text-slate-500"}`}>
                                                    {step}
                                                </span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </article>
    )
}
