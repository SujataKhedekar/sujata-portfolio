import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Shot from "@/components/Shot";
import IndustryWork from "@/components/IndustryWork";
import { hostOf } from "@/lib/shot";
import { EMAIL, industries } from "@/lib/data";

/** Splits "Real estate & spaces" into a solid lead and an outlined "& spaces". */
function splitTitle(title) {
  const i = title.indexOf(" & ");
  return i === -1 ? [title, ""] : [title.slice(0, i), title.slice(i + 1)];
}

const BADGE_TEXT = "Let's build yours ✦ Let's build yours ✦ ";

export default function IndustryPortfolio({ slug }) {
  const index = industries.findIndex((item) => item.slug === slug);
  const industry = industries[index];
  const prev = industries[(index - 1 + industries.length) % industries.length];
  const next = industries[(index + 1) % industries.length];
  const [lead, rest] = splitTitle(industry.title);
  const total = industry.sites.length + industry.more;
  const liveSites = industry.sites.filter((s) => s.url);
  const fan = liveSites.slice(0, 3);
  const categories = [...new Set(industry.sites.map((s) => s.category))];
  const ticker = [...categories, ...categories];
  const moreHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`${industry.title} projects`)}`;

  return (
    <main className="ind-page">
      {/* Hero */}
      <header className="ind-hero">
        <span className="ind-hero__bignum" aria-hidden="true">
          {industry.num}
        </span>
        <span className="ind-hero__orb" aria-hidden="true" />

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
            <p className="ind-eyebrow ind-rise" style={{ "--d": "0ms" }}>
              <span className="ind-eyebrow__dot" aria-hidden="true" />
              Industry {industry.num} <span>· {total} projects</span>
            </p>
            <h1 className="ind-title">
              <span className="ind-title__line ind-rise" style={{ "--d": "80ms" }}>
                {lead}
              </span>
              {rest && (
                <span className="ind-title__line ind-title__outline ind-rise" style={{ "--d": "160ms" }}>
                  {rest}
                </span>
              )}
            </h1>
            <p className="ind-tagline ind-rise" style={{ "--d": "240ms" }}>
              {industry.tagline}
            </p>
            <p className="ind-intro ind-rise" style={{ "--d": "320ms" }}>
              {industry.intro}
            </p>
            <dl className="ind-stats ind-rise" style={{ "--d": "400ms" }}>
              <div>
                <dt>Projects</dt>
                <dd>{String(total).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt>Live sites</dt>
                <dd>{String(liveSites.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt>Sectors</dt>
                <dd>{String(categories.length).padStart(2, "0")}</dd>
              </div>
            </dl>
          </div>

          {fan.length > 0 && (
            <div className="ind-fan" aria-hidden="true">
              {fan.map((site, i) => (
                <Shot key={site.url} className={`ind-fan__card ind-fan__card--${i}`} site={site.url}>
                  <span className="ind-fan__bar">
                    <i />
                    <i />
                    <i />
                    <em>{hostOf(site.url)}</em>
                  </span>
                </Shot>
              ))}
              <span className="ind-fan__sticker">
                {liveSites.length}
                <small>live</small>
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Category ticker */}
      <div className="ind-ticker" aria-hidden="true">
        <div className="ind-ticker__track">
          {[0, 1].map((k) => (
            <span key={k} className="ind-ticker__group">
              {ticker.map((c, i) => (
                <span key={`${c}-${i}`}>
                  {c} <b>✦</b>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <IndustryWork sites={industry.sites} more={industry.more} title={industry.title} moreHref={moreHref} />

      {/* Prev / next industry */}
      <nav className="ind-pager" aria-label="Other industries">
        <a href={prev.href} className="ind-pager__link">
          <span className="ind-pager__dir">
            <ArrowLeft size={16} aria-hidden="true" /> Previous · {prev.num}
          </span>
          <span className="ind-pager__title">{prev.title}</span>
        </a>
        <a href={next.href} className="ind-pager__link ind-pager__link--next">
          <span className="ind-pager__dir">
            Next · {next.num} <ArrowRight size={16} aria-hidden="true" />
          </span>
          <span className="ind-pager__title">{next.title}</span>
        </a>
      </nav>

      {/* Contact */}
      <section className="ind-cta">
        <div className="ind-cta__copy">
          <p className="ind-kicker ind-kicker--light">Have a project in mind?</p>
          <h2>
            Need a site like these? <span>Let&apos;s talk.</span>
          </h2>
          <a className="ind-cta__btn" href={`mailto:${EMAIL}`}>
            <Mail size={18} aria-hidden="true" /> {EMAIL}
          </a>
        </div>
        <a className="ind-cta__badge" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="ind-badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#ind-badge-circle">{BADGE_TEXT}</textPath>
            </text>
          </svg>
          <span className="ind-cta__badge-core">
            <ArrowUpRight size={34} aria-hidden="true" />
          </span>
        </a>
      </section>
    </main>
  );
}
