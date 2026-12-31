import Image from "next/image";
import type { Tone } from "@/data/flavours";

const tones: Record<Tone, { bg: string; fg: string }> = {
  butter: {
    bg: "radial-gradient(120% 90% at 18% 8%, #f7dd8a 0%, #eebf45 55%, #e0a92a 100%)",
    fg: "#2a1810",
  },
  caramel: {
    bg: "radial-gradient(120% 90% at 18% 8%, #d79a5c 0%, #b8722f 55%, #935522 100%)",
    fg: "#fbf3e4",
  },
  cocoa: {
    bg: "radial-gradient(120% 90% at 18% 8%, #6b4634 0%, #45291b 55%, #2a1810 100%)",
    fg: "#f4e9d6",
  },
  cream: {
    bg: "radial-gradient(120% 90% at 18% 8%, #f6edd9 0%, #e6d8bd 55%, #d6c4a2 100%)",
    fg: "#2a1810",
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
