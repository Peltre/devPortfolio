import LiveGrid from "../components/Livegrid"
import { Kicker } from "../components/SectionHead"
import { Spino } from "../components/Spino"

// El blog aún no existe: la mascota lo cuida dormida mientras tanto
function Blog() {
    return (
        <>
            <LiveGrid />
            <main className="page blog">
                <div className="blog-card">
                    <Spino pose="sleep" className="spino--big" label="The mascot is asleep until the blog ships" />
                    <Kicker color="var(--violet)">Coming soon</Kicker>
                    <h1>
                        Work in <span className="grad">progress</span>
                    </h1>
                    <p>
                        The blog is being built as we speak. In the meantime, feel free to check out
                        my projects or get in touch.
                    </p>
                    <a href="#/" className="btn btn-quiet">
                        ← Back to portfolio
                    </a>
                </div>
            </main>
        </>
    )
}

export default Blog
