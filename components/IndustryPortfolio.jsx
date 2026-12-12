import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Shot from "@/components/Shot";
import { hostOf } from "@/lib/shot";
import { EMAIL, industries } from "@/lib/data";

/** Splits "Real estate & spaces" into a solid lead and an outlined "& spaces". */
function splitTitle(title) {
  const i = title.indexOf(" & ");
  return i === -1 ? [title, ""] : [title.slice(0, i), title.slice(i + 1)];
}

export default function IndustryPortfolio({ slug }) {
  const index = industries.findIndex((item) => item.slug === slug);
  const industry = industries[index];
  const prev = industries[(index - 1 + industries.length) % industries.length];
  const next = industries[(index + 1) % industries.length];
  const [lead, rest] = splitTitle(industry.title);
  const total = industry.sites.length + industry.more;
  const live = industry.sites.filter((s) => s.url).length;

  return (
    <main className="ind-page">
      {/* Hero */}
      <header className="ind-hero">
        <nav className="ind-topbar" aria-label="Breadcrumb">
          <a href="/" className="ind-logo">
            SK<span>✦</span>
          </a>
          <a href="/#projects" className="ind-back">
            <ArrowLeft size={16} aria-hidden="true" /> All industries
          </a>
        </nav>

        <div className="ind-hero__inner">
          <div className="ind-hero__main">
            <p className="ind-eyebrow">
              Industry {industry.num} <span>· {total} projects</span>
            </p>
            <h1 className="ind-title">
              {lead} {rest && <span className="ind-title__outline">{rest}</span>}
            </h1>
            <p className="ind-tagline">{industry.tagline}</p>
          </div>
          <div className="ind-hero__aside">
            <p className="ind-intro">{industry.intro}</p>
            <dl className="ind-stats">
              <div>
                <dt>Projects</dt>
                <dd>{total}</dd>
              </div>
              <div>
                <dt>Live sites shown</dt>
                <dd>{live}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      {/* Sites */}
      <section className="ind-work" aria-label={`${industry.title} websites`}>
        <div className="ind-grid">
          {industry.sites.map((site, i) => (
            <article key={site.name} className={`ind-card${i === 0 ? " ind-card--feature" : ""}`}>
              {site.url ? (
                <Shot as="a" className="ind-shot" site={site.url} alt={`${site.name} website`} href={site.url} target="_blank" rel="noopener">
                  <span className="ind-shot__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <em>{hostOf(site.url)}</em>
                  </span>
                </Shot>
              ) : (
                <div className="ind-shot ind-shot--private">
                  <span className="ind-shot__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <em>private project</em>
                  </span>
                  <span className="ind-shot__monogram" aria-hidden="true">
                    {site.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
              )}
              <div className="ind-card__meta">
                <span className="ind-card__num">{String(i + 1).padStart(2, "0")}</span>
                <div className="ind-card__text">
                  <h2>{site.name}</h2>
                  <p>{site.category}</p>
                </div>
                {site.url ? (
                  <a className="ind-card__visit" href={site.url} target="_blank" rel="noopener">
                    Visit <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="ind-card__tag">Case study on request</span>
                )}
              </div>
            </article>
          ))}

          {industry.more > 0 && (
            <a className="ind-more" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${industry.title} projects`)}`}>
              <span className="ind-more__count">+{industry.more}</span>
              <span className="ind-more__text">
                more {industry.title.toLowerCase()} projects
                <small>Ask me for the full list and case studies</small>
              </span>
              <ArrowUpRight className="ind-more__icon" aria-hidden="true" />
            </a>
          )}
        </div>
      </section>

      {/* Prev / next industry */}
      <nav className="ind-pager" aria-label="Other industries">
        <a href={prev.href} className="ind-pager__link">
          <span className="ind-pager__dir">
            <ArrowLeft size={16} aria-hidden="true" /> Previous
          </span>
          <span className="ind-pager__title">{prev.title}</span>
        </a>
        <a href={next.href} className="ind-pager__link ind-pager__link--next">
          <span className="ind-pager__dir">
            Next <ArrowRight size={16} aria-hidden="true" />
          </span>
          <span className="ind-pager__title">{next.title}</span>
        </a>
      </nav>

      {/* Contact */}
      <section className="ind-cta">
        <h2>
          Need a site like these? <span>Let&apos;s talk.</span>
        </h2>
        <a className="ind-cta__btn" href={`mailto:${EMAIL}`}>
          <Mail size={18} aria-hidden="true" /> {EMAIL}
        </a>
      </section>
    </main>
  );
}
