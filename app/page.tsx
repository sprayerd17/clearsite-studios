import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import Services from "@/components/Services";
import WorkflowShowcase from "@/components/WorkflowShowcase";
import PortfolioPreview from "@/components/PortfolioPreview";
import Process from "@/components/Process";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SALE, SALE_ENDS, saleIsOn } from "@/lib/sale";

// Re-rendered hourly so the sale hero and link previews switch off by themselves when it ends.
export const revalidate = 3600;

const title = "ClearSite Studios — Websites & Business Workflows | South Africa";
const description =
  "Fast, modern websites and custom business workflows — quotes, approvals, invoices and payments in one place. Built by one person, handed over in full, yours outright.";
const ogTitle = "Websites that win customers. Workflows that run the rest.";
const ogDescription =
  "Websites and custom business workflows for South African businesses. Yours outright, no lock-in.";

export function generateMetadata(): Metadata {
  const sale = saleIsOn();
  const shareTitle = sale ? `${SALE.name}: ${SALE.percent}% off websites & business systems` : ogTitle;
  const shareDescription = sale
    ? `Be ready for 2027 at half price — websites, online stores, quotes & invoices, bookings and loyalty rewards for South African businesses. Book by ${SALE_ENDS}.`
    : ogDescription;
  return {
    title,
    description: sale ? shareDescription : description,
    alternates: {
      canonical: "https://www.clearsitestudios.co.za/",
    },
    openGraph: {
      type: "website",
      url: "https://www.clearsitestudios.co.za/",
      siteName: "ClearSite Studios",
      title: shareTitle,
      description: shareDescription,
      // og:image comes from app/opengraph-image.tsx by file convention.
      locale: "en_ZA",
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
    },
  };
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClientStrip />
        <Services />
        <WorkflowShowcase />
        <PortfolioPreview />
        <Process />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
