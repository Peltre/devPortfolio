import { useEffect } from "react"
import LiveGrid from "./src/components/Livegrid"
import Navbar from "./src/components/Navbar"
import Hero from "./src/components/Hero"
import Now from "./src/components/Now"
import Projects from "./src/components/Projects"
import Experience from "./src/components/Experience"
import Contact from "./src/components/Contact"
import Footer from "./src/components/Footer"
import Blog from "./src/pages/Blog"
import { usePage } from "./src/utils/route"

// Las animaciones infinitas (degradado, brillo, mascotas) siguen costando
// aunque su sección no se vea: fuera de pantalla se pausan desde el CSS
function usePauseOffscreen() {
    useEffect(() => {
        const io = new IntersectionObserver((entries) =>
            entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting))
        )
        document.querySelectorAll("header[id], section[id], footer").forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])
}

function Home() {
    usePauseOffscreen()

    return (
        <>
            <LiveGrid />
            <div className="page">
                <Navbar />
                <Hero />
                <Now />
                <Projects />
                <Experience />
                <Contact />
                <Footer />
            </div>
        </>
    )
}

function App() {
    return usePage() === "blog" ? <Blog /> : <Home />
}

export default App
