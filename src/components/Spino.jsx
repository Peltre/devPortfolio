import { useId } from "react"

// La mascota: un espinosaurio de 22×12 px, nítido solo a escala entera
// (44×24, 66×36, 132×72). Cada pose es un mapa de píxeles: "#" cuerpo,
// "s" espina, "e" ojo, "c" ojo cerrado, "z"/"Z" las zetas; el resto, COLORS.

const STAND = [
    "........#s#...........",
    ".......s#s#s..........",
    "......#s#s#s#.........",
    "......#s#s#s#.........",
    ".....##s#s#s##.##e#...",
    ".....#################",
    "...##################.",
    ".#############.#......",
    "#.....########..#.....",
    ".......##..##.........",
    ".......##..##.........",
    ".......###.###........",
]

// Echado, con el ojo cerrado y dos zetas que flotan
const SLEEP = [
    "...................ZZZ",
    "....................Z.",
    "...................ZZZ",
    "........#s#......zzz..",
    ".......s#s#s......z...",
    "......#s#s#s#....zzz..",
    "......#s#s#s#.........",
    ".....##s#s#s##........",
    ".....##########.####..",
    "...##############cc###",
    ".####################.",
    "#....##########.......",
]

// Pone caracteres sobre una pose ensanchada: [x, y, "texto"]
function compose(base, width, marks) {
    const rows = base.map((r) => r.padEnd(width, ".").split(""))
    marks.forEach(([x, y, text]) =>
        [...text].forEach((c, k) => {
            if (c !== " ") rows[y][x + k] = c
        })
    )
    return rows.map((r) => r.join(""))
}

// Programando: el brazo nace del pecho y dobla el codo hasta el teclado;
// en diagonal bajo la mandíbula parecía boca abierta
const CODER = compose(STAND, 30, [
    [15, 7, "."], [16, 8, "."],
    [14, 7, "#"], [14, 8, "#"], [15, 9, "###"],
    [22, 3, "GGGGGG"], [22, 4, "GvvvgG"], [22, 5, "GgrrrG"],
    [22, 6, "GooggG"], [22, 7, "GggggG"], [22, 8, "GGGGGG"],
    [18, 9, "MMMMMMMMMMM"], [17, 10, "bbbbbbbbbbbbb"], [18, 11, "k         k"],
])

const DARK = "#0b0b12"
const COLORS = {
    G: "#6b6f96", // tapa de la laptop
    g: "#1b1d30", // pantalla
    v: "#8b7cf8", // líneas de código
    r: "#fb7185",
    o: "#fb923c",
    M: "#9a9ec4", // teclado
    b: "#c08a3e", // escritorio
    k: "#7c4a2d", // patas del escritorio
}

// Agrupa cada fila en tramos horizontales para no pintar un rect por píxel
function runs(rows, match) {
    const out = []
    rows.forEach((row, y) => {
        let start = -1
        for (let x = 0; x <= row.length; x++) {
            const hit = x < row.length && match(row[x])
            if (hit && start < 0) start = x
            if (!hit && start >= 0) {
                out.push([start, y, x - start])
                start = -1
            }
        }
    })
    return out
}

// Capas de cada pose, calculadas una sola vez. "body" va con el degradado.
function layers(rows) {
    const all = [
        { list: runs(rows, (c) => c === "#" || c === "s" || c === "e"), body: true },
        { list: runs(rows, (c) => c === "s"), fill: DARK, fillOpacity: 0.35 },
        { list: runs(rows, (c) => c === "e"), fill: DARK },
        { list: runs(rows, (c) => c === "c"), fill: DARK, fillOpacity: 0.7 },
        ...Object.entries(COLORS).map(([ch, fill]) => ({ list: runs(rows, (c) => c === ch), fill })),
        { list: runs(rows, (c) => c === "z"), className: "z" },
        { list: runs(rows, (c) => c === "Z"), className: "z z2" },
    ]
    return { width: rows[0].length, layers: all.filter((l) => l.list.length) }
}

const POSES = { stand: layers(STAND), sleep: layers(SLEEP), coder: layers(CODER) }

// El degradado va en coordenadas de la rejilla (userSpaceOnUse) para que cruce
// todo el cuerpo; con las unidades por defecto cada píxel tendría el suyo.
export function Spino({ pose = "stand", className = "", label }) {
    const id = "spino" + useId().replace(/[^\w-]/g, "")
    const { width, layers } = POSES[pose]

    return (
        <svg
            className={`spino ${className}`}
            viewBox={`0 0 ${width} 12`}
            shapeRendering="crispEdges"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
        >
            <defs>
                <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="22" y2="12">
                    <stop offset="0" stopColor="#a78bfa" />
                    <stop offset="0.5" stopColor="#f472b6" />
                    <stop offset="1" stopColor="#fb923c" />
                </linearGradient>
            </defs>
            {layers.map(({ list, body, ...props }, i) => (
                <g key={i} fill={body ? `url(#${id})` : undefined} {...props}>
                    {list.map(([x, y, w]) => (
                        <rect key={`${x}.${y}`} x={x} y={y} width={w} height="1" />
                    ))}
                </g>
            ))}
            {/* El cursor parpadea encima de la pantalla, sin borrarla */}
            {pose === "coder" && <rect className="caret" x="23" y="7" width="1" height="1" fill="#f3f1f5" />}
        </svg>
    )
}
