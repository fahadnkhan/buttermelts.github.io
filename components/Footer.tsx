import Link from "next/link";
import { site } from "@/lib/site";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-32 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <Image
              src="/images/logo.png"
              alt="Buttermelts: made to melt your heart"
              width={200}
              height={200}
              className="size-40 md:size-48"
            />
            <p className="mt-6 max-w-sm text-paper/70">{site.tagline}.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-5">
            <div>
              <p className="label text-paper/50">Explore</p>
              <ul className="mt-4 space-y-2">
                <li><Link href="/menu" className="hover:underline">Menu</Link></li>
                <li><Link href="/story" className="hover:underline">Story</Link></li>
                <li><Link href="/order" className="hover:underline">Order</Link></li>
              </ul>
            </div>
            <div>
              <p className="label text-paper/50">Say hello</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href={`mailto:${site.email}`} className="hover:underline">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagram.url}
                    className="hover:underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {site.instagram.handle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-paper/15 pt-6 text-sm text-paper/55 md:flex-row md:justify-between">
          <p>&copy; {site.year} Buttermelts. Baked at home.</p>
          <p>Made in a home kitchen that handles wheat, dairy, eggs, tree nuts and peanuts.</p>
        </div>
      </div>
    </footer>
  );
}
