import { useState, useEffect, useCallback, useRef } from "react"
import { createPortal } from "react-dom"
import { m, AnimatePresence, useReducedMotion } from "motion/react"
import { EASE } from "../utils/motion"
import Tags, { Pills } from "./Tags"
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2, X } from "./Icons"

// dir: 1 avanza, -1 retrocede. La nueva entra desde ese lado y la anterior
// sale por el contrario; las dos se cruzan apiladas en la misma celda.
const SLIDE = {
    enter: (dir) => ({ opacity: 0, x: dir * 28 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -28 }),
}

function Shot({ src, alt, dir }) {
    const reduce = useReducedMotion()
    return (
        <AnimatePresence initial={false} custom={dir}>
            <m.img
                key={src}
                src={src}
                alt={alt}
                custom={dir}
                variants={SLIDE}
                initial="enter"
                animate="center"
                exit="exit"
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
            />
        </AnimatePresence>
    )
}

function GalleryNav({ shot, total, onPrev, onNext }) {
    return (
        <>
            <span className="pm-counter">
                {shot + 1} / {total}
            </span>
            <button type="button" className="pm-nav prev" onClick={onPrev} aria-label="Previous image">
                <ChevronLeft size={16} />
            </button>
            <button type="button" className="pm-nav next" onClick={onNext} aria-label="Next image">
                <ChevronRight size={16} />
            </button>
        </>
    )
}

function ProjectModal({ project, onClose }) {
    const [[shot, dir], setShot] = useState([0, 0])
    const [visible, setVisible] = useState(false)
    const [zoom, setZoom] = useState(false)
    const zoomOpener = useRef(null)
    const wasZoomed = useRef(false)
    const { images } = project

    // Al cerrar la vista completa el foco vuelve a la imagen. En un efecto porque
    // la ficha sigue inert hasta que se re-renderiza.
    useEffect(() => {
        if (!zoom && wasZoomed.current) zoomOpener.current?.focus()
        wasZoomed.current = zoom
    }, [zoom])

    useEffect(() => {
        requestAnimationFrame(() => setVisible(true))
    }, [])

    const handleClose = useCallback(() => {
        setVisible(false)
        setTimeout(onClose, 260)
    }, [onClose])

    const next = useCallback(() => setShot(([i]) => [(i + 1) % images.length, 1]), [images.length])
    const prev = useCallback(
        () => setShot(([i]) => [(i - 1 + images.length) % images.length, -1]),
        [images.length]
    )
    const goTo = (j) => setShot(([i]) => [j, Math.sign(j - i)])

    useEffect(() => {
        const onKey = (e) => {
            // Escape cierra primero la vista completa y después la ficha
            if (e.key === "Escape") zoom ? setZoom(false) : handleClose()
            if (images.length > 1) {
                if (e.key === "ArrowRight") next()
                if (e.key === "ArrowLeft") prev()
            }
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [handleClose, next, prev, images.length, zoom])

    // En la vista completa las flechas no la cierran
    const step = (fn) => (e) => {
        e.stopPropagation()
        fn()
    }

    // En body: ninguna sección (ni su z-index) puede quedar por encima del modal
    return createPortal(
        <div
            className={`pm-scrim ${visible ? "on" : ""}`}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
        >
            <div
                className="pm-sheet"
                style={{ "--p": project.color }}
                onClick={(e) => e.stopPropagation()}
                inert={zoom}
            >
                <button type="button" className="pm-close" onClick={handleClose} aria-label="Close">
                    <X size={15} />
                </button>

                <div className="pm-shot">
                    <button
                        type="button"
                        className="pm-zoom-open"
                        ref={zoomOpener}
                        onClick={() => setZoom(true)}
                        aria-label="View image full size"
                    >
                        <Shot src={images[shot]} alt={`${project.title} screenshot ${shot + 1}`} dir={dir} />
                        <span className="pm-expand" aria-hidden="true">
                            <Maximize2 size={14} />
                        </span>
                    </button>

                    {images.length > 1 && (
                        <>
                            <GalleryNav shot={shot} total={images.length} onPrev={prev} onNext={next} />
                            <div className="pm-dots">
                                {images.map((_, i) => (
                                    <button
                                        type="button"
                                        key={i}
                                        className={i === shot ? "on" : ""}
                                        onClick={() => goTo(i)}
                                        aria-label={`Image ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="pm-body">
                    <div>
                        <Pills project={project} extra={[project.role]} />
                        <h2 className="pm-title">{project.title}</h2>
                    </div>

                    <p className="pm-desc">{project.longDescription}</p>

                    <div>
                        <p className="pm-label">Stack</p>
                        <Tags tags={project.tags} />
                    </div>

                    <div className="pm-links">
                        {project.demo && (
                            <a className="btn btn-p" href={project.demo} target="_blank" rel="noopener noreferrer">
                                {project.demoLabel} <ArrowUpRight />
                            </a>
                        )}
                        {project.github && (
                            <a className="btn btn-quiet" href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github /> Source code
                            </a>
                        )}
                        {!project.demo && !project.github && project.note && (
                            <span className="note">{project.note}</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Vista completa: fuera de .pm-sheet, cuyo transform atraparía el
                position: fixed. Cualquier click que no sea en las flechas la cierra. */}
            {zoom && (
                <div
                    className="pm-zoom"
                    onClick={(e) => {
                        e.stopPropagation()
                        setZoom(false)
                    }}
                >
                    <Shot src={images[shot]} alt={`${project.title} screenshot ${shot + 1}, full size`} dir={dir} />
                    <button type="button" className="pm-close" aria-label="Close full size view" autoFocus>
                        <X size={15} />
                    </button>
                    {images.length > 1 && (
                        <GalleryNav shot={shot} total={images.length} onPrev={step(prev)} onNext={step(next)} />
                    )}
                </div>
            )}
        </div>,
        document.body
    )
}

export default ProjectModal
