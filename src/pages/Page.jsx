import { useEffect, useState, useRef } from "react";
import { Welcome } from "../components/layouts/Welcome";
import { Header } from "../components/layouts/Header"
import { Footer } from "../components/layouts/Footer"
import { ExperienceTimeline } from "../components/layouts/ExperienceTimeline"
import { CompaniesMarquee } from "../components/layouts/CompaniesMarquee"
import { Skills } from "../components/layouts/Skills"
import { Projects } from "../components/layouts/Projects"


export const Page = () => {
    const contactRef = useRef(null)
    const [showHeader, setShowHeader] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setShowHeader(!entry.isIntersecting)
            },
            { threshold: 0.1 }
        )

        if (contactRef.current) observer.observe(contactRef.current)

        return () => observer.disconnect()
    }, [])

    return (
        <>
            <Header
                about="#about"
                experience="#experience"
                skills="#skills"
                projects="#projects"
                showHeader={showHeader}
                className={`${showHeader ? "animation-open" : "-translate-y-25 transform transition-all duration-300"}`}
            />

            <Welcome redirectUrl={"#experience"} contactRef={contactRef} />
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