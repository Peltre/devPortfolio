import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { LazyMotion, MotionConfig, domAnimation } from "motion/react"
import "./index.css"
import App from "./App.jsx"

// Un solo LazyMotion para todo el sitio; reducedMotion "user" apaga los
// desplazamientos de motion con prefers-reduced-motion
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
                <App />
            </LazyMotion>
        </MotionConfig>
    </StrictMode>
)
