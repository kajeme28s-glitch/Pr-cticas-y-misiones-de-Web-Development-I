import { cn } from "../lib/cn.js";

const base =
  "inline-flex items-center justify-center border-3 border-tinta font-bold shadow-dura-m transition duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-dura-l active:translate-x-1 active:translate-y-1 active:shadow-none dark:border-humo dark:shadow-ascua";

const variantes = {
  primario: "bg-sangre-700 text-hueso dark:bg-sangre-400 dark:text-carbon",
  secundario: "bg-hueso text-tinta dark:bg-ceniza dark:text-humo",
  mostaza: "bg-mostaza-400 text-tinta",
};

const tamanos = {
  normal: "min-h-12 px-5",
  grande: "min-h-14 px-7 text-lg",
};

// Es un enlace con aspecto de botón: todos los CTA de la landing llevan a una sección.
function Boton({
  href,
  variante = "primario",
  tamano = "normal",
  className,
  children,
}) {
  return (
    <a
      href={href}
      className={cn(base, variantes[variante], tamanos[tamano], className)}
    >
      {children}
    </a>
  );
}

export default Boton;
