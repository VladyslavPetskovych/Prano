// Новорічний декор шапки. Після свят достатньо прибрати <HeaderSnow /> та <SantaHat /> з header.jsx.

const FLAKE_COUNT = 32;

// Псевдовипадкове, але стабільне значення 0..1, щоб сніжинки не стрибали при ререндері
const noise = (index, salt) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  const size = 2 + noise(i, 1) * 3;
  const duration = 5 + noise(i, 2) * 6;
  return {
    left: `${((i + noise(i, 3)) / FLAKE_COUNT) * 100}%`,
    width: `${size.toFixed(1)}px`,
    height: `${size.toFixed(1)}px`,
    opacity: (0.35 + noise(i, 4) * 0.5).toFixed(2),
    animationDuration: `${duration.toFixed(1)}s`,
    // Від'ємна затримка: сніг уже падає в момент завантаження сторінки
    animationDelay: `-${(noise(i, 5) * duration).toFixed(1)}s`,
    "--snow-drift": `${(noise(i, 6) * 40 - 20).toFixed(0)}px`,
  };
});

// -z-10 тримає сніг над фоном шапки, але під логотипом, текстом і меню
export function HeaderSnow() {
  return (
    <div
      aria-hidden="true"
      className="header-snow absolute inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      {flakes.map((style, i) => (
        <span
          key={i}
          style={style}
          className={`snowflake ${i % 2 ? "hidden md:block" : ""}`}
        />
      ))}
    </div>
  );
}

// viewBox збігається з розміром prano_logo_no_bg.png (2047×461),
// тому шапка лишається на голові за будь-якого розміру логотипа
export function SantaHat() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 2047 461"
      className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
    >
      <path
        d="M1412 8 C1416 -36 1410 -58 1380 -62 C1404 -128 1502 -122 1520 8 Z"
        fill="#D62839"
      />
      <rect x="1398" y="-6" width="136" height="36" rx="18" fill="#FFFFFF" />
      <circle cx="1378" cy="-54" r="23" fill="#FFFFFF" />
    </svg>
  );
}
