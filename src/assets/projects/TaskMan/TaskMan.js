import TaskMan from "./TaskMan.webp"
import TaskMan4 from "./TaskMan4.webp"
import { CalendarClock, ClipboardList, Network, Printer } from "lucide-react"

const projectsData = {
    "TaskMan - Bot": {
        id: "taskman",
        slideDurationSeconds: 7,
        category: "WAN Network Automation & Monitoring",
        longDescription:
            "TaskMan is an operations bot built to reduce response times across enterprise WAN infrastructure. It automates service health reporting, generates connected-device inventories, and consolidates critical diagnostics such as active ports, MAC address, IP, and latency. It also scrapes corporate printers to report real-time status and enable preventive action before incidents impact operations.",
        stack: [
            "Python", "Playwright", "Bash", "crontab", "Git", "GitHub", "TKinter", "Docker"
        ],
        highlights: [
            { icon: CalendarClock, title: "Automated WAN reports", detail: "Service status on scheduled windows" },
            { icon: Network, title: "Endpoint inventory", detail: "Active ports, MAC, IP, and latency" },
            { icon: Printer, title: "Printer scraping", detail: "Early incident detection on enterprise printers" },
            { icon: ClipboardList, title: "Centralized evidence", detail: "Operational data for support and decision-making" }
        ],
        links: [
            { label: "Private Repository", href: "", isPrivate: true }
        ],
        collections: [
            TaskMan,
            TaskMan4
        ],
        slides: {
            [TaskMan]: "Main bot workspace showing run history and overall network check health.",
            [TaskMan4]: "Monitoring panel for event tracking and incident prioritization."
        }
    }
}

export default projectsData
