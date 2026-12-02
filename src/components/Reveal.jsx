import { Children, useEffect, useState } from "react"
import { m } from "motion/react"
import { EASE } from "../utils/motion"

const FROM = {
    up: { y: 20 },
    down: { y: -20 },
    left: { x: -26 },
    right: { x: 26 },
    scale: { scale: 0.96 },
    fade: {},
}

const VIEWPORT = { once: true, amount: 0.15 }
// Donde las columnas ya están apiladas, una entrada lateral sobresale 26px
// mientras espera y genera scroll horizontal: ahí entra en vertical
const NARROW = "(max-width: 1024px)"

function useNarrow() {
    const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches)
    useEffect(() => {
        const mq = window.matchMedia(NARROW)
        const onChange = (e) => setNarrow(e.matches)
        mq.addEventListener("change", onChange)
        return () => mq.removeEventListener("change", onChange)
    }, [])
    return narrow
}

function Reveal({ children, className = "", delay = 0, variant = "up", stagger = 0 }) {
    const narrow = useNarrow()
    const safeVariant = narrow && (variant === "left" || variant === "right") ? "up" : variant
    const from = FROM[safeVariant] ?? FROM.up

    // Con un solo hijo no hay nada que escalonar: animación simple
    const items = Children.toArray(children)

    if (stagger > 0 && items.length > 1) {
        return (
            <m.div
                className={className}
                variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: stagger, delayChildren: delay / 1000 } },
                }}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
            >
                {items.map((child, i) => (
                    <m.div
                        key={i}
                        variants={{
                            hidden: { opacity: 0, ...from },
                            show: {
                                opacity: 1,
                                x: 0,
                                y: 0,
                                scale: 1,
                                transition: { duration: 0.6, ease: EASE },
                            },
                        }}
                    >
                        {child}
                    </m.div>
                ))}
            </m.div>
        )
    }

    return (
        <m.div
            className={className}
            initial={{ opacity: 0, ...from }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: EASE, delay: delay / 1000 }}
        >
            {children}
        </m.div>
    )
}

export default Reveal
