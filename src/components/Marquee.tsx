const items = [
  "Basmati rice",
  "Red lentils",
  "Jute bags",
  "Turmeric powder",
  "Milling wheat",
  "Chickpeas",
  "Sugar",
  "Grains",
  "Cashew",
  "Hessian cloth",
  "Coriander powder",
  "Jute rope",
  "Chilli powder",
  "Aromatic rice",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-[clamp(2rem,1.4rem+2.6vw,4rem)] leading-none tracking-[-0.02em] md:px-10">{item}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 text-[#a9c25e] md:h-5 md:w-5" fill="currentColor">
            <path d="M8 0c.6 4.3 3.7 7.4 8 8-4.3.6-7.4 3.7-8 8-.6-4.3-3.7-7.4-8-8 4.3-.6 7.4-3.7 8-8Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/** Endless band of product names. Pauses on hover; static with reduced motion. */
export function Marquee({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Products we trade" className={`marquee overflow-hidden border-y border-line py-7 md:py-9 ${className}`} data-no-animate>
      <div className="marquee-track flex w-max" style={{ ["--marquee-duration" as string]: "70s" }}>
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
