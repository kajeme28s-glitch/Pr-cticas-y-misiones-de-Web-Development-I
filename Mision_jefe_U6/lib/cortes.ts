// Capa de datos de los cortes. Solo la usan código de servidor:
// las páginas (Server Components) y los Route Handlers de app/api.
// Las funciones son async para simular una base de datos: el día que haya una de verdad,
// solo cambia este archivo y quien las llama sigue usando `await`.

export type Corte = {
  slug: string; // identificador que va en la URL: /cortes/[slug]
  nombre: string;
  raza: string;
  dias: number; // días de maduración
  peso: number; // gramos por pieza
  precio: number; // euros por pieza
  nota: string; // la frase graciosa de la tarjeta
  descripcion: string;
  consejo: string; // cómo hacerlo en casa
  alt: string;
};

const cortes: Corte[] = [
  {
    slug: "chuleton-gallega",
    nombre: "Chuletón de vaca gallega",
    raza: "Rubia gallega",
    dias: 45,
    peso: 1200,
    precio: 54,
    nota: "El que pides si alguien te mira mal en la barbacoa.",
    descripcion:
      "Lomo alto de vaca vieja con su hueso y una capa de grasa amarilla que huele a avellana. Cuarenta y cinco días en cámara le dan un sabor intenso sin llegar a queso.",
    consejo:
      "Sácalo de la nevera una hora antes. Brasa muy fuerte, 4 minutos por lado, sal en escamas al final y cinco minutos de reposo.",
    alt: "Dos chuletones crudos sobre una rejilla de acero, vistos desde arriba",
  },
  {
    slug: "lomo-alto-frisona",
    nombre: "Lomo alto de frisona",
    raza: "Frisona",
    dias: 30,
    peso: 900,
    precio: 36,
    nota: "Más magro, menos culpa. Un poco menos.",
    descripcion:
      "Pieza deshuesada con mucha grasa infiltrada. Es la puerta de entrada al madurado: sabor limpio y textura muy tierna.",
    consejo:
      "En sartén de hierro bien caliente, 3 minutos por lado. Córtalo en tiras finas contra la fibra.",
    alt: "Pieza entera de lomo alto con mucha grasa infiltrada, sobre una tabla de madera",
  },
  {
    slug: "tomahawk-rubia",
    nombre: "Tomahawk de rubia",
    raza: "Rubia gallega",
    dias: 60,
    peso: 1500,
    precio: 72,
    nota: "Viene con mango de hueso. Sirve para discutir.",
    descripcion:
      "El chuletón con el hueso de la costilla entero. Sesenta días de maduración: el sabor más profundo de la carta.",
    consejo:
      "Primero a fuego indirecto hasta 50 °C por dentro y después un sellado rápido a la brasa. Termómetro obligatorio.",
    alt: "Costillar madurado con cinco huesos largos apuntando hacia arriba",
  },
  {
    slug: "picana-angus",
    nombre: "Picaña de angus",
    raza: "Angus",
    dias: 21,
    peso: 1000,
    precio: 32,
    nota: "Para el que dice que el chuletón tampoco es para tanto.",
    descripcion:
      "La tapa de la cadera con su capa de grasa. Jugosa, con mucho sabor y el precio más amable de la cámara.",
    consejo:
      "Haz cortes en rombo en la grasa y empieza por ese lado. Filetea grueso, a favor de la grasa.",
    alt: "Mano con guante negro sujetando un corte grueso de vaca con su capa de grasa",
  },
];

export async function getCortes(): Promise<Corte[]> {
  return cortes;
}

// Devuelve undefined si el slug no existe: decidir qué hacer (404) es cosa de quien llama.
export async function getCorte(slug: string): Promise<Corte | undefined> {
  return cortes.find((corte) => corte.slug === slug);
}

// Ruta de la foto en /public: el nombre del archivo es el slug
export function fotoDe(corte: Corte): string {
  return `/cortes/${corte.slug}.webp`;
}
