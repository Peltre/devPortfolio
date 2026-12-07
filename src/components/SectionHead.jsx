// Etiqueta de sección: --c la pinta; sin icono lleva un punto
export function Kicker({ color, icon, children }) {
    return (
        <span className="kicker" style={{ "--c": color }}>
            {icon || <i aria-hidden="true" />}
            {children}
        </span>
    )
}

function SectionHead({ label, color, title }) {
    return (
        <div className="head">
            <Kicker color={color}>{label}</Kicker>
            {title && <h2>{title}</h2>}
        </div>
    )
}

export default SectionHead
