import microplusLogo from "../assets/logos/microplus.webp"
import softtekLogo from "../assets/logos/softtek.svg"
import tecLogo from "../assets/logos/tec.svg"

// Más reciente primero. current: el puesto actual (punto y fechas en ámbar).
// detail: la nota de la fila; description y tools: lo que se ve al desplegarla.
export const experience = [
    {
        from: "Jul 2026",
        to: "Present",
        current: true,
        org: "Microplus",
        role: "Automation & BI Engineer",
        detail: "Internal apps, automations and reporting on Power Platform and Azure.",
        description:
            "Build the internal tooling the company runs on: apps in Power Apps, flows in Power Automate that take manual processes off people's desks, and Power BI reporting on data that lives in PostgreSQL and Azure. Where the low-code tools run out, I drop into code, with Claude Console for the parts that need AI.",
        tools: ["Power BI", "Power Apps", "Power Automate", "Azure", "PostgreSQL", "Claude Console"],
        logoSrc: microplusLogo,
        color: "#f59e0b",
    },
    {
        from: "2025",
        to: "2026",
        org: "Softtek × Tec",
        role: "Capstone · Scrum Master & Dev",
        detail: "Led the capstone team as Scrum Master.",
        description:
            "Semester-long capstone built in partnership with Softtek, not an internal role. Led the team as Scrum Master and developer, wiring Softtek's Frida AI, Firebase auth and IoT data into a single project-management board.",
        tools: ["Scrum", "React", "Firebase", "Frida AI", "IoT"],
        logoSrc: softtekLogo,
        color: "#a78bfa",
    },
    {
        from: "2022",
        to: "Jul 2026",
        org: "Tec de Monterrey",
        role: "BS Computer Technology Eng.",
        detail: "Graduated July 2026.",
        description:
            "Bachelor's in Computer Technology Engineering, graduated July 2026, closing with a capstone built in partnership with Softtek.",
        tools: [],
        logoSrc: tecLogo,
        color: "#f472b6",
    },
]
