import { ContactLinks } from "../ui/ContactLinks"
import { DownloadCVButton } from "../ui/DownloadCVButton"
import { useContent } from "../../hooks/useContent"

export const Contact = () => {
    const { label, shortLabel } = useContent().contact.downloadCV

    return (
        <>
            <DownloadCVButton className="max-w-50" insideStyle="h-10 w-full! max-w-50 max-[308px]:[&_svg]:stroke-3">
                <p className="text-xs font-semibold text-nowrap max-[316px]:hidden">{label}</p>
                <p className="text-xs font-semibold text-nowrap min-[316px]:hidden">{shortLabel}</p>
            </DownloadCVButton>
            <div className="flex items-center gap-1 min-[400px]:gap-2">
                <ContactLinks />
            </div>
        </>
    )
}
