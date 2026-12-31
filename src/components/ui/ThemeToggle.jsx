import { Moon, Sun } from "lucide-react"
import { useContent } from "../../hooks/useContent"
import { useDarkmodeContext } from "../../hooks/useDarkmode"
import { Toggle } from "./Toggle"

/** Light / dark mode switch of the site. */
export const ThemeToggle = () => {
    const { ui } = useContent()
    const [darkMode, setDarkMode] = useDarkmodeContext()

    return (
        <Toggle
            inactiveStyle="bg-dark!"
            activeIcon={<Sun className="text-amber-300 stroke-[2.8px]" />}
            inactiveIcon={<Moon className="text-slate-200 stroke-[2.8px]" />}
            value={darkMode}
            onChange={setDarkMode}
            title={ui.darkModeTitle}
        />
    )
}
