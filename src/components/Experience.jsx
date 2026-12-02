import { useState } from "react"
import { m } from "motion/react"
import { experience } from "../data/experience"
import { EASE } from "../utils/motion"
import SectionHead from "./SectionHead"
import Tags from "./Tags"
import { ChevronDown } from "./Icons"

// m directamente en vez de <Reveal stagger>: Reveal mete un div por hijo y
// dentro de un <ol> solo puede haber <li>
const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
}

const row = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

function Job({ job, index, open, onToggle }) {
    const panelId = `xp-panel-${index}`
    const buttonId = `xp-button-${index}`

    return (
        <m.li className={`xp-item ${open ? "is-open" : ""}`} style={{ "--c": job.color }} variants={row}>
            <h3 className="xp-h">
                <button
                    type="button"
                    id={buttonId}
                    className="xp-row"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={onToggle}
                >
                    <span className={`xp-when ${job.current ? "now" : ""}`}>
                        {job.current && <i aria-hidden="true" />}
                        {job.from} — {job.to}
                    </span>
                    <span className="xp-org">
                        <span className="logo">
                            <img src={job.logoSrc} alt="" loading="lazy" />
                        </span>
                        {job.org}
                    </span>
                    <span className="xp-role">{job.role}</span>
                    <span className="xp-note">{job.detail}</span>
                    <span className="xp-chev" aria-hidden="true">
                        <ChevronDown size={16} />
                    </span>
                </button>
            </h3>

            <div className="xp-panel" id={panelId} role="region" aria-labelledby={buttonId} inert={!open}>
                <div className="xp-panel-in">
                    <div className="xp-detail">
                        <p>{job.description}</p>
                        {job.tools.length > 0 && <Tags tags={job.tools} />}
                    </div>
                </div>
            </div>
        </m.li>
    )
}

function Experience() {
    // El puesto actual arranca abierto: así se nota que las filas se despliegan
    const [open, setOpen] = useState(() => new Set([experience.findIndex((j) => j.current)]))

    const toggle = (i) =>
        setOpen((prev) => {
            const next = new Set(prev)
            if (next.has(i)) next.delete(i)
            else next.add(i)
            return next
        })

    return (
        <section className="band band--xp" id="experience">
            <div className="inner">
                <SectionHead label="Experience" color="var(--amber)" title="Where I've been" />

                <m.ol
                    className="xp-list"
                    variants={list}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {experience.map((job, i) => (
                        <Job
                            key={`${job.org}-${job.from}`}
                            job={job}
                            index={i}
                            open={open.has(i)}
                            onToggle={() => toggle(i)}
                        />
                    ))}
                </m.ol>
            </div>
        </section>
    )
}

export default Experience
