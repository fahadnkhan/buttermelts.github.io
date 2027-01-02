"use client";

import { useEffect, useRef } from "react";

type MountFn = (el: HTMLElement) => () => void;
type CookieWindow = Window & { mountButtermeltsCookie?: MountFn };

const SCRIPT_SRC = "/cookie3d.js";

/**
 * A 3D Buttermelts cookie, dusted in powdered sugar. Visitors can drag it
 * around the yellow circle and spin it. The 3D code lives in public/cookie3d.js
 * and loads
 * three.js from a CDN, so it adds nothing to the site's own bundle.
 */
export function Cookie3D({ className }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const w = window as CookieWindow;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const start = () => {
      if (!cancelled && w.mountButtermeltsCookie) stop = w.mountButtermeltsCookie(el);
    };

    if (w.mountButtermeltsCookie) {
      start();
    } else {
      window.addEventListener("buttermelts-cookie-ready", start, { once: true });
      if (!document.querySelector("script[data-bm-cookie]")) {
        const s = document.createElement("script");
        s.type = "module";
        s.src = SCRIPT_SRC;
        s.dataset.bmCookie = "1";
        document.head.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
      window.removeEventListener("buttermelts-cookie-ready", start);
      stop?.();
    };
  }, []);

  return (
    <div className={`relative aspect-square ${className ?? ""}`}>
      <div className="absolute inset-[6%] rounded-full bg-butter" aria-hidden="true" />
      <div
        ref={stage}
        className="absolute inset-0"
        role="img"
        aria-label="A Buttermelts cookie dusted in powdered sugar. Drag it to move and spin it."
      />
    </div>
  );
}
