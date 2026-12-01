// Logo: un hueso dibujado con 4 círculos y un rectángulo, y el nombre en la fuente display
function Logo() {
  return (
    <a
      href="#inicio"
      className="flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight"
    >
      <svg
        width="40"
        height="24"
        viewBox="0 0 40 24"
        aria-hidden="true"
        className="fill-hueso stroke-tinta dark:fill-ceniza dark:stroke-humo"
      >
        <g strokeWidth="3">
          <circle cx="7" cy="7" r="5" />
          <circle cx="7" cy="17" r="5" />
          <circle cx="33" cy="7" r="5" />
          <circle cx="33" cy="17" r="5" />
          <rect x="7" y="8" width="26" height="8" />
        </g>
      </svg>
      Trick or Meat
    </a>
  );
}

export default Logo;
