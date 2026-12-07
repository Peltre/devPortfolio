// Único punto de entrada de iconos: los propios (inline) y los de lucide y react-icons
export { Box as Cube, ChevronDown, ChevronLeft, ChevronRight, Info, Maximize2, X } from "lucide-react"
export { FaGithub as Github } from "react-icons/fa6"

const base = { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": "true" }
const stroke = {
    ...base,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
}

export const ArrowRight = (p) => (
    <svg {...base} fill="currentColor" {...p}>
        <path d="M13.2 5.6 20 12l-6.8 6.4-1.4-1.5 4.1-3.9H4v-2h11.9l-4.1-3.9 1.4-1.5Z" />
    </svg>
)

export const ArrowUpRight = (p) => (
    <svg {...stroke} {...p}>
        <path d="M7 17 17 7M8 7h9v9" />
    </svg>
)

export const Mail = (p) => (
    <svg {...base} fill="currentColor" {...p}>
        <path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1Zm1.6 2L12 12.2 19.4 7H4.6ZM4 8.9V17h16V8.9l-8 5.6-8-5.6Z" />
    </svg>
)

export const Download = (p) => (
    <svg {...base} fill="currentColor" {...p}>
        <path d="M13 3v8.2l3.1-3.1 1.4 1.4L12 15l-5.5-5.5 1.4-1.4L11 11.2V3h2ZM5 17h14v2H5v-2Z" />
    </svg>
)

export const MapPin = (p) => (
    <svg {...stroke} {...p}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
)

export const Star = (p) => (
    <svg {...base} fill="currentColor" {...p}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
)
