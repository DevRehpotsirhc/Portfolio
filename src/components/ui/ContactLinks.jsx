import { Github, Linkedin, Mail } from "lucide-react"
import { useContent } from "../../hooks/useContent"
import { WhatsappIcon } from "./WhatsappIcon"

const ContactLink = ({ href, title, className, children }) => (
    <a
        href={href}
        target="_blank"
        title={title}
        className={`flex size-9.5 cursor-pointer items-center justify-center rounded-lg border border-b-4 p-1 text-slate-100 shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 active:duration-75 ${className}`}
    >
        {children}
    </a>
)

/** Email, LinkedIn, GitHub and WhatsApp buttons. */
export const ContactLinks = () => {
    const { contact, whatsappHref } = useContent()

    return (
        <>
            <ContactLink {...contact.email} className="border-complementary-600 bg-complementary-400 hover:shadow-complementary-700 dark:hover:shadow-complementary-300">
                <Mail />
            </ContactLink>
            <ContactLink {...contact.linkedin} className="border-primary-600 bg-primary-400 hover:shadow-primary-600 dark:hover:shadow-primary-300">
                <Linkedin />
            </ContactLink>
            <ContactLink {...contact.github} className="border-primary-900 bg-black hover:shadow-slate-800 dark:hover:shadow-slate-400">
                <Github />
            </ContactLink>
            <ContactLink title={contact.whatsapp.title} href={whatsappHref} className="border-lime-900 bg-lime-600 hover:shadow-lime-800 dark:hover:shadow-lime-500">
                <WhatsappIcon className="size-6" />
            </ContactLink>
        </>
    )
}
