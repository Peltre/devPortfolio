// Scroll a una sección sin cambiar el hash. El suavizado lo decide el CSS
// (scroll-behavior), que ya lo apaga con prefers-reduced-motion.
export function scrollToId(e, id) {
    e?.preventDefault()
    document.getElementById(id)?.scrollIntoView()
}
