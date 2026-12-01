import { cn } from "../lib/cn.js";

// Sello circular con el texto siguiendo un círculo (textPath).
// Informa de algo (es un chiste, pero es contenido), así que lleva role="img" y aria-label.
function Sello({ className }) {
  return (
    <svg
      viewBox="0 0 132 132"
      role="img"
      aria-label="Sello: certificado por el carnicero, está buenísimo"
      className={cn(
        "size-28 -rotate-12 fill-sangre-700 font-display font-extrabold motion-safe:animate-sellar sm:size-32 dark:fill-sangre-400",
        className,
      )}
    >
      <defs>
        <path
          id="circulo-sello"
          d="M66 66m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"
        />
      </defs>
      <circle
        cx="66"
        cy="66"
        r="62"
        className="fill-hueso stroke-sangre-700 dark:fill-ceniza dark:stroke-sangre-400"
        strokeWidth="4"
      />
      <circle
        cx="66"
        cy="66"
        r="34"
        fill="none"
        className="stroke-sangre-700 dark:stroke-sangre-400"
        strokeWidth="2"
      />
      <text fontSize="12.5">
        <textPath href="#circulo-sello" textLength="280" lengthAdjust="spacing">
          Certificado por el carnicero ·
        </textPath>
      </text>
      <text x="66" y="62" textAnchor="middle" fontSize="14">
        Está
      </text>
      <text x="66" y="80" textAnchor="middle" fontSize="11">
        buenísimo
      </text>
    </svg>
  );
}

export default Sello;
