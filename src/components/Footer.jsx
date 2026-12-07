import { Spino } from "./Spino"
import { scrollToId } from "../utils/scrollTo"

function Footer() {
    return (
        <footer className="foot">
            <div className="inner">
                {/* Se asoma por encima del borde del footer cada pocos segundos */}
                <span className="peek" aria-hidden="true">
                    <Spino />
                </span>
                <span>© {new Date().getFullYear()} Pedro Sotelo</span>
                <span>Built with React + Vite</span>
                <a href="#top" onClick={(e) => scrollToId(e, "top")}>
                    Back to top ↑
                </a>
            </div>
        </footer>
    )
}

export default Footer
