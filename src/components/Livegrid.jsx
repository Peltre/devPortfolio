import { useEffect, useRef } from "react"

// Retícula de puntos que se encienden cerca del cursor, en la escala sunset.
// Un click en el fondo lanza una onda. El bucle se detiene cuando ya no hay
// nada que mover y se reactiva con el puntero.

const STEP = 20 // separación entre puntos, px
const DOT = 0.85 // radio del punto en reposo, px
const GROW = 1.5 // cuánto crece con el cursor, px
const RADIUS = 340 // alcance del cursor, px
const BASE_ALPHA = 0.1 // opacidad en reposo
const MAX_ALPHA = 0.62 // techo de opacidad al encenderse
const EASE = 0.1 // seguimiento del puntero: sin suavizado el charco de luz salta

const RIPPLE_SPEED = 8 // px por frame
const RIPPLE_REACH = 1700 // hasta dónde llega, px
const RIPPLE_BAND = 90 // grosor del frente, px
const RIPPLE_FORCE = 0.65 // intensidad respecto al cursor
const RIPPLE_DECAY = RIPPLE_SPEED / RIPPLE_REACH
const MAX_RIPPLES = 4

const FADE_IN = 0.015 // por frame, ~1s
const TAU = Math.PI * 2

const PALETTE = [
    [167, 139, 250],
    [192, 132, 252],
    [244, 114, 182],
    [251, 113, 133],
    [251, 146, 60],
    [245, 158, 11],
]

function ramp(t) {
    const f = Math.max(0, Math.min(0.999, t)) * (PALETTE.length - 1)
    const i = Math.floor(f)
    const k = f - i
    const a = PALETTE[i]
    const b = PALETTE[i + 1] || a
    return [
        Math.round(a[0] + (b[0] - a[0]) * k),
        Math.round(a[1] + (b[1] - a[1]) * k),
        Math.round(a[2] + (b[2] - a[2]) * k),
    ]
}

function LiveGrid() {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext("2d")
        if (!ctx) return

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const hasHover = window.matchMedia("(hover: hover)").matches

        let width = 0
        let height = 0
        let dpr = 0
        let dots = []
        let ripples = []
        let raf = 0
        let resizeRaf = 0
        let fade = reduced ? 1 : 0
        let auto = 0

        // target = dónde está el cursor; pointer = dónde está el charco de luz
        const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.4 }
        const pointer = { ...target }

        function resize() {
            const nextDpr = Math.min(2, window.devicePixelRatio || 1)
            if (window.innerWidth === width && window.innerHeight === height && nextDpr === dpr) return
            width = window.innerWidth
            height = window.innerHeight
            dpr = nextDpr
            canvas.width = Math.round(width * dpr)
            canvas.height = Math.round(height * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            dots = []
            for (let y = STEP / 2; y < height + STEP; y += STEP) {
                for (let x = STEP / 2; x < width + STEP; x += STEP) {
                    dots.push({ x, y })
                }
            }
            if (reduced) draw()
            else wake()
        }

        function onResize() {
            if (!resizeRaf) {
                resizeRaf = requestAnimationFrame(() => {
                    resizeRaf = 0
                    resize()
                })
            }
        }

        function onPointerMove(e) {
            target.x = e.clientX
            target.y = e.clientY
            wake()
        }

        function onPointerDown(e) {
            // Sin ondas al pulsar algo interactivo: competían con la apertura del modal
            if (e.target.closest('a, button, [role="button"], input, textarea, select')) return
            ripples.push({ x: e.clientX, y: e.clientY, r: 0, life: 1 })
            if (ripples.length > MAX_RIPPLES) ripples.shift()
            wake()
        }

        function draw() {
            ctx.clearRect(0, 0, width, height)

            const r2 = RADIUS * RADIUS
            const hasRipple = ripples.length > 0
            const lit = []

            // Los puntos en reposo van en un solo trazo: un fill() en vez de miles
            ctx.beginPath()
            for (let i = 0; i < dots.length; i++) {
                const d = dots[i]
                const ax = d.x - pointer.x
                const ay = d.y - pointer.y
                const q = ax * ax + ay * ay
                let heat = 0

                if (q <= r2 || hasRipple) {
                    // Caída cuadrática: el borde del charco se difumina en vez de recortarse
                    const linear = Math.max(0, 1 - Math.sqrt(q) / RADIUS)
                    let boost = 0
                    for (let j = 0; j < ripples.length; j++) {
                        const rip = ripples[j]
                        const rx = d.x - rip.x
                        const ry = d.y - rip.y
                        const band = Math.abs(Math.sqrt(rx * rx + ry * ry) - rip.r)
                        if (band < RIPPLE_BAND) {
                            const shape = 1 - band / RIPPLE_BAND
                            boost = Math.max(boost, shape * shape * rip.life * rip.life * RIPPLE_FORCE)
                        }
                    }
                    heat = Math.min(1, linear * linear + boost)
                }

                if (heat < 0.015) {
                    ctx.moveTo(d.x + DOT, d.y)
                    ctx.arc(d.x, d.y, DOT, 0, TAU)
                } else {
                    lit.push(d, heat)
                }
            }
            ctx.fillStyle = `rgba(255,255,255,${BASE_ALPHA * fade})`
            ctx.fill()

            for (let i = 0; i < lit.length; i += 2) {
                const d = lit[i]
                const heat = lit[i + 1]
                // El grueso del charco se queda en violeta/rosa; solo el centro llega al ámbar
                const c = ramp(0.1 + heat * 0.75)
                const alpha = (BASE_ALPHA + heat * (MAX_ALPHA - BASE_ALPHA)) * fade
                ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`
                ctx.beginPath()
                ctx.arc(d.x, d.y, DOT + heat * GROW, 0, TAU)
                ctx.fill()
            }
        }

        function loop() {
            raf = 0
            if (fade < 1) fade = Math.min(1, fade + FADE_IN)

            if (!hasHover) {
                // Sin cursor (táctil): órbita lenta para que el fondo no quede muerto
                auto += 0.008
                target.x = width * (0.5 + Math.sin(auto) * 0.32)
                target.y = height * (0.45 + Math.cos(auto * 0.73) * 0.28)
            }

            pointer.x += (target.x - pointer.x) * EASE
            pointer.y += (target.y - pointer.y) * EASE

            for (let i = 0; i < ripples.length; i++) {
                ripples[i].r += RIPPLE_SPEED
                ripples[i].life -= RIPPLE_DECAY
            }
            ripples = ripples.filter((r) => r.life > 0)

            draw()

            const settled =
                hasHover &&
                fade === 1 &&
                ripples.length === 0 &&
                Math.abs(target.x - pointer.x) < 0.05 &&
                Math.abs(target.y - pointer.y) < 0.05
            if (!settled) wake()
        }

        function wake() {
            if (!raf && !reduced) raf = requestAnimationFrame(loop)
        }

        resize()
        window.addEventListener("resize", onResize)
        if (!reduced) {
            window.addEventListener("pointermove", onPointerMove, { passive: true })
            window.addEventListener("pointerdown", onPointerDown)
        }

        return () => {
            cancelAnimationFrame(raf)
            cancelAnimationFrame(resizeRaf)
            window.removeEventListener("resize", onResize)
            window.removeEventListener("pointermove", onPointerMove)
            window.removeEventListener("pointerdown", onPointerDown)
        }
    }, [])

    return (
        <div id="bg" aria-hidden="true">
            <div className="bg-wash w1" />
            <div className="bg-wash w2" />
            <div className="bg-wash w3" />
            <div className="bg-veil" />
            <canvas ref={canvasRef} className="bg-canvas" />
            <div className="bg-grain" />
        </div>
    )
}

export default LiveGrid
