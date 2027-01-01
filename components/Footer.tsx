import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:justify-between md:px-10">
        <div>
          <Link href="/" className="font-display text-2xl font-semibold italic">
            {site.name}
          </Link>
          <p className="mt-3">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              {site.instagram.handle}
            </a>
          </p>
        </div>
        <p className="max-w-sm text-[0.95rem] text-muted">
          <strong className="text-ink">Allergens:</strong> Made in a home kitchen
          that handles wheat, dairy, eggs, tree nuts and peanuts.
        </p>
      </div>
    </footer>
  );
}
