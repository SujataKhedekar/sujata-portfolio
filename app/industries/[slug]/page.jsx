import { notFound } from "next/navigation";
import IndustryPortfolio from "@/components/IndustryPortfolio";
import { industries } from "@/lib/data";

// Services & consulting keeps its own /services-consulting route.
const pages = industries.filter((item) => item.href.startsWith("/industries/"));

export function generateStaticParams() {
  return pages.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }) {
  const industry = pages.find((item) => item.slug === params.slug);
  if (!industry) return {};
  return {
    title: `${industry.title} Portfolio — Sujata Khedekar`,
    description: `${industry.tagline}. ${industry.title} websites designed and built by Sujata Khedekar.`,
  };
}

export default function IndustryPage({ params }) {
  if (!pages.some((item) => item.slug === params.slug)) notFound();
  return <IndustryPortfolio slug={params.slug} />;
}
