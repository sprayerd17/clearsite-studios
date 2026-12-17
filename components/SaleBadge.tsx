import Link from "next/link";
import { ArrowRight } from "./icons";
import { SALE, SALE_ENDS } from "@/lib/sale";

/** "50% off · New-year sale until 31 January" pill for dark heroes. Render only while the sale is on. */
export default function SaleBadge({
  href,
  text = `${SALE.name} · until ${SALE_ENDS}`,
  className = "",
}: {
  href?: string;
  text?: string;
  className?: string;
}) {
  const inner = (
    <>
      <span className="shrink-0 whitespace-nowrap rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">
        {SALE.percent}% off
      </span>
      <span className="text-left">{text}</span>
      {href && (
        <ArrowRight size={14} className="shrink-0 text-lime/70 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );
  const cls = `group inline-flex items-center gap-2.5 rounded-full border border-lime/25 bg-lime/[0.07] py-1 pl-1 pr-3.5 leading-snug text-[13px] text-white/80 backdrop-blur ${className}`;
  return href ? (
    <Link href={href} className={`${cls} transition-colors hover:border-lime/45 hover:text-white`}>
      {inner}
    </Link>
  ) : (
    <p className={cls}>{inner}</p>
  );
}
