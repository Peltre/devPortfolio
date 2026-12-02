import topcut1 from "../assets/projects/topcut1.webp"
import topcut2 from "../assets/projects/topcut2.webp"
import topcut3 from "../assets/projects/topcut3.webp"
import nomaCover from "../assets/projects/noma-cover.webp"
import noma1 from "../assets/projects/noma1.webp"
import noma2 from "../assets/projects/noma2.webp"
import noma3 from "../assets/projects/noma3.webp"
import noma4 from "../assets/projects/noma4.webp"
import noteitCover from "../assets/projects/noteit-cover.webp"
import noteitBanner from "../assets/projects/noteit-banner.webp"
import noteit1 from "../assets/projects/noteit1.webp"
import noteit2 from "../assets/projects/noteit2.webp"
import noteit3 from "../assets/projects/noteit3.webp"

// Más reciente primero; date es el mes en que empezó el proyecto.
// color: tiñe la tarjeta, sus píldoras y sus botones. Sale del propio proyecto.
// cover: imagen de la tarjeta; si falta, se usa images[0]. El modal usa images.
// demoLabel: el texto del botón de la demo, en todo proyecto con demo.
// titleAccent: parte final del título que se pinta en `color` en el destacado.
// highlight: solo para el proyecto featured. image: la portada de arriba, entera;
// facts: los tres datos bajo el texto; cta: el botón de la demo.

export const projects = [
  {
    id: 3,
    title: "NoteIt",
    titleAccent: "It",
    featured: true,
    date: "Sep 2026",
    role: "Solo Developer",
    category: "Desktop app",
    color: "#90caf9",
    description: "Sticky notes for Windows that float over any app, built with Electron.",
    longDescription: "NoteIt draws sticky notes right on your screen, over any app. The space around them is transparent and click-through, so you keep working underneath: only the notes catch the mouse. Every line of a note is text or a checkbox, edited straight from the keyboard, and notes can be recolored, collapsed to their header, dragged anywhere and resized from any edge. Four global shortcuts add a note, hide them all, toggle the control bar or adjust the canvas, which moves, resizes and jumps between monitors without ever drifting off-screen. It lives in the system tray, saves to disk as you type and recovers on its own after a crash or when Windows wakes from sleep.",
    cover: noteitCover,
    images: [
      noteit1,
      noteit2,
      noteit3,
    ],
    github: "https://github.com/Peltre/NoteIt",
    demo: "https://peltre.github.io/NoteIt/",
    demoLabel: "Get NoteIt",
    highlight: {
      image: noteitBanner,
      pitch: "Sticky notes that float over any app, while clicks pass straight through to whatever is underneath.",
      facts: [
        { title: "Overlay", text: "clicks pass through" },
        { title: "4 shortcuts", text: "global, from any app" },
        { title: "Free", text: "Windows 10 & 11" },
      ],
      cta: "Get NoteIt",
    },
    tags: ["Electron", "JavaScript", "Node.js"]
  },
  {
    id: 2,
    title: "Noma",
    date: "Jun 2026",
    role: "Solo Developer",
    category: "Mobile app",
    color: "#47beae",
    description: "Personal finance app that shows how much of your money you can actually spend.",
    longDescription: "Most finance apps tell you how much money you have; Noma answers how much you can actually spend. Your balance is always split between what's available and what's already set aside for something. It's built around how money works in Mexico: debit cards, credit cards and cash in one place, with a heads-up before a card's cutoff or payment date; apartados, named slices of the money already in a card (like a Nu cajita or a BBVA apartado), which can earn interest; savings goals that live in a specific place and suggest how much to put away each month to get there on time; and interest-free installments and paydays as reminders you confirm, since nothing gets recorded on its own. Everything stays on your phone: no account, no sign-up, nothing sent to a server. Built with React Native and Expo, with its own dark theme and no component library. It isn't on the app stores yet, but it runs end to end today: clone the repo and open it with Expo Go.",
    cover: nomaCover,
    images: [
      noma1,
      noma2,
      noma3,
      noma4,
    ],
    // El repo es la forma de probarla: va en el botón de color, sin "Source code" repetido
    demo: "https://github.com/Peltre/Noma",
    demoLabel: "View on GitHub",
    tags: ["React Native", "Expo", "Zustand"]
  },
  {
    id: 1,
    title: "TopCut",
    date: "May 2026",
    role: "Fullstack Developer",
    category: "Web app",
    color: "#fbbf24",
    description: "Movie & series rating duel game built with React and the TMDB API.",
    longDescription: "TopCut is a daily game similar to Wordle, in this game you will have to choose between 2 movies/series and pick the one you think it has the higher rating (according to TMDB), it uses a date-based seed to generate the same 20 pairs for all players each day, it also saves your current streak in the browser's localStorage.",
    images: [
      topcut1,
      topcut2,
      topcut3,
    ],
    github: "https://github.com/Peltre/TopCut",
    demo: "https://top-cut-three.vercel.app/",
    demoLabel: "Play now",
    tags: ["React", "Tailwind", "Vite"]
  },
]
