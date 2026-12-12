"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, LayoutGrid, Rows3 } from "lucide-react";
import Shot from "@/components/Shot";
import { shot, hostOf } from "@/lib/shot";

// Bento rows on a 12-col grid; each row adds up to 12. The last, partial row
// is spread evenly so the grid never ends with a gap.
const ROWS = [[7, 5], [4, 4, 4], [5, 7], [6, 6]];
const EVEN = { 1: [12], 2: [6, 6], 3: [4, 4, 4] };

function bentoSpans(count) {
  const spans = [];
  let r = 0;
  while (spans.length < count) {
    const row = ROWS[r++ % ROWS.length];
    const left = count - spans.length;
    spans.push(...(left < row.length ? EVEN[left] : row));
  }
  return spans;
}

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/** Adds .is-in to [data-reveal] children as they scroll into view. */
function useReveal(rootRef, deps) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("ind-js");
    const items = root.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Subtle 3D tilt that follows the pointer (fine pointers only). */
function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
}
function untilt(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

function GridCard({ site, i, span }) {
  const num = String(i + 1).padStart(2, "0");
  const Tag = site.url ? "a" : "div";
  const linkProps = site.url ? { href: site.url, target: "_blank", rel: "noopener" } : {};

  return (
    <article className="ind-tile" data-span={span} data-reveal style={{ "--d": `${(i % 3) * 90}ms` }}>
      <Tag className="ind-tile__frame" onPointerMove={tilt} onPointerLeave={untilt} {...linkProps}>
        {site.url ? (
          <Shot className="ind-tile__shot" site={site.url} alt={`${site.name} website`} />
        ) : (
          <div className="ind-tile__shot ind-tile__shot--private">
            <span className="ind-tile__mono" aria-hidden="true">
              {initials(site.name)}
            </span>
          </div>
        )}
        <span className="ind-tile__glare" aria-hidden="true" />
        <span className="ind-tile__num" aria-hidden="true">
          {num}
        </span>
        <span className="ind-tile__chip">{site.url ? hostOf(site.url) : "Private project"}</span>
        <div className="ind-tile__info">
          <div>
            <p className="ind-tile__cat">{site.category}</p>
            <h2 className="ind-tile__name">{site.name}</h2>
          </div>
          {site.url ? (
            <span className="ind-tile__go" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
          ) : (
            <span className="ind-tile__tag">On request</span>
          )}
        </div>
      </Tag>
    </article>
  );
}

function IndexView({ sites, moreHref, more, title }) {
  const previewRef = useRef(null);
  const [active, setActive] = useState(null);

  const move = (e) => {
    const p = previewRef.current;
    if (!p) return;
    p.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  return (
    <div className="ind-index" onPointerMove={move} onPointerLeave={() => setActive(null)}>
      <ol className="ind-index__list">
        {sites.map((site, i) => {
          const Tag = site.url ? "a" : "div";
          const linkProps = site.url ? { href: site.url, target: "_blank", rel: "noopener" } : {};
          return (
            <li key={site.name} data-reveal style={{ "--d": `${Math.min(i, 8) * 40}ms` }}>
              <Tag
                className="ind-row"
                onPointerEnter={() => setActive(site.url || null)}
                onFocus={() => setActive(null)}
                {...linkProps}
              >
                <span className="ind-row__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ind-row__name">{site.name}</span>
                <span className="ind-row__cat">{site.category}</span>
                <span className="ind-row__host">{site.url ? hostOf(site.url) : "Case study on request"}</span>
                <span className="ind-row__go" aria-hidden="true">
                  <ArrowUpRight size={22} />
                </span>
              </Tag>
            </li>
          );
        })}
        {more > 0 && (
          <li data-reveal>
            <a className="ind-row ind-row--more" href={moreHref} onPointerEnter={() => setActive(null)}>
              <span className="ind-row__num">+{more}</span>
              <span className="ind-row__name">More {title.toLowerCase()}</span>
              <span className="ind-row__cat">Full list &amp; case studies</span>
              <span className="ind-row__host">Ask by email</span>
              <span className="ind-row__go" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </a>
          </li>
        )}
      </ol>
      <div ref={previewRef} className={`ind-index__preview${active ? " is-on" : ""}`} aria-hidden="true">
        <div className="ind-index__card">
          {sites
            .filter((s) => s.url)
            .map((s) => (
              <img
                key={s.url}
                src={shot(s.url)}
                alt=""
                loading="lazy"
                className={active === s.url ? "is-on" : ""}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export default function IndustryWork({ sites, more, title, moreHref }) {
  const [view, setView] = useState("grid");
  const rootRef = useRef(null);
  useReveal(rootRef, [view]);
  const spans = bentoSpans(sites.length);

  return (
    <section className="ind-work" ref={rootRef} aria-label={`${title} websites`}>
      <div className="ind-work__head" data-reveal>
        <div>
          <p className="ind-kicker">Selected work</p>
          <h2 className="ind-work__title">
            The <em>portfolio</em>
          </h2>
        </div>
        <div className="ind-toggle" role="group" aria-label="Choose layout">
          <span className="ind-toggle__pill" data-view={view} aria-hidden="true" />
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            <LayoutGrid size={15} aria-hidden="true" /> Grid
          </button>
          <button type="button" aria-pressed={view === "index"} onClick={() => setView("index")}>
            <Rows3 size={15} aria-hidden="true" /> Index
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <>
        <div className="ind-bento">
          {sites.map((site, i) => (
            <GridCard key={site.name} site={site} i={i} span={spans[i]} />
          ))}
        </div>
          {more > 0 && (
            <a className="ind-tile ind-tile--more" href={moreHref} data-reveal>
              <span className="ind-more__count">+{more}</span>
              <span className="ind-more__text">
                more {title.toLowerCase()} projects
                <small>Ask me for the full list and case studies</small>
              </span>
              <ArrowUpRight className="ind-more__icon" aria-hidden="true" />
            </a>
          )}
        </>
      ) : (
        <IndexView sites={sites} more={more} moreHref={moreHref} title={title} />
      )}
    </section>
  );
}
