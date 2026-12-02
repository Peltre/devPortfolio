import { techColors } from "../utils/techColors"

// Píldoras de un proyecto: la categoría en su color, el año y lo que se añada
export function Pills({ project, extra = [] }) {
    return (
        <div className="pills">
            <span className="pill pill--p">{project.category}</span>
            {[project.date, ...extra].map((text) => (
                <span key={text} className="pill">
                    {text}
                </span>
            ))}
        </div>
    )
}

// Relleno tenue del color de la tecnología, sin borde. El tono lo mezcla el CSS.
function Tags({ tags }) {
    return (
        <ul className="tags">
            {tags.map((tag) => (
                <li key={tag} style={{ "--t": techColors[tag] || "#9ca3af" }}>
                    {tag}
                </li>
            ))}
        </ul>
    )
}

export default Tags
