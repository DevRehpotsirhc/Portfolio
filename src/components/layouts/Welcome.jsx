import { ChevronsDown } from "lucide-react"
import { Contact } from "./Contact"
import { HeroGears } from "../ui/HeroGears"
import { LanguageLink } from "../ui/LanguageLink"
import { Tag } from "../ui/Tag"
import { ThemeToggle } from "../ui/ThemeToggle"
import { useContent } from "../../hooks/useContent"
import { scrollToSection } from "../../hooks/scrollToSection"

const BALLS = Array.from({ length: 8 }, (_, i) => i)

export const Welcome = ({ contactRef, redirectUrl = "#experience" }) => {
    const { profile, ui } = useContent()

    return (
        <main id="about" className="relative block size-full h-svh w-full">
            <div className="background">
                {BALLS.map((i) => <span key={i} className="ball" />)}
            </div>
            <section className="absolute text-dark dark:text-white inset-0 flex flex-col items-start min-[700px]:items-center justify-center p-2 min-[320px]:p-5 min-[400px]:pt-12 min-[700px]:p-12 size-full h-svh w-full overflow-y-auto overflow-x-hidden">
                <div className="flex relative min-[700px]:h-20 w-full max-w-250 items-end-safe align-middle">
                    <article className="absolute -top-10 right-0 min-[700px]:right-5 z-50 flex items-center gap-3">
                        <LanguageLink />
                        <ThemeToggle />
                    </article>
                </div>
                <div className="flex relative w-full max-[700px]:flex-col max-w-250 items-center justify-center">
                    <div className="flex w-full min-[700px]:mr-5 min-[700px]:w-[30%] min-[700px]:shrink-0 items-center justify-center">
                        <HeroGears />
                    </div>
                    <div className="flex flex-col w-full min-[700px]:flex-1 min-w-0 gap-3">
                        <h1 className="hero-rise text-2xl min-[300px]:text-3xl min-[500px]:text-5xl font-semibold tracking-widest"><span translate="no">{profile.name}</span></h1>
                        <p className="hero-rise text-sm min-[400px]:text-base" style={{ "--rise-delay": "120ms" }}>
                            {profile.summary}
                        </p>
                        <ul className="hero-rise flex flex-wrap gap-1 self-start" style={{ "--rise-delay": "220ms" }}>
                            {profile.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                        </ul>
                        <article ref={contactRef} style={{ "--rise-delay": "320ms" }} className="hero-rise flex max-[250px]:flex-col max-[400px]:max-w-42 max-[250px]:m-auto gap-1 min-[400px]:gap-2">
                            <Contact />
                        </article>
                    </div>
                </div>
                <a
                    href={redirectUrl}
                    onClick={(event) => {
                        event.preventDefault()
                        scrollToSection(redirectUrl)
                    }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 flex h-[10svh] w-fit items-center justify-center bg-transparent cursor-pointer px-2"
                >
                    <span className="flex flex-col items-center size-fit px-2">{ui.welcome.scrollMore}<ChevronsDown className="scroll-cue size-7" /></span>
                </a>
            </section>
        </main>
    )
}
