import { createContext, useContext } from "react"

export const DarkmodeContext = createContext()

/** [isDark, setIsDark] */
export const useDarkmodeContext = () => useContext(DarkmodeContext)
