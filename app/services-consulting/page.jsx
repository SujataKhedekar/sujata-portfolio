import ServicesExperience from "@/components/ServicesExperience";
import { EMAIL, industries } from "@/lib/data";
import "./services.css";

export const metadata = {
  title: "Services & Consulting Portfolio — Sujata Khedekar",
  description: "A selection of service and consulting websites by Sujata Khedekar.",
};

export default function ServicesConsultingPage() {
  const index = industries.findIndex((item) => item.slug === "services-consulting");
  const industry = industries[index];
  const prev = industries[(index - 1 + industries.length) % industries.length];
  const next = industries[(index + 1) % industries.length];

  // Structured data: the portfolio as an ordered list of the live sites.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: metadata.title,
    description: metadata.description,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: industry.sites.length,
      itemListElement: industry.sites.map((site, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: site.name,
        ...(site.url ? { url: site.url } : {}),
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicesExperience
        industry={industry}
        prev={{ href: prev.href, num: prev.num, title: prev.title }}
        next={{ href: next.href, num: next.num, title: next.title }}
        email={EMAIL}
      />
    </>
  );
}
