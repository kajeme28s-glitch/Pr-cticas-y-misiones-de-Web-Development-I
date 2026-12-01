import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge conoce las escalas de Tailwind, no nuestros tokens de @theme.
// Sin registrarlos, cn("shadow-dura-m", "shadow-none") dejaría las dos clases.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: ["dura-s", "dura-m", "dura-l"],
      spacing: ["gutter", "seccion"],
    },
  },
});

// clsx monta las clases condicionales y twMerge resuelve los conflictos (gana la última)
export const cn = (...clases) => twMerge(clsx(clases));
