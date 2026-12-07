import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6"

// Una sola lista para el hero, contacto y la tarjeta "More of my work".
export const socials = [
    { label: "GitHub", href: "https://github.com/Peltre", Icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pedroj-sotelo-arce", Icon: FaLinkedin },
    { label: "Twitter", href: "https://x.com/dakkardd", Icon: FaXTwitter },
]

export const social = (label) => socials.find((s) => s.label === label)
