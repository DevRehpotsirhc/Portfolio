import { useRef } from "react"
import { CompaniesMarquee } from "../components/layouts/CompaniesMarquee"
import { ExperienceTimeline } from "../components/layouts/ExperienceTimeline"
import { Footer } from "../components/layouts/Footer"
import { Header } from "../components/layouts/Header"
import { Projects } from "../components/layouts/Projects"
import { Skills } from "../components/layouts/Skills"
import { Welcome } from "../components/layouts/Welcome"
import { useInView } from "../hooks/useInView"

export const Page = () => {
    // The header appears once the contact buttons of the hero are out of sight
    const contactRef = useRef(null)
    const contactInView = useInView(contactRef, { once: false, initial: true, rootMargin: "0px" })

    return (
        <>
            <Header showHeader={!contactInView} />
            <Welcome contactRef={contactRef} />
            <ExperienceTimeline />
            <CompaniesMarquee />
            {/* Pinned together while Skills scrolls sideways, so the start of Projects stays in sight below */}
            <div data-skills-pin>
                <Skills />
                <Projects />
            </div>
            <Footer />
        </>
    )
}
