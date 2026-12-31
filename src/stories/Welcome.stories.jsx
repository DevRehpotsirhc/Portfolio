import { useRef } from "react";
import { Welcome } from "../components/layouts/Welcome";
import { Header } from "../components/layouts/Header"
import { Footer } from "../components/layouts/Footer"
import { useInView } from "../hooks/useInView"

export default {
    title: "Layouts/Welcome",
    component: Welcome,
    parameters: {
        layout: "fullscreen",
        viewport: {
            defaultViewport: "responsive",
        },
    },
};

export const Default = () => {
    return (
        <div className="sticky min-h-dvh size-full bg-background-light dark:bg-background-dark">
            <Welcome />
        </div>
    )
}

export const Content = () => {
    const contactRef = useRef(null)
    const contactInView = useInView(contactRef, { once: false, initial: true, rootMargin: "0px" })

    return (
        <div className="sticky min-h-dvh size-full bg-background-light dark:bg-background-dark overflow-hidden">
            <Header showHeader={!contactInView} />

            <Welcome redirectUrl={"#redirect"} contactRef={contactRef} />

            <h1 id="redirect">Redirect</h1>
            <p className="text-black dark:text-white">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur asperiores ad a, sed suscipit, alias iure dolorem rerum odio eum incidunt doloremque non aliquid omnis nobis in harum, magnam facere.
                Explicabo odit quas hic! Dolorem vitae rem facilis quam doloremque. Nemo perferendis fugit harum ad earum quia qui pariatur similique. Eum perspiciatis culpa veniam voluptates asperiores eos accusamus illum incidunt.
            </p>
            <div className="block h-dvh w-full"></div>
            <Footer />
        </div>
    )
}
