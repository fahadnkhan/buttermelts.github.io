/** Flat cookie illustrations used on the home page. */
export type CookieKind = "classic" | "chip" | "dipped";

const dough = "#edbb6c";
const edge = "#d99b4e";
const choc = "#4a2a1d";

const shine = (
  <path d="M45 62c8-14 20-23 35-27" fill="none" stroke="#fbe3ac" strokeWidth="7" strokeLinecap="round" />
);

export function Cookie({ kind, className }: { kind: CookieKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="104" r="80" fill={edge} />
      <circle cx="100" cy="97" r="78" fill={dough} />
      {kind === "classic" && (
        <>
          <g fill="none" stroke="#c4843c" strokeWidth="4" strokeLinecap="round">
            <path d="M72 82l14 7 9-8M112 66l11 13 15-3M66 128l13-4M108 120l3 17 12-6" />
          </g>
          <g fill="#fff">
            <path d="M62 106l8-4 4 8-8 4zM97 110l9-3 3 9-9 3zM130 96l9 2-2 9-9-2z" />
          </g>
        </>
      )}
      {kind === "chip" && (
        <g fill={choc}>
          <ellipse cx="76" cy="76" rx="12" ry="10" />
          <ellipse cx="120" cy="58" rx="10" ry="9" />
          <ellipse cx="103" cy="101" rx="13" ry="10" />
          <ellipse cx="142" cy="94" rx="11" ry="10" />
          <ellipse cx="59" cy="113" rx="9" ry="8" />
          <ellipse cx="84" cy="142" rx="12" ry="9" />
          <ellipse cx="128" cy="133" rx="11" ry="10" />
        </g>
      )}
      {kind === "dipped" && (
        <>
          <path d="M21 101c14-9 28-4 42-1 18 4 28-7 48-6 19 1 28 10 45 5 10-3 16-6 23-1-2 48-37 86-79 86s-78-35-79-83z" fill={choc} />
          <path d="M37 123c5 13 14 23 26 31" fill="none" stroke="#8a5a43" strokeWidth="7" strokeLinecap="round" />
          <path d="M97 128l9-5 5 9-9 5zM131 137l9 2-2 9-9-2zM111 160l9-4 4 8-9 4z" fill="#fff" />
        </>
      )}
      {shine}
    </svg>
  );
}

export function HeroCookie({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 420" className={className} aria-hidden="true">
      <circle cx="200" cy="200" r="200" fill="#f7de8e" />
      <circle cx="200" cy="181" r="130" fill={edge} />
      <circle cx="200" cy="176" r="127" fill={dough} />
      <path d="M120 120c12-18 32-33 58-40" fill="none" stroke="#fbe3ac" strokeWidth="11" strokeLinecap="round" />
      <g fill="none" stroke="#c4843c" strokeWidth="5" strokeLinecap="round">
        <path d="M165 120l20 10 12-12M240 92l14 18 20-3M127 148l14-6M240 150l16-7" />
      </g>
      <path d="M203 106l10-5 5 10-10 5z" fill="#fff" />
      <g fill={choc}>
        <path d="M70 181c30-20 55 8 100-2 25-6 45-18 75 2 25 16 50-22 85-2 2 78-55 128-130 128S72 258 70 181z" />
        <rect x="129" y="250" width="25" height="90" rx="12" />
        <rect x="201" y="280" width="31" height="115" rx="8" />
        <rect x="265" y="250" width="27" height="88" rx="13" />
        <ellipse cx="210" cy="386" rx="92" ry="16" />
      </g>
      <path d="M95 220c7 22 20 38 40 52M219 325v30" fill="none" stroke="#8a5a43" strokeWidth="9" strokeLinecap="round" />
      <g fill="#fff">
        <path d="M163 219l11-6 6 11-11 6zM215 241l12 3-3 12-12-3zM269 220l10-9 9 10-10 9zM188 264l11-3 3 11-11 3zM247 271l10 4-4 10-10-4z" />
      </g>
      <g fill="#d99b4e">
        <circle cx="65" cy="294" r="6" />
        <circle cx="343" cy="285" r="8" />
        <circle cx="326" cy="310" r="4" />
      </g>
    </svg>
  );
}
