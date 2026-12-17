import Link from "next/link";
import type { ReactNode } from "react";
import { BrowserFrame, PhoneFrame } from "./Frames";
import SaleBadge from "./SaleBadge";
import {
  ArrowRight,
  Bag,
  Calendar,
  Check,
  ClipboardCheck,
  FileText,
  Gift,
  Globe,
  MapPin,
  Smartphone,
  WhatsApp,
} from "./icons";
import { FROM_PRICE, quoteHref } from "@/lib/site";
import { SALE, SALE_ENDS, SALE_ENDS_LONG, saleIsOn } from "@/lib/sale";

function Toast({
  icon,
  iconClass,
  title,
  meta,
  className,
  floatClass,
  delay,
}: {
  icon: ReactNode;
  iconClass: string;
  title: string;
  meta: string;
  className: string;
  floatClass: string;
  delay: string;
}) {
  return (
    <div className={`absolute z-20 rise ${className}`} style={{ animationDelay: delay }}>
      <div
        className={`flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl ${floatClass}`}
      >
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconClass}`}>{icon}</span>
        <span className="text-left">
          <span className="block text-[13px] font-semibold leading-tight tracking-tight text-ink">{title}</span>
          <span className="block text-[11.5px] leading-tight text-muted">{meta}</span>
        </span>
      </div>
    </div>
  );
}

/** The everyday hero copy, shown whenever no sale is running. */
function DefaultIntro() {
  return (
    <>
      <Link
        href="/#workflows"
        className="rise group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3.5 text-[13px] text-white/70 backdrop-blur transition-colors hover:border-white/20 hover:text-white"
      >
        <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">New</span>
        Custom business workflows
        <ArrowRight size={14} className="text-white/40 transition-transform group-hover:translate-x-0.5" />
      </Link>

      <h1
        className="rise mx-auto mt-7 max-w-[15ch] text-[42px] font-semibold leading-[1.02] tracking-tightest text-white sm:max-w-none sm:text-6xl lg:text-[82px]"
        style={{ animationDelay: "80ms" }}
      >
        Websites that win customers.
        <br className="hidden sm:block" />{" "}
        <span className="serif-accent pr-1 text-lime">Workflows</span>{" "}
        <span className="text-white/90">that run the rest.</span>
      </h1>

      <p
        className="rise mx-auto mt-7 max-w-[620px] text-base leading-relaxed text-white/60 sm:text-lg"
        style={{ animationDelay: "160ms" }}
      >
        ClearSite Studios designs fast, modern websites for South African businesses — and builds
        the custom tools behind them, so quotes, approvals, invoices and payments stop living in
        spreadsheets and WhatsApp threads.
      </p>

      <div
        className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        style={{ animationDelay: "240ms" }}
      >
        <Link href="/quote" className="btn-lime btn-lg w-full sm:w-auto">
          Get a quote
          <ArrowRight size={17} className="btn-arrow" />
        </Link>
        <Link href="/portfolio" className="btn-ghost-dark btn-lg w-full sm:w-auto">
          See the work
        </Link>
      </div>

      <ul
        className="rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-white/45"
        style={{ animationDelay: "320ms" }}
      >
        {[`One-page sites from ${FROM_PRICE}`, "Yours outright", "No lock-in"].map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <Check size={14} strokeWidth={2.25} className="text-lime" />
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Things a business could get done before the new year — each opens the quote form ready to go. */
const ideas = [
  { icon: Globe, title: "A website that wins customers", body: "Get found on Google and turn visits into enquiries.", href: quoteHref("website") },
  { icon: Bag, title: "An online store", body: "Sell around the clock, with EFT and card payments.", href: quoteHref("store") },
  { icon: FileText, title: "Quotes & invoices", body: "Send a proper quote from your phone in minutes.", href: quoteHref("workflow", "quotes") },
  { icon: Gift, title: "Loyalty rewards", body: "Points and rewards that keep regulars coming back.", href: quoteHref("workflow", "loyalty") },
  { icon: Calendar, title: "Online bookings", body: "Customers book themselves, and get reminders.", href: quoteHref("workflow", "bookings") },
  { icon: ClipboardCheck, title: "Job tracking", body: "Every job from first enquiry to paid, in one place.", href: quoteHref("workflow", "jobs") },
];

/** Hero copy while the new-year sale runs (see lib/sale.ts). */
function SaleIntro() {
  return (
    <>
      <SaleBadge href={quoteHref()} className="rise" />

      <h1
        className="rise mx-auto mt-7 max-w-[13ch] text-[42px] font-semibold leading-[1.02] tracking-tightest text-white sm:max-w-none sm:text-6xl lg:text-[82px]"
        style={{ animationDelay: "80ms" }}
      >
        Be ready for 2027
        <br className="hidden sm:block" />{" "}
        <span className="serif-accent pr-1 text-lime">at half price.</span>
      </h1>

      <p
        className="rise mx-auto mt-7 max-w-[640px] text-base leading-relaxed text-white/60 sm:text-lg"
        style={{ animationDelay: "160ms" }}
      >
        My new-year sale takes {SALE.percent}% off every website, online store and business system booked by{" "}
        {SALE_ENDS}. Pick what would make next year easier — I&apos;ll quote it, build it and hand it over,
        yours outright.
      </p>

      <div
        className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        style={{ animationDelay: "240ms" }}
      >
        <Link href={quoteHref()} className="btn-lime btn-lg w-full sm:w-auto">
          Claim {SALE.percent}% off
          <ArrowRight size={17} className="btn-arrow" />
        </Link>
        <Link href="/portfolio" className="btn-ghost-dark btn-lg w-full sm:w-auto">
          See the work
        </Link>
      </div>

      <div className="rise mx-auto mt-12 max-w-[920px]" style={{ animationDelay: "320ms" }}>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
          What could help your business in 2027?
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 text-left sm:grid-cols-3 sm:gap-3">
          {ideas.map((idea) => (
            <li key={idea.title}>
              <Link
                href={idea.href}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur transition-colors hover:border-lime/40 hover:bg-white/[0.07] sm:p-4"
              >
                <span className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime/10 text-lime">
                    <idea.icon size={18} />
                  </span>
                  <ArrowRight
                    size={15}
                    className="text-white/25 transition-all group-hover:translate-x-0.5 group-hover:text-lime"
                  />
                </span>
                <span className="mt-3 block text-[14.5px] font-semibold leading-snug tracking-tight text-white">
                  {idea.title}
                </span>
                <span className="mt-1 block text-[12.5px] leading-snug text-white/50 sm:text-[13px]">{idea.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <ul
        className="rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-white/45"
        style={{ animationDelay: "380ms" }}
      >
        {[`One-page sites from ${FROM_PRICE}`, "Yours outright", "No lock-in"].map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <Check size={14} strokeWidth={2.25} className="text-lime" />
            {t}
          </li>
        ))}
      </ul>
      <p className="rise mx-auto mt-3 max-w-xl text-[12px] leading-relaxed text-white/35" style={{ animationDelay: "380ms" }}>
        {SALE.percent}% off the once-off build price on quotes accepted by {SALE_ENDS_LONG}. Optional monthly hosting
        &amp; support plans aren&apos;t discounted.
      </p>
    </>
  );
}

export default function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-white">
      {/* Background: grid + light */}
      <div aria-hidden="true" className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-280px] h-[720px] w-[1200px] -translate-x-1/2 rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(closest-side, rgba(198,242,78,0.16), rgba(198,242,78,0.05) 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 155deg, rgba(255,255,255,0.07) 180deg, transparent 205deg)",
        }}
      />

      <div className="container-site relative z-10 pt-32 text-center sm:pt-40 lg:pt-44">
        {saleIsOn() ? <SaleIntro /> : <DefaultIntro />}
      </div>

      {/* Product composition — half on ink, half on paper */}
      <div className="relative z-10 mt-16 sm:mt-20">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[34%] bg-paper" />
        <div aria-hidden="true" className="hairline absolute inset-x-0 bottom-[34%]" />

        <div className="relative mx-auto max-w-[1120px] px-5 pb-10 sm:px-8 sm:pb-16">
          <div className="rise relative" style={{ animationDelay: "380ms" }}>
            <div
              aria-hidden="true"
              className="absolute -inset-x-16 -top-10 bottom-1/3 rounded-full opacity-70 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgba(198,242,78,0.18), transparent)" }}
            />
            {/* No `priority` on these two: the headline is the largest paint, and a <head>
                preload of the images slows the CSS on phones, where they sit below the fold. */}
            <div className="relative mr-[16%] sm:mr-[20%]">
              <BrowserFrame
                src="/work/beaver.webp"
                alt="Beaver Tree Felling & Gardening Services website, built by ClearSite Studios"
                domain="beavertreefellinggardeningservices.co.za"
                sizes="(max-width: 768px) 85vw, 880px"
              />
            </div>

            <div className="absolute -bottom-[6%] right-0 w-[36%] max-w-[290px] sm:w-[27%]">
              <PhoneFrame
                src="/work/beaver-mobile.webp"
                alt="Beaver Tree Felling & Gardening Services website on a phone, built by ClearSite Studios"
                sizes="(max-width: 768px) 36vw, 290px"
              />
            </div>
          </div>

          <Toast
            className="left-1 top-[22%] hidden sm:block lg:-left-6"
            floatClass="float-a"
            delay="900ms"
            iconClass="bg-[#25d366] text-white"
            icon={<WhatsApp size={18} />}
            title="WhatsApp contact button"
            meta="Customers message in one tap"
          />
          <Toast
            className="-top-[5%] right-[22%] sm:-top-[4%] sm:right-[25%]"
            floatClass="float-b"
            delay="1150ms"
            iconClass="bg-lime text-ink"
            icon={<Smartphone size={18} />}
            title="Mobile-first layout"
            meta="Designed for phones first"
          />
          <Toast
            className="bottom-[11%] right-[30%] hidden md:block"
            floatClass="float-c"
            delay="1400ms"
            iconClass="bg-ink text-lime"
            icon={<MapPin size={18} />}
            title="Live client site"
            meta="Beaver Tree Felling · Cape Town"
          />
        </div>
      </div>
    </section>
  );
}
