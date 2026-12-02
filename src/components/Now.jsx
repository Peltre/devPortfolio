import { useState, useEffect } from "react"
import { projects } from "../data/projects"
import { lastShipped } from "../data/status"
import ProjectModal from "./ProjectModal"
import Reveal from "./Reveal"
import SectionHead, { Kicker } from "./SectionHead"
import { Spino } from "./Spino"
import { Pills } from "./Tags"
import { ArrowRight, Github, Info, Star } from "./Icons"

// A partir de aquí la mascota se duerme en el letrero
const SLEEP_AFTER_DAYS = 14

const SINCE = new Date(lastShipped.date)
const SHIPPED_ON = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(SINCE)

function splitDuration(ms) {
    const total = Math.max(0, Math.floor(ms / 1000))
    return {
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
    }
}

function useNow() {
    const [now, setNow] = useState(Date.now)
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(id)
    }, [])
    return now
}

const pad = (n) => String(n).padStart(2, "0")

function Unit({ value, label }) {
    return (
        <div className="unit">
            <span className="seg">{value}</span>
            <small>{label}</small>
        </div>
    )
}

// El reloj de guerra: los días mandan, todo lo demás acompaña
function DeployBoard() {
    const { days, hours, minutes, seconds } = splitDuration(useNow() - SINCE.getTime())
    const asleep = days >= SLEEP_AFTER_DAYS
    const digits = String(days)

    return (
        <div className="board">
            <p className="board-title">
                <span className="rec">
                    <i aria-hidden="true" />
                    LIVE
                </span>
                Time since my last deploy
            </p>

            <div className="board-main" role="timer" aria-label="Time since my last deploy">
                <div className="days">
                    {/* En Digital7 el "1" deja un hueco a su izquierda: data-lead lo compensa */}
                    <span className="days-num grad" data-lead={digits[0]}>
                        {digits}
                    </span>
                    <span className="days-label">{days === 1 ? "day" : "days"}</span>
                </div>
                <div className="hms">
                    <Unit value={pad(hours)} label="hours" />
                    <span className="colon" aria-hidden="true">:</span>
                    <Unit value={pad(minutes)} label="min" />
                    <span className="colon" aria-hidden="true">:</span>
                    <Unit value={pad(seconds)} label="sec" />
                </div>
            </div>

            <div className="board-foot">
                <span>
                    Last shipped <b>{lastShipped.project}</b> on {SHIPPED_ON}
                </span>
                <span>Every new deploy resets it to zero.</span>
            </div>

            <Spino
                pose={asleep ? "sleep" : "stand"}
                className="sleeper"
                label={
                    asleep ? "The mascot is asleep until my next deploy" : "The mascot is awake: I shipped recently"
                }
            />
        </div>
    )
}

// Pinta en el color del proyecto la parte final del título ("Note" + "It")
function AccentTitle({ title, accent }) {
    if (!accent || !title.endsWith(accent)) return title
    return (
        <>
            {title.slice(0, -accent.length)}
            <span>{accent}</span>
        </>
    )
}

// Como la ficha de una plataforma de streaming: la portada entera arriba y,
// debajo, título, píldoras, texto y datos, con los botones a la derecha
function Highlight({ project, onOpen }) {
    const { image, pitch, facts, cta } = project.highlight

    return (
        <article className="highlight" style={{ "--p": project.color }}>
            <div className="hl-banner">
                <img src={image} alt={`${project.title} home screen`} />
                <Kicker color={project.color} icon={<Star />}>
                    Featured project
                </Kicker>
            </div>

            <div className="hl-body">
                <div>
                    <h3 className="hl-title">
                        <AccentTitle title={project.title} accent={project.titleAccent} />
                    </h3>
                    <Pills project={project} />
                    <p className="desc">{pitch}</p>
                    <div className="hl-facts">
                        {facts.map((f) => (
                            <div key={f.title}>
                                <b>{f.title}</b>
                                <small>{f.text}</small>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="actions">
                    <a className="btn btn-p" href={project.demo} target="_blank" rel="noopener noreferrer">
                        {cta} <ArrowRight className="arrow" />
                    </a>
                    <div className="icon-actions">
                        <button
                            type="button"
                            className="ib"
                            onClick={() => onOpen(project)}
                            aria-label="Project details"
                            title="Project details"
                        >
                            <Info />
                        </button>
                        <a
                            className="ib"
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Source code on GitHub"
                            title="Source code on GitHub"
                        >
                            <Github />
                        </a>
                    </div>
                </div>
            </div>
        </article>
    )
}

function Now() {
    const [selected, setSelected] = useState(null)
    const featured = projects.find((p) => p.featured)

    return (
        <section className="band band--now" id="now">
            <div className="inner">
                <SectionHead label="Now" color="var(--rose)" title="What I'm up to" />

                <div className="grid">
                    <Reveal variant="left" className="slot slot--board">
                        <DeployBoard />
                    </Reveal>
                    <Reveal variant="right" delay={120} className="slot slot--hl">
                        <Highlight project={featured} onOpen={setSelected} />
                    </Reveal>
                </div>
            </div>

            {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </section>
    )
}

export default Now
