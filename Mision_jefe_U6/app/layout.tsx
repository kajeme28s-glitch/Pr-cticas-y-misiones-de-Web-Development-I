import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import Cabecera from "@/components/Cabecera";

export const metadata: Metadata = {
  title: { default: "Trick or Meat", template: "%s · Trick or Meat" },
  description: "Chuletones madurados que llegan a tu casa. Boss Final de Next.js.",
};

// Layout raíz: envuelve TODAS las páginas (cabecera y pie se pintan una vez y no se
// vuelven a montar al navegar). Es un Server Component.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Cabecera />
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t-2 border-tinta bg-hueso px-5 py-6 text-center text-sm text-tinta-suave">
          Trick or Meat es una tienda inventada · M6 Boss Final · Fotos de Pexels y Unsplash
        </footer>
      </body>
    </html>
  );
}
