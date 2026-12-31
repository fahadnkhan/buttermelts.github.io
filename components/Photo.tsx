import Image from "next/image";
import type { Tone } from "@/data/flavours";

const tones: Record<Tone, { bg: string; fg: string }> = {
  butter: {
    bg: "radial-gradient(120% 90% at 18% 8%, #f7dd8a 0%, #eebf45 55%, #e0a92a 100%)",
    fg: "#15365f",
  },
  caramel: {
    bg: "radial-gradient(120% 90% at 18% 8%, #d79a5c 0%, #b8722f 55%, #935522 100%)",
    fg: "#fdf0c3",
  },
  navy: {
    bg: "radial-gradient(120% 90% at 18% 8%, #2f5c98 0%, #15365f 55%, #0e2646 100%)",
    fg: "#fdf0c3",
  },
  cream: {
    bg: "radial-gradient(120% 90% at 18% 8%, #fff7d9 0%, #fdf0c3 55%, #f0dca0 100%)",
    fg: "#15365f",
  },
};

type Props = {
  alt: string;
  /** Path under /public. When omitted, a tonal placeholder is shown. */
  src?: string;
  tone?: Tone;
  /** Short caption shown on the placeholder only. */
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Photo slot. Drop a file in /public/images and pass its path as `src`;
 * until then it renders a quiet tonal block so layouts stay honest.
 */
export function Photo({
  alt,
  src,
  tone = "cream",
  label,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-crumb ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  const { bg, fg } = tones[tone];
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
      style={{ background: bg, color: fg }}
    >
      {label ? (
        <span className="label absolute bottom-4 left-4 opacity-70">
          Photo: {label}
        </span>
      ) : null}
    </div>
  );
}
