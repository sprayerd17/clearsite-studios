import Image from "next/image";
import { PhoneFrame } from "./Frames";
import { ArrowUpRight, Check } from "./icons";
import { READYYET_FROM, readyYetLink } from "@/lib/site";

const points = [
  "Quotes from your own price list",
  "An accepted quote becomes the invoice",
  "Customers emailed as the job moves",
  "Every job assigned, with a due date",
];

/**
 * The off-the-shelf alternative to a custom workflow, shown on dark sections.
 * ReadyYet is Divan's own subscription product, so the copy keeps it clearly
 * separate from ClearSite builds (which the client owns outright).
 */
export default function ReadyYetCallout() {
  return (
    <div className="anim-fade-up relative mt-20 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative z-10 p-7 sm:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">Don&apos;t need a custom build?</p>
        <div className="mt-6 flex items-center gap-3.5">
          <Image
            src="/work/readyyet-logo.webp"
            alt="ReadyYet logo"
            width={48}
            height={48}
            className="rounded-xl ring-1 ring-white/10"
          />
          <div>
            <h3 className="text-2xl tracking-tight text-white sm:text-3xl">ReadyYet</h3>
            <p className="text-sm text-white/45">My own product · from {READYYET_FROM}/month</p>
          </div>
        </div>
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/55">
          I turned the RAD Cricket system into a ready-made app for South African trades — plumbers,
          electricians, mechanics and repairers. It&apos;s a monthly subscription rather than a build
          you own, so there&apos;s nothing to wait for: sign up and send your first quote today.
        </p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-white/80">
              <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-lime" />
              {p}
            </li>
          ))}
        </ul>
        <a
          href={readyYetLink("workflows")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-dark mt-8"
        >
          See ReadyYet
          <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="relative h-[330px] overflow-hidden sm:h-[400px] lg:h-auto">
        <div
          aria-hidden="true"
          className="absolute inset-0 blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(198,242,78,0.14), transparent)" }}
        />
        <div className="absolute inset-x-0 top-8 flex justify-center gap-4 px-6 sm:gap-5 lg:top-12">
          <PhoneFrame
            src="/work/readyyet-dashboard.webp"
            alt="ReadyYet dashboard showing open, due and overdue jobs"
            sizes="210px"
            className="w-[46%] max-w-[210px]"
          />
          <PhoneFrame
            src="/work/readyyet-invoice.webp"
            alt="ReadyYet invoice made from an accepted quote"
            sizes="210px"
            className="w-[46%] max-w-[210px] translate-y-10"
          />
        </div>
      </div>
    </div>
  );
}
