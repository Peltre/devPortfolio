import foto from "../assets/foto.jpg"
import Reveal from "./Reveal"
import { Download, MapPin, Cube } from "./Icons"
import { contact } from "../data/contact"
import { socials } from "../data/socials"
import { learning } from "../data/status"

function Hero() {
    return (
        <header className="hero" id="top">
            <div className="inner grid">
                <Reveal className="hero-copy" stagger={0.06}>
                    <div className="chips">
                        <span className="chip chip--live">
                            <span className="pulse" aria-hidden="true" />
                            Available for work
                        </span>
                        <span className="chip">
                            <MapPin />
                            {contact.location}
                        </span>
                    </div>

                    <p className="hello">Hello, my name is</p>
                    <h1>
                        Pedro
                        <br />
                        Sotelo
                    </h1>
                    <p className="role">
                        <span className="grad">Full-stack &amp; automation engineer</span>
                    </p>
                    <p className="bio">
                        I like building apps that make everyday tasks easier: tools I rely on
                        myself and that other people end up finding useful too. Passionate about
                        teamwork, good design &amp; dinosaurs.
                    </p>

                    {/* Proyectos y contacto ya están en el navbar; aquí solo lo que no está */}
                    {contact.cv && (
                        <div className="actions">
                            <a className="btn btn-quiet" href={contact.cv} download>
                                <Download />
                                Download CV
                            </a>
                        </div>
                    )}

                    <ul className="socials">
                        {socials.map(({ label, href, Icon }) => (
                            <li key={label}>
                                <a
                                    className="ib"
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                >
                                    <Icon />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal variant="right" delay={160} className="hero-art">
                    <div className="sun-glow" aria-hidden="true" />
                    <div className="sun" aria-hidden="true" />
                    <figure className="polaroid">
                        <div className="photo">
                            <img src={foto} width="400" height="400" alt="Pedro Sotelo" />
                        </div>
                        <figcaption>
                            <b>Pedro Sotelo</b>
                            <span>
                                <i aria-hidden="true" />
                                {contact.location}
                            </span>
                        </figcaption>
                    </figure>
                    <div className="learn">
                        <span className="tile" style={{ "--c": "var(--orange)" }}>
                            <Cube />
                        </span>
                        <span>
                            <small>Currently learning</small>
                            <b>{learning}</b>
                        </span>
                    </div>
                </Reveal>
            </div>
        </header>
    )
}

export default Hero
