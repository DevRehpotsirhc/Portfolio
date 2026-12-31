import { ArrowDownToLine } from "lucide-react"
import { useContent } from "../../hooks/useContent"
import { useDarkmodeContext } from "../../hooks/useDarkmode"
import { useDownloadCV } from "../../hooks/useDownloadCV"
import { Button } from "./Button"

/** Downloads the CV in the language of the page. `children` replaces the default label. */
export const DownloadCVButton = ({ className = "", insideStyle = "", children }) => {
    const { label } = useContent().contact.downloadCV
    const [darkMode] = useDarkmodeContext()
    const downloadCV = useDownloadCV()

    return (
        <Button
            style={darkMode ? "secundary" : "medium"}
            title={label}
            others={`w-full! m-0! p-0! ${className}`}
            insideStyle={insideStyle}
            inside={
                <span className="flex items-center gap-1">
                    <ArrowDownToLine className="size-5 min-[980px]:size-6" />
                    {children ?? <p>{label}</p>}
                </span>
            }
            onClick={downloadCV}
        />
    )
}
