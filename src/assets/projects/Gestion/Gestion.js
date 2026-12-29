import gestion3 from "./gestion3.webp"
import gestion4 from "./gestion4.webp"
import gestion5 from "./gestion5.webp"
import gestion6 from "./gestion6.webp"
import { LayoutTemplate, MonitorSmartphone, RefreshCw, Target } from "lucide-react"

const projectsData = {
    "Landing Page Website": {
        id: "gestion",
        slideDurationSeconds: 5,
        category: "WordPress Landing Page Management",
        longDescription:
            "Gestion represents the administration and continuous optimization of a corporate landing page built with WordPress and Elementor. The project focuses on visual editing, content structure, responsive behavior, and conversion-oriented improvements to keep the page aligned with branding and business goals.",
        stack: [
            "WordPress", "Elementor", "HTML5", "CSS3"
        ],
        highlights: [
            { icon: LayoutTemplate, title: "Landing page sections", detail: "Created and maintained using Elementor" },
            { icon: Target, title: "Conversion-focused design", detail: "Visual and structural optimization for user experience" },
            { icon: MonitorSmartphone, title: "Responsive adjustments", detail: "Desktop, tablet, and mobile devices" },
            { icon: RefreshCw, title: "Consistent content", detail: "Updates aligned with the layout and design system" }
        ],
        links: [],
        collections: [
            gestion3,
            gestion4,
            gestion5,
            gestion6
        ],
        slides: {
            [gestion3]: "Elementor editor workspace with structured sections for key landing content.",
            [gestion4]: "Design and content blocks aligned with branding and campaign messaging.",
            [gestion5]: "Responsive tuning to ensure visual consistency across all device breakpoints.",
            [gestion6]: "Final landing page flow optimized for clarity, engagement, and conversion."
        }
    }
}

export default projectsData