import fotoChuleton from "./assets/corte-chuleton.webp";
import fotoLomo from "./assets/corte-lomo.webp";
import fotoTomahawk from "./assets/corte-tomahawk.webp";
import fotoPicana from "./assets/corte-picana.webp";

// Contenido de la landing separado de los componentes: para cambiar un texto no hay que tocar el JSX.

// Navegación: la usan la cabecera y el pie
export const enlaces = [
  { href: "#como", texto: "Cómo funciona" },
  { href: "#cortes", texto: "Cortes" },
  { href: "#planes", texto: "Planes" },
  { href: "#preguntas", texto: "Preguntas" },
];

export const pasos = [
  {
    titulo: "Eliges la caja",
    texto: "Dos, cuatro o seis chuletones. Puedes cambiar de tamaño cada mes.",
  },
  {
    titulo: "El carnicero la prepara",
    texto:
      "Cortamos el día antes del envío. Nada de piezas olvidadas en una cámara.",
  },
  {
    titulo: "Llega fría a tu casa",
    texto:
      "Caja isotérmica, hielo seco y un aviso cuando el repartidor está cerca.",
  },
];

export const cortes = [
  {
    nombre: "Chuletón de vaca gallega",
    datos: "45 días · 1,2 kg",
    nota: "El que pides si alguien te mira mal en la barbacoa.",
    foto: fotoChuleton,
    alt: "Dos chuletones crudos sobre una rejilla de acero, vistos desde arriba",
  },
  {
    nombre: "Lomo alto de frisona",
    datos: "30 días · 900 g",
    nota: "Más magro, menos culpa. Un poco menos.",
    foto: fotoLomo,
    alt: "Pieza entera de lomo alto con mucha grasa infiltrada, sobre una tabla de madera",
  },
  {
    nombre: "Tomahawk de rubia",
    datos: "60 días · 1,5 kg",
    nota: "Viene con mango de hueso. Sirve para discutir.",
    foto: fotoTomahawk,
    alt: "Costillar madurado con cinco huesos largos apuntando hacia arriba",
  },
  {
    nombre: "Picaña de angus",
    datos: "21 días · 1 kg",
    nota: "Para el que dice que el chuletón tampoco es para tanto.",
    foto: fotoPicana,
    alt: "Mano con guante negro sujetando un corte grueso de vaca con su capa de grasa",
  },
];

// Zonas del mapa de la vaca: x, y, ancho y alto son coordenadas del viewBox del SVG
export const zonas = [
  {
    nombre: "Aguja",
    chiste: "Guisos de abuela. No viene en la caja, pero la respetamos.",
    x: 100,
    y: 60,
    w: 80,
    h: 84,
  },
  {
    nombre: "Lomo alto",
    chiste: "De aquí sale el chuletón. La zona VIP de la vaca.",
    x: 180,
    y: 60,
    w: 90,
    h: 84,
    destacada: true,
  },
  {
    nombre: "Lomo bajo",
    chiste: "Entrecot y solomillo. La zona tranquila.",
    x: 270,
    y: 60,
    w: 100,
    h: 84,
  },
  {
    nombre: "Cadera",
    chiste: "Donde vive la picaña. Saludos a Brasil.",
    x: 370,
    y: 60,
    w: 90,
    h: 84,
  },
  {
    nombre: "Pecho",
    chiste: "Para el cocido. Otro día hablamos.",
    x: 100,
    y: 144,
    w: 110,
    h: 64,
  },
  {
    nombre: "Falda",
    chiste: "Hamburguesas con dignidad.",
    x: 210,
    y: 144,
    w: 130,
    h: 64,
  },
  {
    nombre: "Babilla",
    chiste: "Filetes empanados de táper. Un clásico.",
    x: 340,
    y: 144,
    w: 120,
    h: 64,
  },
];

// Cada escalón oscurece el rojo. Las clases van completas para que Tailwind las encuentre al escanear.
export const escala = [
  {
    dias: 21,
    sabor: "Tierno y limpio. Para empezar sin miedo.",
    clases: "bg-sangre-50 text-tinta dark:bg-sangre-950 dark:text-humo",
  },
  {
    dias: 30,
    sabor: "Más intenso, con un fondo a mantequilla.",
    clases: "bg-sangre-200 text-tinta dark:bg-sangre-900 dark:text-humo",
  },
  {
    dias: 45,
    sabor: "Nuez tostada. Aquí la gente se calla.",
    clases: "bg-sangre-500 text-hueso dark:bg-sangre-700",
  },
  {
    dias: 60,
    sabor: "Queso curado. Esto ya es otra liga.",
    clases: "bg-sangre-800 text-hueso dark:bg-sangre-500",
  },
];

export const planes = [
  {
    nombre: "La de prueba",
    cantidad: "2 chuletones al mes",
    precio: 39,
    extras: [
      "Unos 2,4 kg de carne",
      "Sal en escamas de regalo",
      "Cancelas cuando quieras",
    ],
  },
  {
    nombre: "La de siempre",
    cantidad: "4 chuletones al mes",
    precio: 72,
    extras: [
      "Unos 4,8 kg de carne",
      "Un corte sorpresa cada mes",
      "Envío gratis",
    ],
    destacado: true,
  },
  {
    nombre: "La del clan",
    cantidad: "6 chuletones al mes",
    precio: 99,
    extras: [
      "Unos 7,2 kg de carne",
      "Eliges tú los cortes",
      "Envío gratis y prioritario",
    ],
  },
];

export const preguntas = [
  {
    pregunta: "¿Puedo saltarme un mes?",
    respuesta:
      "Sí. Desde tu cuenta pausas el próximo envío hasta tres días antes. Sin llamadas ni formularios eternos.",
  },
  {
    pregunta: "¿Y si no estoy en casa?",
    respuesta:
      "La caja aguanta 48 horas fría. Te avisamos el día antes para que elijas otra hora o un vecino de confianza.",
  },
  {
    pregunta: "¿Cuánto dura en la nevera?",
    respuesta:
      "Envasado al vacío, unos 10 días. Si lo congelas, meses. Aunque nadie lo ha conseguido.",
  },
  {
    pregunta: "¿Enviáis a Canarias o Baleares?",
    respuesta:
      "Todavía no. El hielo seco y los aviones no se llevan bien, pero estamos en ello.",
  },
];

// Autores de las fotos (Pexels y Unsplash, licencia libre)
export const creditosFotos =
  "Dana Cetojevic, Magnus Jonasson, Pits Riccardo, Engin Akyurt, Tiago Morheto y Jagjeet Dhuna (Pexels y Unsplash)";
