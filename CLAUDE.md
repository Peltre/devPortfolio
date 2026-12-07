# CLAUDE.md

Portafolio personal de Pedro Sotelo. React + Vite, desplegado en GitHub Pages
bajo `/devPortfolio/`.

---

## Comandos

```bash
npm run dev          # desarrollo
npm run build        # compilar
npm run preview      # servir el build
npx eslint .         # lint
```

Antes de dar cualquier cambio por bueno: **compilar y abrirlo en el navegador.**
Este proyecto tiene varias trampas que no salen en el linter (ver más abajo).

---

## Estructura

```
index.css                    sistema de diseño completo, un solo archivo
App.jsx                      "#/blog" → Blog; cualquier otro hash → la portada
main.jsx                     MotionConfig + un solo LazyMotion para todo el sitio
src/components/
  Livegrid.jsx               fondo de canvas (retícula reactiva al cursor)
  Navbar.jsx                 sticky, la mascota como marca (sin nombre), subrayado activo
  Hero.jsx                   nombre + polaroid con el sol detrás
  Now.jsx                    letrero de deploy + proyecto destacado
  Projects.jsx               dos columnas de tarjetas + tarjeta "More of my work"
  ProjectModal.jsx           modal split
  Experience.jsx             filas desplegables; usa motion directamente, no <Reveal>
  Contact.jsx
  Footer.jsx
  Spino.jsx                  la mascota: <Spino pose="stand|sleep|coder">, mapas de 22×12
  SectionHead.jsx            etiqueta de color + título de sección
  Tags.jsx                   tags de tecnología
  Reveal.jsx                 envoltura sobre motion para animar al entrar
  Icons.jsx                  único punto de entrada de iconos (propios, lucide, react-icons)
src/pages/Blog.jsx           "coming soon" con la mascota dormida
src/data/
  projects.js   status.js   experience.js   contact.js   socials.js
src/utils/
  techColors.js              hex por tecnología, para los tags
  scrollTo.js                scroll a una sección sin cambiar el hash
  route.js                   usePage(): "blog" o "home" según el hash
  motion.js                  EASE, la curva compartida
```

Las secciones viven en `#top`, `#now`, `#work`, `#experience`, `#talk`.

---

## Sistema de diseño

Rediseñado en noviembre de 2026 a partir de varias rondas de mockups. La página
es un atardecer: el sol con franjas está detrás de la polaroid del hero y cada
sección toma un color de la escala sunset. **Personalidad primero, profesional
después**: no tiene que verse "fino". Las dos direcciones descartadas fueron
una demasiado juguetona (cinta animada, banda en diagonal, stickers) y una
demasiado sobria (serif itálica, etiquetas mono en mayúsculas).

**Tipografías:** Plus Jakarta Sans (títulos en 800, texto en 400–700),
Digital7 (solo los dígitos del letrero). Nada de monoespaciada ni de etiquetas
en mayúsculas con tracking: se probó y se ve robótico.
Plus Jakarta Sans salió de dos galerías de seis pares (diciembre de 2026); la
anterior era Bricolage Grotesque + Geist.

**Texto:** `--ink` → `--ink-2` (70%) → `--ink-3` (54%). No bajes de 54% para
texto legible.

**Títulos de sección a 48px como máximo** (`.head h2`). A 76px se sentían
demasiado grandes y desperdiciaban espacio. Solo el nombre del hero va enorme.

**El letrero de deploy es un reloj de guerra**: los días son lo más grande de
la sección y van alineados a la izquierda con el texto. El destacado es solo
un display, como la ficha de una plataforma de streaming: la portada entera de
fondo, sin recortar, y encima la información sobre un fundido, a la misma
altura que el reloj. Nada interactivo: un minijuego se probó y se descartó.
Se eligió de una galería de seis opciones; crecer en altura para que cupiera la
imagen se rechazó.

**Un color por sección**, vía `--c` en `.kicker` (`SectionHead`):
Now rosa → Projects naranja → Experience ámbar → Contact violeta.

**Cada proyecto trae su color** (`color` en `projects.js`, que llega al CSS como
`--p`): tiñe su tarjeta, sus píldoras, su botón y el modal. Sale del propio
proyecto: TopCut dorado, Noma turquesa (su color de marca), NoteIt azul (uno de
sus colores de nota).

**Superficies sin borde.** Las tarjetas se separan con relleno y un brillo
interior de 1px (`inset 0 1px 0`), nunca con `border`. Los marcos se
rechazaron explícitamente.

**Botones:** `.btn-primary` (tinte violeta, el CTA de Contact y del navbar),
`.btn-quiet` (relleno tenue), `.btn-p` (color del proyecto); `.link-quiet` para
acciones de texto. Sin borde. El tamaño sale de variables (`--btn-h`,
`--btn-px`, `--btn-fs`, `--btn-r`, `--btn-gap`, `--btn-icon`): `.btn-sm` las fija
en el botón y los contextos compactos (`.card .actions`, `.hl-body`,
`.pm-links`) en su contenedor. `.ib` igual, con `--ib`, `--ib-r` e `--ib-icon`.

**En las tarjetas de proyecto**, el botón de color es solo para salir del sitio
("Play now", "Get NoteIt", con ↗). "View details" abre la ficha y va
siempre como enlace discreto, también cuando no hay demo. Toda la tarjeta
abre la ficha: "View details" se estira encima (`.card-open::after`). Lo que
deba seguir siendo su propio enlace, como la demo, va por encima con `z-index: 2`.

**En el modal**, la imagen abre una vista a tamaño completo (`.pm-zoom`). Al
cambiar de imagen, la nueva entra desde el lado hacia el que avanzas y se cruza
con la anterior (`Shot` en `ProjectModal.jsx`).

**Las bandas de color** (Now, Experience, Contact) no llevan líneas de borde:
su tinte se difumina arriba y abajo.

**El gradiente sunset en texto** (`.grad`) tiene cuatro usos: el rol del hero,
los dígitos del letrero, "something." en contacto y "progress" en el blog.
Además está en el sol, la mascota y el subrayado del navbar. Antes de añadir
otro, piensa cuál quitar.

**La mascota** es un espinosaurio de 22×12 px (`Spino.jsx`), siempre con ese
estilo simple: degradado sunset, sin contorno. Una versión de más resolución
se probó y se descartó. Las variaciones cambian pose o accesorios, nunca el
dibujo: de pie en el navbar, dormida en el letrero (si llevas 14+ días sin
desplegar) y en el blog, programando en "More of my work" (el brazo nace
del pecho y dobla el codo: en diagonal bajo la mandíbula parecía boca abierta)
y asomándose por
encima del borde del footer. No la pongas en todas partes.

---

## Animaciones

Librería: **motion** (antes framer-motion), con el componente `m` y un solo
`LazyMotion` en `main.jsx` (~27 KB gzip en vez de ~40). `MotionConfig
reducedMotion="user"` apaga los desplazamientos con `prefers-reduced-motion`.

`<Reveal>` es la envoltura estándar:

```jsx
<Reveal variant="left" delay={120} stagger={0.08}>
```

- `variant`: up (por defecto), down, left, right, scale, fade
- `delay`: ms
- `stagger`: segundos entre hijos directos

**Duraciones:** 0.7s entrada simple, 0.6s hijos escalonados.
**Curva:** `EASE` en `src/utils/motion.js`, la misma que `--ease` en CSS.

Las animaciones CSS infinitas (degradado, brillo del letrero, mascotas) se
pausan en las secciones fuera de pantalla: `App.jsx` les pone `data-offscreen`.

---

## Trampas de este proyecto

Todas estas ya mordieron una vez. No las repitas.

### `position: fixed` dentro de `.pm-sheet` no es fijo
La ficha lleva `transform` (su animación de entrada), y eso convierte a la
ficha en el contenedor de cualquier hijo `fixed`. Por eso la vista completa
vive fuera de `.pm-sheet`, como hermana dentro de `.pm-scrim`.

### Los prefijos `-webkit-` escritos a mano se comen el estándar
El minificador (Lightning CSS) trata `backdrop-filter` y `-webkit-backdrop-filter`
como la misma propiedad y se queda con la última. Con el prefijo después, el
build tiraba el estándar y Chrome se quedaba sin desenfoque en producción
(en `npm run dev` sí se veía). Escribe solo la propiedad estándar: el build
añade los prefijos que hagan falta. Excepción: `-webkit-text-fill-color`.

### `<Reveal stagger>` falla en silencio con un solo hijo
Con un hijo único no hay nada que escalonar y antes el bloque se quedaba
visible sin animar nunca. Ya cae a la animación simple, pero si necesitas
cascada real, dale varios hijos directos.

### El escalonado inserta un `div` por hijo
Eso rompe `:last-child` y los selectores de hermanos, y mete `div` donde el
HTML no los admite. `Experience.jsx` usa `m` directamente por esto: dentro de
un `<ol>` solo puede haber `<li>`.

### `<Reveal>` deja un `transform` inline
Al terminar la animación, motion deja el `transform` en el atributo `style`, y
eso anula cualquier `:hover { transform }` del CSS. Si una tarjeta se levanta
al pasar el cursor, no le pongas `<Reveal>` directo: envuélvela con
`<Reveal className="slot">`.

### En Digital7 el "1" no empieza donde los demás dígitos
La tinta de todos los dígitos arranca a 0.03em de su celda, la del "1" a
0.34em. Por eso "188" parecía desalineado del texto. `.days-num` compensa
con `data-lead`; si cambias de fuente, vuelve a medirlo con `measureText`.

### `animation` partida en dos reglas se pierde en el build
`.a, .b { animation: 0.8s steps(1) infinite }` + `.a { animation-name: x }`
salió con duración 0s tras el minificado. Escribe el atajo completo, con
nombre, en cada regla.

### La mascota solo a escala entera
El sprite es de 22×12. A 44×24, 66×36 o 132×72 se ve nítido; a cualquier otro
tamaño los píxeles se emborronan. Su degradado usa `gradientUnits=
"userSpaceOnUse"`: con las unidades por defecto cada píxel pinta su propio
degradado completo y la figura sale a rayas.

### `overflow-x: clip`, nunca `hidden`
`hidden` en el body lo convierte en contenedor de scroll y el navbar deja de
ser sticky. El resplandor del sol se sale del hero por la derecha: por eso
`.hero` también lleva `overflow-x: clip`.

### Las entradas laterales desbordan en móvil
Un elemento con `variant="left|right"` queda desplazado 26px mientras espera a
entrar, y el ancho de scroll se va a 396px en una pantalla de 390. `Reveal` ya
los convierte en entrada vertical por debajo de 1024px, donde se apilan las columnas.

### `background-origin` con gradientes
Cualquier gradiente sobre un elemento con `border` o con `padding` + máscara
necesita `background-origin: border-box`. Si no, el navegador rellena ese
borde **repitiendo el mosaico** y aparecen colores del otro extremo del
gradiente. Pasó con el botón primario y el marco del retrato del diseño
anterior.

### `backdrop-filter: blur()` mata la retícula
El fondo de canvas es el elemento más característico del sitio. Un blur sobre
una tarjeta deja los puntos de detrás al 59% de su contraste. Si necesitas
separar una superficie, usa **tinte oscuro**, no desenfoque.

### Mayúsculas en nombres de archivo
`Livegrid.jsx` importado como `LiveGrid` compila en Windows y **truena** en
cualquier build en Linux (CI, Vercel). Para renombrar hace falta el paso
intermedio, porque git en Windows tampoco distingue mayúsculas:

```bash
git mv src/components/Archivo.jsx src/components/Tmp.jsx
git mv src/components/Tmp.jsx src/components/Archivo.jsx
```

### Digital7 trae un solo peso
Pedirle `font-weight: 700` hace que el navegador sintetice la negrita
engordando los trazos, y en una fuente de siete segmentos eso emborrona los
dígitos. Déjala en 400.

### Las imágenes nunca se amplían, se reducen demasiado
Si algo se ve pixelado, mide `naturalWidth` contra el ancho mostrado antes de
asumir que se está estirando. El problema real han sido reducciones de hasta
23x. Las capturas van en WebP a q85, a su tamaño original: la vista completa
del modal las muestra hasta 1296px.

---

## Antes de cerrar un cambio

- `npm run build` sin errores y `npx eslint .` limpio
- abrirlo en el navegador, no solo compilarlo
- probar a **1440, 900 y 390px**, y comprobar que
  `document.documentElement.scrollWidth` no supera el ancho de la ventana
- si tocaste animaciones: probar con `prefers-reduced-motion` activo y
  confirmar que nada queda invisible
- si tocaste el modal: Escape, flechas, click fuera, y que el scrim tape el
  navbar (`.pm-scrim` va en `z-index: 70`, el navbar en 60). En la vista
  completa (z 80), Escape la cierra a ella sin cerrar la ficha

**Mide en vez de suponer.** Varias veces en este proyecto "se ve mal" resultó
ser otra cosa distinta a la que parecía. Si vas a comparar dos opciones,
busca un número: contraste real, alfa del canvas, altura computada. Y cuidado
con medir con el cursor encima de lo que mides — el `:hover` desplaza la
tarjeta 3px y arruina la comparación.

---

## Pendientes

- `src/data/contact.js`: `cv` está en `null` (sin CV, los botones de descarga
  no se renderizan)
- `src/data/experience.js`: el año de inicio de la carrera (2022) está deducido
- la descripción de Tec de Monterrey en `experience.js` es provisional
- el link del Blog lleva a una página "coming soon"
- la foto del hero es de 400×400 y en pantallas retina se ve ampliada: hace
  falta una de ~800px
- los logos de Experience pesan de más para 28px: `softtek.svg` 39 KB (el
  recorte del viewBox no quita los trazados de fuera) y `tec.svg` 17 KB
- Plus Jakarta Sans viene de Google Fonts y se descubre tarde: alojarla en
  el sitio con `preload` adelantaría ~1.5 s en conexiones lentas
- `npm run deploy` publica `dist` sin compilar antes (no hay `predeploy`)
- `.prettierrc` existe, pero nada lo ejecuta y no coincide con el estilo real
- el icono en los resultados de Google sale de la raíz `peltre.github.io/`,
  que es otra página sin icono

---

## Cómo trabajar conmigo

- Responde en español. El contenido del sitio va en inglés.
- Comentarios en el código: una o dos líneas, solo donde algo no sea obvio.
  Nada de bloques explicativos largos.
- Cuando cambies archivos, **adjúntalos**. No pegues el código en el chat.
- Dime qué cambiaste y por qué, sin adornos. Si te equivocaste en algo, dilo.
- No cambies cosas que no pedí. Si de paso ves algo mal, señálalo en vez de
  arreglarlo por tu cuenta.