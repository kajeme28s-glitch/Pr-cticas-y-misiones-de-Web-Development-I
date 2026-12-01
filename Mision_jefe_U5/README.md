# M5 · Pixel Perfect — Trick or Meat 🥩

Landing page de **Trick or Meat**, una suscripción (inventada) de chuletones madurados que llegan cada mes a casa. Está maquetada con **Tailwind CSS v4** en modo CSS-first, sobre React 19 + Vite 8. Es responsive de móvil a escritorio y tiene dos temas: el claro, que imita un mostrador de carnicería, y el **modo brasa**, que es el oscuro.

> «Utility-first o nada.»

## Qué hace

- **Cabecera** con logo, navegación, botón de tema y llamada a pedir. En móvil el menú baja a una segunda fila y se desliza en horizontal. Desde `lg` se queda fija arriba.
- **Hero «¿Truco o chuletón?»**: una foto de un lomo alto con una **etiqueta de báscula** ladeada encima («Total: un domingo arreglado»), un ticket de turno y un sello de «Está buenísimo».
- **Cómo funciona**: 3 pasos.
- **Los cortes del mes**: 4 tarjetas con foto, días de maduración y peso.
- **Mapa de la vaca**: un dibujo hecho con bloques en SVG, con 7 zonas numeradas y una leyenda con chistes.
- **Escala de maduración**: de 21 a 60 días, con un rojo que cambia de tono en cada escalón.
- **Planes**: 3 precios, con el central destacado.
- **Preguntas frecuentes**: un acordeón con `<details>`, sin JavaScript.
- **Llamada final y pie**: el pie incluye los créditos de las fotos.
- **Modo brasa**: un botón alterna el tema y lo recuerda. Si nunca lo has pulsado, la página arranca con el tema de tu sistema. El cambio se anima con un círculo que crece desde el botón.
- **★ Bonus**: animación de entrada registrada en `@theme`. La etiqueta cae y rebota, el ticket tiembla y el sello se estampa.
- **Animaciones con el scroll**: las tarjetas «se colocan en el mostrador» mientras bajas, y una barra de cocción arriba marca cuánto llevas leído.

## Cómo arrancarlo

Dentro de la carpeta `Mision_jefe_U5`:

```bash
npm install
npm run dev
```

Abrir la URL que muestra Vite (normalmente http://localhost:5173).

Otros scripts:

- `npm run build`: compila a `dist/`.
- `npm run preview`: sirve esa compilación.
- `npm run format`: Prettier con el plugin de Tailwind, que además ordena las clases.

## Estructura

```
Mision_jefe_U5/
├── index.html                  script que pone .dark antes de pintar (evita el parpadeo) y clases del <body>
├── vite.config.js              plugins react() y tailwindcss()
├── .prettierrc                 prettier-plugin-tailwindcss + tailwindStylesheet
└── src/
    ├── index.css               @import "tailwindcss", @custom-variant dark, @theme, @utility y capa base
    ├── main.jsx                fuentes (@fontsource) y montaje de React
    ├── App.jsx                 orden de las secciones + enlace «Saltar al contenido»
    ├── data.js                 todo el contenido: enlaces, pasos, cortes, zonas, escala, planes y preguntas
    ├── lib/cn.js               clsx + tailwind-merge (con nuestros tokens registrados)
    ├── hooks/useTema.js        modo brasa: clase .dark, localStorage y View Transition
    ├── assets/                 6 fotos en WebP (30–60 KB cada una)
    └── components/
        ├── Cabecera.jsx, Logo.jsx, BotonTema.jsx
        ├── Hero.jsx, EtiquetaBascula.jsx, Sello.jsx
        ├── Pasos.jsx, Cortes.jsx, TarjetaCorte.jsx
        ├── MapaVaca.jsx, Maduracion.jsx
        ├── Planes.jsx, Preguntas.jsx, Pedido.jsx, Pie.jsx
        └── Boton.jsx, TituloSeccion.jsx    piezas reutilizables
```

Las fotos originales de referencia están en `fotos/`, que va en el `.gitignore` y no se sube.

## Decisiones técnicas

### Tailwind v4 CSS-first

- No hay `tailwind.config.js`. Toda la configuración vive en `src/index.css`.
- `@import "tailwindcss";` sustituye a las tres directivas `@tailwind` de la v3.
- `@tailwindcss/vite` es el plugin oficial. Vite lee el CSS y genera solo las clases que se usan.
- `.prettierrc` lleva `"tailwindStylesheet": "./src/index.css"`. Sin esa línea, el plugin de Prettier no conoce nuestras clases propias (`bg-sangre-700`…) y las ordena mal.

### Sistema de diseño en `@theme`

- **`--color-*: initial;`** borra la paleta de serie. Solo existen nuestros colores, así que `bg-blue-500` no genera nada y es imposible salirse del sistema sin darse cuenta.
- **Colores:**
  - Neutros del tema claro: `azulejo`, `junta`, `hueso`, `tinta`, `tinta-suave`.
  - Neutros del modo brasa: `carbon`, `junta-brasa`, `ceniza`, `humo`, `humo-suave`, `ascua`.
  - Rampas de marca al estilo de Tailwind: `sangre-50…950`, `mostaza-100/400/900`, `perejil-50…900`.
- **Tipografía:**
  - `--font-display` es Bricolage Grotesque y `--font-body` es Atkinson Hyperlegible, una fuente pensada para leerse bien.
  - Las dos se cargan con `@fontsource`, desde el propio proyecto y sin depender de Google Fonts.
  - Hay además un `--leading-apretado` (0,9) para los titulares grandes.
- **Espaciado:** la escala numérica de serie (`p-6`, `gap-6`…) más dos tokens con nombre, `--spacing-gutter` (margen lateral) y `--spacing-seccion` (padding vertical de sección).
- **Sombras duras:** `--shadow-dura-s/m/l` usan `var(--color-tinta)`. Tailwind convierte ese color en `var(--tw-shadow-color, …)`, así que `dark:shadow-ascua` las vuelve naranjas sin necesitar tokens duplicados.
- **Utilidades propias con `@utility`:**
  - `fondo-azulejo` / `fondo-azulejo-brasa`: la rejilla de juntas, hecha con dos degradados.
  - `al-bajar` / `barra-coccion`: las animaciones con el scroll.
- **Cero valores arbitrarios** (`[...]`) en los `className`. Si algo se repetía, pasó a ser un token.
- **`cn()` = `twMerge(clsx(...))`**: registra las sombras `dura-*` y los espaciados `gutter`/`seccion` con `extendTailwindMerge`. Sin eso, `cn("shadow-dura-m", "shadow-none")` dejaría las dos clases.

### Mobile-first y breakpoints

- Las clases sin prefijo son las del móvil; luego se amplía con `sm:`, `md:` y `lg:`. Todo se ha revisado a **360, 768 y 1280 px** en los dos temas, sin scroll horizontal.
- El hero es de una columna en móvil y pasa a dos desde `lg`. Con dos columnas a 768 px el titular no cabía bien.
- La navegación vuelve a la misma fila que el logo solo desde `lg`. A 768 px empujaba los botones a otra línea.
- La cabecera es fija (`sticky`) solo desde `lg`. En móvil, con dos filas, se comía demasiada pantalla.

### Flexbox y Grid

| Dónde                       | Qué                                                   | Por qué                                                          |
| --------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------- |
| Cabecera                    | `flex flex-wrap` + `order-last w-full lg:order-none`  | El nav cambia de fila según el ancho                             |
| Hero                        | `grid lg:grid-cols-2`                                 | Texto y foto, en dos dimensiones                                 |
| Pasos / Planes              | `grid md:grid-cols-3`                                 | Tarjetas iguales en fila                                         |
| Cortes                      | `grid sm:grid-cols-2 lg:grid-cols-4`                  | 1 → 2 → 4 columnas                                               |
| Tarjetas de cortes y planes | `flex flex-col h-full` + `flex-1` / `mt-auto`         | Todas miden lo mismo y los botones quedan alineados abajo        |
| Maduración                  | `grid lg:grid-cols-5` con `col-span-2` / `col-span-3` | Foto y texto en proporción 2:3                                   |
| Escala                      | `grid gap-0.75` sobre fondo `tinta`                   | Las líneas de 3 px entre celdas son el hueco del grid, no bordes |
| Etiqueta de báscula         | filas `flex justify-between` dentro de un `<dl>`      | Nombre a la izquierda, valor a la derecha                        |
| Pie                         | `grid md:grid-cols-3`                                 | Marca, enlaces y notas                                           |

El sello, el ticket y la etiqueta usan `absolute` (o margen negativo) para superponerse a la foto del hero. Son decoración encima de una imagen, no el layout de la página.

### Modo oscuro («modo brasa»)

- `@custom-variant dark (&:where(.dark, .dark *));` activa `dark:` con la clase `.dark` en `<html>`. Así lo controla el botón, y no solo la preferencia del sistema.
- `index.html` lleva un script mínimo en el `<head>` que pone `.dark` **antes de pintar**: usa el tema guardado o, si no hay, el del sistema. Sin él se vería un parpadeo blanco al cargar.
- `useTema` cambia la clase, guarda la elección en `localStorage` y anima el cambio con la **View Transitions API**: un círculo con `clip-path` que nace en el botón. `flushSync` hace que React pinte el icono nuevo dentro de la misma captura. Si el navegador no tiene la API o se pide menos movimiento, el cambio es instantáneo.
- Cada elemento lleva su pareja `dark:` (`bg-hueso dark:bg-ceniza`, `text-tinta dark:text-humo`…). En modo brasa, el rojo de marca pasa de `sangre-700` a `sangre-400` y el texto sobre él pasa a ser oscuro.
- `color-scheme: dark` adapta las barras de scroll y los controles nativos, y hay un `<meta name="theme-color">` por tema.

### Contraste medido (WCAG AA)

Se calculó con la fórmula de luminancia de WCAG para cada pareja de colores que usa la página:

| Uso                       | Claro                                | Ratio      | Brasa                                | Ratio      |
| ------------------------- | ------------------------------------ | ---------- | ------------------------------------ | ---------- |
| Texto principal           | `tinta` / `azulejo`                  | 15,4       | `humo` / `carbon`                    | 15,3       |
| Texto en tarjetas         | `tinta` / `hueso`                    | 17,0       | `humo` / `ceniza`                    | 14,2       |
| Texto secundario          | `tinta-suave` / `azulejo`            | 7,0        | `humo-suave` / `carbon`              | 9,9        |
| Texto secundario en pie   | `tinta-suave` / `hueso`              | 7,8        | `humo-suave` / `ceniza`              | 9,1        |
| Rojo como texto           | `sangre-700` / `hueso`               | 7,9        | `sangre-400` / `ceniza`              | 5,9        |
| Botón principal           | `hueso` / `sangre-700`               | 7,9        | `carbon` / `sangre-400`              | 6,4        |
| Botón mostaza y etiqueta  | `tinta` / `mostaza-400`              | 9,3        | `tinta` / `mostaza-400`              | 9,3        |
| «Cómo funciona»           | `hueso` / `perejil-700`              | 7,8        | `humo` / `perejil-900`               | 10,0       |
| Escala 21 / 30 días       | `tinta` / `sangre-50`, `sangre-200`  | 13,1 / 8,5 | `humo` / `sangre-950`, `sangre-900`  | 11,8 / 9,8 |
| Escala 45 / 60 días       | `hueso` / `sangre-500`, `sangre-800` | 5,5 / 11,7 | `hueso` / `sangre-700`, `sangre-500` | 7,9 / 5,5  |
| Anillo de foco            | `sangre-700` / `azulejo`             | 7,2        | `mostaza-400` / `carbon`             | 9,8        |
| Anillo de foco sobre rojo | `hueso` / `sangre-700`               | 7,9        | `carbon` / `sangre-400`              | 6,4        |

`mostaza-400` como anillo de foco en tema claro daba 1,7:1, así que no se usa ahí. El anillo cambia de color según el tema y el botón mostaza, que va sobre fondo rojo, lleva su propio color de foco.

### Animaciones

- **★ Bonus en `@theme`:**
  - `--animate-caer`, `--animate-temblar` y `--animate-sellar`, con sus `@keyframes` dentro de `@theme`. Tailwind las convierte en las utilidades `animate-caer`, etc.
  - Se usan como `motion-safe:animate-caer`, así que con «reducir movimiento» no se mueve nada.
  - Solo animan `transform` y `opacity`. Los elementos ya van girados con `-rotate-3`, que en la v4 es la propiedad `rotate`, así que las keyframes terminan en `transform: none` para no deshacer ese giro.
- **Con el scroll:**
  - `animation-timeline: view()` ata la animación de las tarjetas a lo que se ve de cada una. `scroll(root)` ata la barra de cocción al scroll de la página. No usan JavaScript.
  - Están dentro de `@supports`, así que en navegadores sin soporte (Firefox, de momento) la página se ve normal.
  - Las tarjetas van con `motion-safe:`.

### Accesibilidad

- HTML semántico:
  - `header`, `nav` con `aria-label`, `main`, `section` con `aria-labelledby` y `footer`.
  - Un `h1` y los `h2`/`h3` en orden.
  - Listas `<ol>` donde el orden importa (pasos, zonas, escala).
- Hay un enlace **«Saltar al contenido»** visible al pulsar Tab, y un **anillo de foco** (`:focus-visible`) en todo lo interactivo.
- El botón de tema es solo un icono, así que lleva `aria-label` y `aria-pressed`. Mide 48×48 px; los enlaces del menú tienen al menos 44 px de alto.
- Las fotos tienen `alt` descriptivo, `width`/`height` (para que la página no salte al cargar) y `loading="lazy"`, salvo la del hero, que lleva `fetchPriority="high"`.
- SVG: el mapa y el sello llevan `role="img"` + `aria-label`; el código de barras y los iconos, `aria-hidden`.
- Las FAQ son `<details>`/`<summary>` nativos: teclado y lector de pantalla incluidos.
- Los números y sus unidades («45 días», «39 €») van unidos con un espacio que no se parte.
- `lg:scroll-pt-24` hace que la cabecera fija no tape el título de la sección a la que saltas.

## Cómo probarlo

1. Abre la página a 360, 768 y 1280 px (en DevTools, el modo dispositivo). No debe aparecer scroll horizontal en ningún ancho.
2. Recarga: la etiqueta de la báscula cae y rebota, el ticket tiembla y el sello se estampa.
3. Baja despacio con la rueda: las tarjetas se colocan y la barra de arriba se llena. Si subes, se deshace.
4. Pulsa la llama: el modo brasa se extiende en círculo. Recarga y el tema se mantiene.
5. Recorre la página con Tab: el primer Tab muestra «Saltar al contenido» y el anillo de foco se ve siempre, también en la llamada final roja.
6. Activa «reducir movimiento» en el sistema: no se anima nada y todo sigue visible.
7. Abre la página en Firefox: sin animaciones de scroll, pero completa.

## Créditos

Fotos de Dana Cetojevic, Magnus Jonasson, Pits Riccardo, Engin Akyurt, Tiago Morheto y Jagjeet Dhuna, de Pexels y Unsplash (licencia libre). Se recortaron y se pasaron a WebP para la web.

## Uso de IA

He utilizado **Claude Opus 5.5** desde la app de Claude, conectada a la carpeta del repositorio en mi PC.

- **Qué hice yo:**
  - Le pasé la rúbrica y el PDF de la teoría de la U5, y le pedí que revisara mis misiones anteriores y mis notas para seguir el mismo estilo.
  - Busqué y descargué las fotos de referencia.
  - Probé la página en mi navegador con `npm run dev` e hice yo los commits de las primeras fases.
- **Lo que decidí yo:**
  - Un producto inventado: Trick or Meat, una suscripción a chuletones de la mejor calidad.
  - Humor en el texto y en lo visual, pero sin estética de Halloween.
  - React + Vite y el botón de tema que arranca con el tema del sistema.
  - Hacer primero un boceto.
  - Usar todas las skills y herramientas disponibles.
  - Añadir animaciones al hacer scroll.
  - Sacar las fotos de referencia del repo.
- **Qué delegué:**
  - El boceto visual en Claude Design y el Design System con los tokens.
  - El código de cada fase.
  - La optimización de las fotos.
  - Las comprobaciones.
  - Los dos últimos commits (fase 7 y limpieza del repo), con mi autorización.
- **Skills y herramientas:**
  - `ui-ux-pro-max` para el estilo, la paleta y las fuentes.
  - `frontend-design` para la dirección visual.
  - `web-design-guidelines` para la auditoría de interfaz y accesibilidad.
  - Codex, a través de mi orquestador local, para una revisión de la fase 2. Solo devolvió un veredicto sin detalles, así que no se aplicó nada de él.
- **Cómo se verificó:**
  - `npm run build` en cada fase.
  - Capturas automáticas a 360, 768 y 1280 px en los dos temas, comprobando que no hubiera scroll horizontal.
  - Pruebas de la animación, del cambio de tema, del foco con Tab y de «reducir movimiento».
  - Cálculo de los contrastes WCAG.
  - Mi prueba manual en el navegador.
- **Prompts principales** (reales, con las erratas corregidas):
  - «Vamos a hacer la M5 de web, te paso la rúbrica […] ¿Qué hay que hacer? Haz un breve resumen y pregúntame en lo que hay que tomar decisiones y montamos una idea.»
  - «Quiero algo con lo que usemos todas las skills y plugins que tenemos instaladas en el entorno (si hace falta dime cómo se usan, qué necesitas y te voy respondiendo).»

## Autopsia

**¿Paleta de serie o solo la nuestra? ¿Variables que cambian solas o `dark:` en cada elemento?**
Quité toda la paleta de Tailwind con `--color-*: initial` y definí los colores de los dos temas como tokens separados (`hueso`/`ceniza`, `tinta`/`humo`…). Así cada elemento lleva su pareja `dark:`. La alternativa descartada era definir tokens semánticos (`--color-fondo`, `--color-texto`) y redefinirlos dentro de `.dark`: con eso bastaría escribir `bg-fondo` y el tema cambiaría solo, con mucho menos código. Elegí `dark:` porque la misión pide aplicarlo «con criterio», y así se ve en el HTML qué cambia en cada tema. Por ejemplo, el rojo de marca no solo se aclara: el texto encima pasa de claro a oscuro. A cambio, las clases son más largas (`border-tinta dark:border-humo` se repite mucho). Lo compensé metiendo esas combinaciones en componentes (`Boton`, `TituloSeccion`, `TarjetaCorte`).

**¿Fotos reales o ilustraciones?**
El boceto tenía las piezas de carne dibujadas en SVG, y la alternativa era mantenerlo así: cero kilobytes de imágenes y un estilo totalmente gráfico. Elegí fotos reales porque es una tienda de comida, y una ilustración plana de un chuletón no da hambre. Además, la etiqueta de báscula queda mejor encima de una foto. El coste es el peso y la responsabilidad de los créditos. Lo resolví recortando cada foto y pasándola a WebP (de 2–10 MB a 30–60 KB), con `loading="lazy"`, y citando a los autores en el pie y aquí. El SVG se quedó donde aporta más que una foto: el mapa de la vaca, el sello, el logo y el código de barras.
