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
