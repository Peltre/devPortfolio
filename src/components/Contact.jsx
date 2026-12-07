import { useState } from "react"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"
import { Mail, Download, ArrowUpRight } from "./Icons"
import { contact } from "../data/contact"
import { socials } from "../data/socials"

function CopyEmail({ email }) {
    const [label, setLabel] = useState("Copy email")

    const flash = (text) => {
        setLabel(text)
        setTimeout(() => setLabel("Copy email"), 1800)
    }

    // Sin API de portapapeles (http, permisos denegados): copia desde un textarea temporal
    const legacyCopy = () => {
        const area = document.createElement("textarea")
        area.value = email
        area.setAttribute("readonly", "")
        area.style.cssText = "position: fixed; opacity: 0"
        document.body.append(area)
        area.select()
        const ok = document.execCommand("copy")
        area.remove()
        flash(ok ? "Copied!" : "Couldn't copy")
    }

    const copy = () => {
        if (!navigator.clipboard?.writeText) return legacyCopy()
        navigator.clipboard.writeText(email).then(() => flash("Copied!"), legacyCopy)
    }

    return (
        <button type="button" className="btn btn-quiet" onClick={copy}>
            {label}
        </button>
    )
}

function Contact() {
    return (
        <section className="talk" id="talk">
            <div className="inner">
                <SectionHead label="Contact" color="var(--violet)" />

                <div className="grid talk-grid">
                    <Reveal className="talk-copy">
                        <h2>
                            Let's build <span className="grad">something.</span>
                        </h2>
                        <p>
                            I'm looking for a team where I can ship real product and keep learning.
                            Web apps, internal tools, or a weird mix of both.
                        </p>
                        <div className="actions">
                            <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                                <Mail />
                                Email me
                            </a>
                            <CopyEmail email={contact.email} />
                            {contact.cv && (
                                <a className="btn btn-quiet" href={contact.cv} download>
                                    <Download />
                                    Download CV
                                </a>
                            )}
                        </div>
                    </Reveal>

                    <Reveal className="talk-side" delay={120}>
                        {socials.map(({ label, href, Icon }) => (
                            <a key={label} className="soc-row" href={href} target="_blank" rel="noopener noreferrer">
                                <Icon />
                                {label}
                                <ArrowUpRight className="arr" />
                            </a>
                        ))}
                        <p className="where">
                            {contact.location} · {contact.timezone} · {contact.responseTime}
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

export default Contact
