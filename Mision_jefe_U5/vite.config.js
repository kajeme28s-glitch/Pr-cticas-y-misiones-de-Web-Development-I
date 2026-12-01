import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// react(): Vite entiende JSX · tailwindcss(): Tailwind v4 genera el CSS a partir de src/index.css
// No hay tailwind.config.js: en la v4 la configuración vive en el CSS (@theme)
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
