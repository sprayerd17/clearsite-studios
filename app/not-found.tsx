import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "@/components/icons";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found | ClearSite Studios",
};

const links = [
  { href: "/portfolio", label: "See the work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

/** Shown for any address that doesn't exist — e.g. a mistyped or half-copied link. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 flex-col bg-ink">
        <PageHero
          eyebrow="404"
          title={
            <>
              This page <span className="serif-accent text-lime">doesn&apos;t exist.</span>
            </>
          }
          intro="The link may be mistyped or out of date. Here's where you can go instead."
        >
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link href="/" className="btn-ghost-dark btn-lg">
              Go to the homepage
            </Link>
            <Link href={quoteHref()} className="btn-lime btn-lg">
              Get a quote
              <ArrowRight size={17} className="btn-arrow" />
            </Link>
          </div>
          <nav aria-label="Popular pages" className="mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/55">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </PageHero>
      </main>

      <Footer />
    </div>
  );
}
