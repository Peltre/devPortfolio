import { useState } from "react"
import { projects } from "../data/projects"
import { social } from "../data/socials"
import ProjectModal from "./ProjectModal"
import Reveal from "./Reveal"
import SectionHead from "./SectionHead"
import Tags, { Pills } from "./Tags"
import { Spino } from "./Spino"
import { ArrowUpRight } from "./Icons"

function ProjectCard({ project, onOpen }) {
    return (
        <article className="card" style={{ "--p": project.color }}>
            <div className="media">
                <img src={project.cover || project.images[0]} alt="" loading="lazy" />
            </div>

            <div className="body">
                <Pills project={project} />
                <h3>{project.title}</h3>
                <p className="desc">{project.description}</p>
                <Tags tags={project.tags} />

                {/* El botón de color sale a la demo. "View details" se estira sobre
                    toda la tarjeta (.card-open::after), así cualquier click abre la ficha */}
                <div className="actions">
                    {project.demo && (
                        <a className="btn btn-p" href={project.demo} target="_blank" rel="noopener noreferrer">
                            {project.demoLabel} <ArrowUpRight />
                        </a>
                    )}
                    <button
                        type="button"
                        className="link-quiet card-open"
                        onClick={() => onOpen(project)}
                        aria-label={`View details about ${project.title}`}
                    >
                        View details
                    </button>
                    {!project.demo && project.note && <span className="note">{project.note}</span>}
                </div>
            </div>
        </article>
    )
}

// Cierra la rejilla de dos columnas con un puente a todo lo demás
function MoreCard() {
    const { href, Icon } = social("GitHub")
    return (
        <article className="card card--more hop">
            <div className="body">
                <h3>More of my work</h3>
                <p className="desc">Everything else I've published lives on GitHub.</p>
                <div className="actions">
                    <a
                        className="ib"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="More of my work on GitHub"
                        title="GitHub"
                    >
                        <Icon />
                    </a>
                </div>
            </div>
            <Spino pose="coder" className="spino--coder" label="The mascot, coding on a laptop" />
        </article>
    )
}

function Projects() {
    const [selected, setSelected] = useState(null)

    return (
        <section className="band" id="work">
            <div className="inner">
                <SectionHead label="Projects" color="var(--orange)" title="Things I've built" />

                <div className="cards">
                    {projects.map((project, i) => (
                        <Reveal key={project.id} delay={(i % 2) * 90} className="slot">
                            <ProjectCard project={project} onOpen={setSelected} />
                        </Reveal>
                    ))}
                    {/* Con un número impar de proyectos completa la última fila */}
                    {projects.length % 2 === 1 && (
                        <Reveal delay={90} className="slot">
                            <MoreCard />
                        </Reveal>
                    )}
                </div>
            </div>

            {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </section>
    )
}

export default Projects
