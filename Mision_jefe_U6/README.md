# M6 · Boss Final — Trick or Meat con Next.js 16 🥩

La tienda de **Trick or Meat**, la suscripción (inventada) de chuletones madurados de la M5, convertida en una app de **Next.js 16 con App Router**. Tiene una «cámara» con los cortes del mes, una página de detalle por corte con una ruta dinámica, y un formulario que hace el pedido contra un **mini-API propio** (Route Handlers).

> «Servidor y cliente, unidos por fin.»

**Producción:** _pendiente de desplegar en Vercel_

## Qué hace

- **Portada (`/`)**: hero con la llamada a entrar en la cámara y dos cortes destacados.
- **La cámara (`/cortes`)**: los 4 cortes del mes en tarjetas. Al lado hay una lista de cortes que sale del layout anidado y se queda fija al navegar.
- **Detalle (`/cortes/[slug]`)**: foto, raza, maduración, peso, precio y cómo hacerlo en casa, más el **formulario de pedido**.
- **Pedido**: eliges piezas (el total estimado se actualiza al momento), nombre y email. Se envía a `POST /api/pedidos`. Si va bien, el formulario se cambia por un **ticket** con el número de pedido y el total que calcula el servidor. Si la API responde 400, sus errores salen debajo de cada campo.
- **404**: un corte que no existe (`/cortes/pollo`) muestra «Ese corte no está en la cámara». Cualquier otra URL inexistente muestra la 404 general. Las dos devuelven un **estado HTTP 404** de verdad.
- **Errores**: si falla la carga de datos en `/cortes`, `error.tsx` muestra «Se nos ha cortado la luz de la cámara» con un botón de reintentar.

## Cómo arrancarlo

Dentro de la carpeta `Mision_jefe_U6`:

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

Otros scripts:

- `npm run build`: compila para producción y genera estáticas la portada, `/cortes` y las 4 páginas de detalle.
- `npm start`: sirve esa compilación.
- `npm run lint`: ESLint con la configuración de Next.

## Estructura

```
Mision_jefe_U6/
├── app/
│   ├── layout.tsx               Layout raíz: <html>, fuentes, cabecera y pie
│   ├── page.tsx                 Portada
│   ├── not-found.tsx            404 general
│   ├── globals.css              Tailwind v4 + tokens de la M5 (@theme)
│   ├── cortes/
│   │   ├── layout.tsx           Layout anidado: lista lateral de cortes
│   │   ├── page.tsx             /cortes, la cámara
│   │   ├── error.tsx            Error boundary de /cortes ('use client')
│   │   └── [slug]/
│   │       ├── page.tsx         /cortes/[slug]: generateStaticParams, generateMetadata, notFound()
│   │       └── not-found.tsx    404 de un corte que no existe
│   └── api/
│       ├── cortes/route.ts          GET /api/cortes
│       ├── cortes/[slug]/route.ts   GET /api/cortes/[slug]
│       └── pedidos/route.ts         POST /api/pedidos
├── components/
│   ├── Cabecera.tsx             Server Component
│   ├── TarjetaCorte.tsx         Server Component
│   └── FormularioPedido.tsx     Client Component ('use client'): el único interactivo
├── lib/
│   ├── cortes.ts                Datos de los cortes + getCortes() / getCorte(slug)
│   └── pedidos.ts               validarPedido() y guardarPedido() (array en memoria)
└── public/                      Fotos en WebP (reutilizadas de la M5)
```

### Árbol de layouts

```
RootLayout (cabecera + pie)
├── /                    page.tsx
└── CortesLayout (lista lateral)
    ├── /cortes          page.tsx
    └── /cortes/[slug]   page.tsx  → si no existe: [slug]/not-found.tsx
```

Al pasar de un corte a otro, Next solo cambia el `page.tsx`: la cabecera y la lista lateral se quedan montadas.

## El mini-API

| Método y ruta              | Respuesta                                                        |
| -------------------------- | ---------------------------------------------------------------- |
| `GET /api/cortes`          | **200** con la lista de cortes                                   |
| `GET /api/cortes/[slug]`   | **200** con el corte, o **404** `{ error }` si no existe         |
| `POST /api/pedidos`        | **201** con el pedido creado (`id`, `total`, `creado`…)          |
|                            | **400** `{ error }` si el cuerpo no es JSON                      |
|                            | **400** `{ errores: { campo: mensaje } }` si los datos no valen o el corte no existe |
| Cualquier otro método      | **405** Method Not Allowed (lo pone Next solo)                   |

Ejemplo de cuerpo del POST:

```json
{ "slug": "picana-angus", "cantidad": 2, "nombre": "Juan", "email": "juan@correo.es" }
```

El **precio no viaja desde el cliente**: el servidor lo busca con el `slug` y calcula el total. Aunque alguien mande `"precio": 1` a mano, se le cobra el precio real.

## Decisiones

- **Servidor por defecto.** Todas las páginas y los layouts son Server Components `async` que hacen `await getCortes()` / `await getCorte(slug)`. Al navegador llega HTML ya pintado y ningún JavaScript de esas partes.
- **Un solo `'use client'`**, en `FormularioPedido`, porque es lo único que necesita estado (`useState`), eventos (`onChange`, `onSubmit`) y `fetch` desde el navegador. El `error.tsx` también es cliente, pero porque Next lo exige: los error boundaries reaccionan en el navegador.
- **La frontera servidor/cliente** está en la página del detalle. El servidor carga el corte y le pasa al formulario solo datos simples (`slug`, `nombreCorte`, `precio`, `maximo`). El formulario importa de `lib/pedidos` **solo los tipos** (`import type`), así que no se lleva código del servidor al navegador.
- **`params` es una promesa** en Next 16: se hace `await params` en la página, en `generateMetadata` y en el Route Handler.
- **`generateStaticParams`** genera en el build el HTML de los 4 cortes. Un slug que no está se intenta renderizar al pedirlo, `getCorte` devuelve `undefined` y la página llama a `notFound()`. `lib/cortes` no decide qué es un 404: solo devuelve el dato o nada.
- **Quité `cacheComponents`**, que `create-next-app` activa por defecto en Next 16.5. Con eso puesto, cualquier dato asíncrono tiene que ir marcado con `'use cache'` o dentro de `<Suspense>`. Para una app con datos fijos, el modelo clásico (páginas estáticas + `generateStaticParams`) es más sencillo de explicar.
- **Validación en dos sitios con papeles distintos.** El formulario usa atributos HTML (`required`, `type="email"`, `min`/`max`) para avisar rápido. La validación que manda es la del servidor (`validarPedido`), que recibe `unknown` porque al API se le puede mandar cualquier cosa sin pasar por el formulario.
- **Tailwind v4 con los tokens de la M5** (`--color-*: initial` y solo nuestra paleta), las mismas fuentes por `@fontsource` y las mismas fotos. Las fuentes van con `@fontsource` y no con `next/font/google` para no depender de descargar nada de Google al compilar.
- **Accesibilidad**: `lang="es"`, `alt` en todas las fotos, `<label>` en cada campo, errores enlazados con `aria-describedby` y `aria-invalid`, ticket con `role="status"` y error con `role="alert"`.

## Uso de IA

He utilizado **Claude Opus 5.5** desde la app de Claude, conectada a mi carpeta del repositorio y a mis notas de Obsidian. He trabajado con el modo **agente**: el código lo escribió el agente, paso a paso, y yo tomé las decisiones.

- **Qué hice yo:**
  - Le pasé el enunciado de la M6 y le pedí que mirara mis notas y mis misiones anteriores para seguir el mismo sistema.
  - Elegí todas las decisiones que me fue planteando antes de cada paso (ver abajo).
- **Lo que decidí yo:**
  - Seguir con Trick or Meat (la M5) en lugar de un tema nuevo.
  - TypeScript.
  - Quitar `cacheComponents`.
  - Que la parte interactiva fuera un formulario de pedido hecho con `useState` + `fetch`, sin librerías, y que al acabar saliera un ticket.
  - Los tres endpoints (`GET` cortes, `GET` corte y `POST` pedidos).
  - Guardar los pedidos en un array en memoria.
  - No añadir un «corte podrido» para forzar el `error.tsx` en la demo.
  - Desplegar en Vercel y no hacer tests.
- **Qué delegué:** el código de cada paso, las comprobaciones automáticas y los commits, con mi autorización y uno por paso.
- **Cómo lo supervisé (instrucciones, fallos y cómo se detectaron):**
  - La instrucción fue ir **paso a paso**, preguntarme cada decisión y mantenerlo sencillo. Cada paso acabó con un build, un commit y un resumen de lo hecho.
  - **Next 16.5 no es el Next que conoce la IA.** El proyecto que crea `create-next-app` trae un `AGENTS.md` que avisa de cambios. Por ejemplo, en `error.tsx` la función para reintentar ahora se llama `retry` (antes era `reset`), y `cacheComponents` viene activado. El agente leyó la documentación que trae el propio paquete en `node_modules/next/dist/docs` en vez de fiarse de lo que recordaba.
  - **Fallo 1:** el primer intento de crear el proyecto falló porque el nombre `Mision_jefe_U6` tiene mayúsculas y npm no las acepta. Se creó con otro nombre y se cambió el `name` del `package.json`.
  - **Fallo 2:** en móvil (390 px) la página medía 811 px de ancho. La comprobación automática de `scrollWidth` lo cazó: los grids sin columnas explícitas se ensanchaban hasta el tamaño real de las fotos (640 px). Se arregló con `grid-cols-1` y `min-w-0`.
  - **Fallo 3:** durante esa corrección, las capturas seguían saliendo mal porque el servidor de prueba antiguo no se había parado y servía la versión vieja. Se detectó porque las clases del HTML no coincidían con el código.
  - La API se probó con `curl` (200, 201, 400, 404 y 405), incluido mandar un `precio` falso. El formulario se probó en un navegador automático, también forzando los errores 400 del servidor. El `error.tsx` se probó lanzando un error temporal que después se quitó.
- **Prompts principales** (reales, con las erratas corregidas):
  - «Vamos a hacer la práctica final 6 de web. Como siempre, mira el Obsidian para saber dónde está todo y nos ponemos con ello. […] Hazme las preguntas necesarias para cumplir todos los requisitos con lo mínimo. […] Vamos a mantener algo sencillo. Quiero que me preguntes por todo lo necesario de toma de decisiones, vamos haciendo paso por paso y vas haciendo los commits.»

## Autopsia

**¿Las páginas de servidor piden los datos a mi propio API o los leen directamente?**
Las páginas (Server Components) llaman directamente a `getCortes()` / `getCorte()` de `lib/cortes.ts`. El API (`/api/...`) lo usa el **navegador**: el formulario hace `fetch('/api/pedidos')`. La alternativa descartada era que las páginas también hicieran `fetch('http://…/api/cortes')`. Así todo pasaría por el API, pero un Server Component ya está en el servidor: hacer una petición HTTP a sí mismo es un viaje de ida y vuelta inútil, necesita la URL absoluta del sitio y en el build ni siquiera hay servidor al que llamar. El coste de mi opción es que hay dos puertas a los mismos datos (las páginas y el API). Lo compensé con que las dos usan las mismas funciones de `lib/`, así que la lógica no está repetida.

**¿Dónde se guardan los pedidos?**
En un array en memoria dentro de `lib/pedidos.ts`. La alternativa era una base de datos de verdad (o un archivo JSON). Es lo correcto en una tienda real, pero añade instalación, credenciales y conceptos que la misión no pide. El precio de mi opción es que los pedidos **se pierden al reiniciar el servidor**, y en Vercel cada instancia tiene su propio array. Por eso no hice un `GET /api/pedidos`: listaría datos que pueden desaparecer o no coincidir entre peticiones. El API sí calcula el total y devuelve el pedido con su número, y el día que haya base de datos solo cambia `guardarPedido()`.

## Créditos

Fotos de Dana Cetojevic, Magnus Jonasson, Pits Riccardo, Engin Akyurt, Tiago Morheto y Jagjeet Dhuna, de Pexels y Unsplash (licencia libre). Son las mismas de la M5, recortadas y en WebP.
