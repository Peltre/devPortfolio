import { useState, useEffect } from "react"
import { Spino } from "./Spino"
import { scrollToId } from "../utils/scrollTo"

const LINKS = [
    { label: "Now", id: "now" },
    { label: "Projects", id: "work" },
    { label: "Experience", id: "experience" },
    { label: "Contact", id: "talk" },
]

function Navbar() {
    const [active, setActive] = useState("top")
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    // Sección activa. rootMargin en vez de threshold: así solo se marca la
    // sección que cruza el centro del viewport, y no dos a la vez.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id)
                })
            },
            { rootMargin: "-45% 0px -45% 0px" }
        )
        ;["top", ...LINKS.map((l) => l.id)].forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        const onScroll = () => setScrolled(document.documentElement.scrollTop > 24)
        window.addEventListener("scroll", onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    const go = (e, id) => {
        scrollToId(e, id)
        setActive(id)
        setOpen(false)
    }

    return (
        <nav className="nav" data-scrolled={scrolled} aria-label="Main">
            <div className="inner">
                {/* Solo la mascota: el nombre ya está en grande en el hero */}
                <a
                    href="#top"
                    className="brand hop"
                    onClick={(e) => go(e, "top")}
                    aria-label="Pedro Sotelo, back to top"
                >
                    <Spino className="spino--nav" />
                </a>

                <div className="navlinks" data-open={open}>
                    {LINKS.map(({ label, id }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            aria-current={active === id}
                            onClick={(e) => go(e, id)}
                        >
                            {label}
                        </a>
                    ))}
                    {/* Solo en el menú móvil; en escritorio el Blog va a la derecha */}
                    <a href="#/blog" className="nav-blog-m">
                        Blog
                    </a>
                </div>

                <div className="nav-side">
                    <a href="#/blog" className="nav-blog">
                        Blog
                    </a>
                    <a href="#talk" className="btn btn-sm btn-primary nav-cta" onClick={(e) => go(e, "talk")}>
                        Let's talk
                    </a>
                    <button
                        className="burger"
                        type="button"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span />
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
