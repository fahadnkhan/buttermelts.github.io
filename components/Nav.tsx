"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/story", label: "Story" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <p className="bg-butter px-5 py-2 text-center text-sm font-semibold">
      Baked to order in small batches. Orders close {site.leadDays} days before your date.
    </p>
    <header className="sticky top-0 z-40 border-b border-line before:absolute before:inset-0 before:-z-10 before:bg-paper/90 before:backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link
          href="/"
          className="shrink-0"
          aria-label="Buttermelts, home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={64}
            height={64}
            priority
            className="size-14 md:size-16"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className="text-[0.95rem] font-medium underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/order" className="btn btn-primary !py-3">
            Order
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-[0.95rem] font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full flex h-dvh flex-col bg-paper px-5 pt-10 md:hidden"
        >
          {[...links, { href: "/order", label: "Order" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display border-b border-line py-5 text-5xl"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
    </>
  );
}
