import { useSyncExternalStore } from "react"

// Dos páginas: "#/blog" es el blog y cualquier otro hash (#work, #/...) es la portada
const subscribe = (onChange) => {
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
}
const getPage = () => (window.location.hash === "#/blog" ? "blog" : "home")

export const usePage = () => useSyncExternalStore(subscribe, getPage)
