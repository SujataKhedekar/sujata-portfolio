"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Check, Copy, Lock, Mail } from "lucide-react";
import Shot from "@/components/Shot";
import { shot, hostOf } from "@/lib/shot";

/**
 * /services-consulting — "The case files".
 *
 *  1. Hero      A burgundy cover with a lens cut through it. Behind the page runs a
 *               wall of the live sites; the lens follows the cursor (or drifts on touch),
 *               names the site it is over, and a click opens that site's case file.
 *  2. Brief     The industry intro, lit word by word as it scrolls past. Sector words
 *               preview a matching client; principle phrases pair with demo cards.
 *  3. Sectors   Oversized ticker of the sectors covered.
 *  4. Files     Every project is a folder. Folders stack as you scroll (CSS sticky) and
 *               their tabs build an index rail along the top. The last folder is the
 *               visitor's own: the contact call to action.
 *  5. Pager     Previous / next industry.
 */

const TONES = ["ink", "sand", "wine"];
const pad = (n) => String(n).padStart(2, "0");
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------------ hero */

const WALL_COLS = 5;
const WALL_PER_COL = 5;

function Hero({ industry, total, live, sectors, email, onOpenFile }) {
  const heroRef = useRef(null);
  const maskRef = useRef(null);
  const ringRef = useRef(null);
  const chipRef = useRef(null);
  const readRef = useRef(null);
  const currentRef = useRef(-1); // index into industry.sites of the site in the lens

  // Live sites, remembering where each sits in the full list (= its case file).
  const liveSites = industry.sites.map((s, i) => ({ ...s, file: i })).filter((s) => s.url);
  const first = liveSites[0];

  useEffect(() => {
    const hero = heroRef.current;
    const mask = maskRef.current;
    const ring = ringRef.current;
    const read = readRef.current;
    if (!hero || !mask || !ring || !read) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const imgs = [...hero.querySelectorAll(".sc-wall img")];
    const el = {
      chip: chipRef.current,
      no: read.querySelector("[data-r='no']"),
      name: read.querySelector("[data-r='name']"),
      meta: read.querySelector("[data-r='meta']"),
      thumb: read.querySelector("[data-r='thumb']"),
      open: read.querySelector("[data-r='open']"),
    };

    let w = 0;
    let h = 0;
    let base = 150;
    let x = 0;
    let y = 0;
    let r = 0;
    let tx = 0;
    let ty = 0;
    let following = false; // a mouse is steering the lens
    let frozen = false; // pointer is over the readout / nav: hold the lens still
    let holdUntil = 0; // touch: stay where the finger tapped for a moment
    let raf = 0;
    let frame = 0;
    let visible = false;
    const openAt = performance.now() + 450; // the lens irises open after the title lands

    let laneY = 0; // small screens: the lens drifts in the gap between tagline and stats
    const idle = (t) => {
      if (w < 1024) return [w * (0.5 + 0.22 * Math.sin(t / 4200)), laneY];
      return [w * (0.58 + 0.24 * Math.sin(t / 4200)), h * (0.3 + 0.1 * Math.sin(t / 2700 + 1))];
    };
    const measure = () => {
      const b = hero.getBoundingClientRect();
      w = b.width;
      h = b.height;
      base = clamp(w * 0.13, 96, 190);
      if (w < 1024) {
        const top = hero.querySelector(".sc-hero__body").getBoundingClientRect().bottom - b.top;
        const bottom = hero.querySelector(".sc-hero__foot").getBoundingClientRect().top - b.top;
        laneY = (top + bottom) / 2;
        base = clamp((bottom - top) / 2 - 22, 64, 120);
      }
    };
    const apply = () => {
      for (const node of [mask, ring]) {
        node.style.setProperty("--x", `${x.toFixed(1)}px`);
        node.style.setProperty("--y", `${y.toFixed(1)}px`);
        node.style.setProperty("--r", `${r.toFixed(1)}px`);
      }
    };

    /** Which wall screenshot sits under the lens centre: nearest centre among those that contain it. */
    const identify = () => {
      const hb = hero.getBoundingClientRect();
      const px = hb.left + x;
      const py = hb.top + y;
      let best = null;
      let bestD = Infinity;
      for (const img of imgs) {
        if (img.style.visibility === "hidden") continue; // screenshot failed to load
        const b = img.getBoundingClientRect();
        if (px < b.left || px > b.right || py < b.top || py > b.bottom) continue;
        const d = (px - (b.left + b.right) / 2) ** 2 + (py - (b.top + b.bottom) / 2) ** 2;
        if (d < bestD) {
          bestD = d;
          best = img;
        }
      }
      if (!best) return;
      const idx = Number(best.dataset.site);
      if (idx === currentRef.current) return;
      currentRef.current = idx;
      const site = industry.sites[idx];
      const no = pad(idx + 1);
      el.chip.textContent = site.name;
      el.no.textContent = `File ${no}`;
      el.name.textContent = site.name;
      el.meta.textContent = `${site.category} · ${hostOf(site.url)}`;
      el.thumb.src = shot(site.url);
      el.open.setAttribute("aria-label", `Open case file ${no}: ${site.name}`);
      // replay the little flip animation
      read.classList.remove("is-flip");
      void read.offsetWidth;
      read.classList.add("is-flip");
    };

    const tick = (t) => {
      raf = 0;
      if (!visible) return;
      if (!following && !frozen && t > holdUntil) [tx, ty] = idle(t);
      const tr = t < openAt ? 0 : base * (following ? 1.1 : 1);
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      r += (tr - r) * (r < base * 0.5 ? 0.07 : 0.12);
      apply();
      ring.classList.toggle("is-opening", r < base * 0.7);
      // while the pointer is on the readout, keep it on the site it was showing
      if (++frame % 6 === 0 && !frozen) identify();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !reduce) raf = requestAnimationFrame(tick);
    };
    const local = (e) => {
      const b = hero.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const place = (nx, ny) => {
      tx = nx;
      ty = ny;
      if (reduce) {
        x = tx;
        y = ty;
        apply();
        identify();
      }
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      // over the readout or the nav the lens waits, so it keeps showing the site being read
      frozen = !!e.target.closest(".sc-readout, .sc-topbar, .sc-scrollcue");
      if (frozen) {
        following = false;
        holdUntil = Infinity;
        hero.style.cursor = "";
        return;
      }
      holdUntil = 0;
      following = true;
      hero.style.cursor = "pointer";
      place(...local(e));
    };
    const onLeave = () => {
      following = false;
      frozen = false;
      holdUntil = 0;
    };
    const onDown = (e) => {
      if (e.pointerType !== "touch" || e.target.closest("a, button, .sc-readout")) return;
      place(...local(e));
      holdUntil = performance.now() + 5000;
    };
    // Mouse: the lens rides on the cursor, so a click anywhere opens what it shows.
    const onClick = (e) => {
      if (!fine || e.target.closest("a, button, .sc-readout")) return;
      if (currentRef.current >= 0) onOpenFile(currentRef.current);
    };
    const onResize = () => {
      measure();
      if (reduce) {
        [x, y] = idle(0);
        r = base;
        apply();
        identify();
      }
    };

    measure();
    [x, y] = idle(0);
    [tx, ty] = [x, y];
    r = reduce ? base : 0;
    apply();
    currentRef.current = first ? first.file : -1;
    if (reduce) requestAnimationFrame(identify);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(hero);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("pointerdown", onDown);
    hero.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("pointerdown", onDown);
      hero.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [lead, rest] = splitTitle(industry.title);

  return (
    <header className="sc-hero" ref={heroRef}>
      {/* the wall of live sites running behind the page */}
      <div className="sc-wall" aria-hidden="true">
        {Array.from({ length: WALL_COLS }, (_, c) => {
          const picks = Array.from(
            { length: WALL_PER_COL },
            (_, j) => liveSites[(c * 3 + j) % liveSites.length]
          );
          return (
            <div key={c} className="sc-wall__col">
              {[0, 1, 2].flatMap((k) =>
                picks.map((s, j) => (
                  <img
                    key={`${k}-${j}`}
                    src={shot(s.url)}
                    alt=""
                    data-site={s.file}
                    decoding="async"
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                  />
                ))
              )}
            </div>
          );
        })}
      </div>

      {/* the cover: everything in here is cut by the lens */}
      <div className="sc-cover" ref={maskRef}>
        <div className="sc-cover__paper" aria-hidden="true" />
        <div className="sc-hero__body">
          <p className="sc-eyebrow sc-rise" style={{ "--d": "0ms" }}>
            <span className="sc-eyebrow__dot" aria-hidden="true" />
            Industry {industry.num} <span>· {total} projects</span>
          </p>
          <h1 className="sc-title">
            <span className="sc-title__line sc-rise" style={{ "--d": "90ms" }}>
              {lead}
            </span>{" "}
            {rest && (
              <span className="sc-title__line sc-title__outline sc-rise" style={{ "--d": "180ms" }}>
                {rest}
              </span>
            )}
          </h1>
          <p className="sc-tagline sc-rise" style={{ "--d": "270ms" }}>
            {industry.tagline}
          </p>
        </div>

        <div className="sc-hero__foot sc-rise" style={{ "--d": "380ms" }}>
          <dl className="sc-stats">
            <div>
              <dt>Projects</dt>
              <dd>{pad(total)}</dd>
            </div>
            <div>
              <dt>Live sites</dt>
              <dd>{pad(live)}</dd>
            </div>
            <div>
              <dt>Sectors</dt>
              <dd>{pad(sectors)}</dd>
            </div>
          </dl>
          {/* keeps the foot's height; the readout itself sits above the cover so the lens never cuts it */}
          <span className="sc-readout-slot" aria-hidden="true" />
        </div>
      </div>

      <span className="sc-lens" ref={ringRef} aria-hidden="true">
        <i>
          <b ref={chipRef}>{first?.name}</b>
        </i>
      </span>

      {first && (
        <div className="sc-readout sc-rise" ref={readRef} style={{ "--d": "520ms" }}>
          <p className="sc-readout__label">
            <span aria-hidden="true" /> In the lens
          </p>
          <div className="sc-readout__row" aria-hidden="true">
            <span className="sc-readout__thumb">
              <img data-r="thumb" src={shot(first.url)} alt="" />
            </span>
            <div className="sc-readout__text">
              <p className="sc-readout__no" data-r="no">
                File {pad(first.file + 1)}
              </p>
              <p className="sc-readout__name" data-r="name">
                {first.name}
              </p>
              <p className="sc-readout__meta" data-r="meta">
                {first.category} · {hostOf(first.url)}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="sc-readout__open"
            data-r="open"
            aria-label={`Open case file ${pad(first.file + 1)}: ${first.name}`}
            onClick={() => currentRef.current >= 0 && onOpenFile(currentRef.current)}
          >
            Open case file <ArrowDown size={15} aria-hidden="true" />
          </button>
          <p className="sc-readout__hint">
            <span className="sc-hint__fine">Steer the lens with your cursor · click to open its file</span>
            <span className="sc-hint__coarse">Tap the page to move the lens</span>
          </p>
        </div>
      )}

      <a href="#the-brief" className="sc-scrollcue" aria-label="Scroll to the brief">
        <span aria-hidden="true" />
      </a>

      <nav className="sc-topbar" aria-label="Breadcrumb">
        <a href="/" className="sc-logo" aria-label="Sujata Khedekar — home">
          SK<span aria-hidden="true">✦</span>
        </a>
        <div className="sc-topbar__links">
          <a href="/#projects" className="sc-pill">
            <ArrowLeft size={16} aria-hidden="true" /> All industries
          </a>
          <a href={`mailto:${email}`} className="sc-pill sc-pill--solid">
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}

/** Splits "Services & consulting" into a solid lead and an outlined "& consulting". */
function splitTitle(title) {
  const i = title.indexOf(" & ");
  return i === -1 ? [title, ""] : [title.slice(0, i), title.slice(i + 1)];
}

/* ----------------------------------------------------------------- brief */

// Phrases in the intro that do something. Sector words preview a matching client;
// principle phrases pair with the cards underneath.
const BRIEF_SECTORS = [
  { phrase: "consultancies", site: "Advith Consulting" },
  { phrase: "clinics", site: "ASG Eye Hospital" },
  { phrase: "academies", site: "IBA Academy" },
  { phrase: "engineering companies", site: "Arham Engg" },
];
const PRINCIPLES = [
  {
    phrase: "clear structure",
    title: "Clear structure",
    text: "Services, credentials and contact sit where visitors expect them, one obvious click away.",
  },
  {
    phrase: "fast pages",
    title: "Fast pages",
    text: "Lean builds that load quickly on any screen, so the first impression isn't a loading spinner.",
  },
  {
    phrase: "details that build trust",
    title: "Details that build trust",
    text: "Credentials, real work and an easy way to get in touch, placed where they reassure.",
  },
];

const norm = (w) => w.toLowerCase().replace(/[^a-z]/g, "");

/** Splits the intro into runs of words; a run is either plain or one of the phrases above. */
function briefRuns(words) {
  const tags = words.map(() => null);
  const mark = (phrase, tag) => {
    const p = phrase.split(" ");
    for (let i = 0; i + p.length <= words.length; i++) {
      if (p.every((w, k) => norm(words[i + k]) === w)) {
        for (let k = 0; k < p.length; k++) tags[i + k] = tag;
        return;
      }
    }
  };
  BRIEF_SECTORS.forEach((s, i) => mark(s.phrase, `s${i}`));
  PRINCIPLES.forEach((p, i) => mark(p.phrase, `p${i}`));

  const runs = [];
  words.forEach((word, i) => {
    const last = runs[runs.length - 1];
    if (last && last.tag === tags[i] && tags[i]) last.idx.push(i);
    else runs.push({ tag: tags[i], idx: [i] });
  });
  return runs;
}

function BriefDemo({ kind }) {
  if (kind === 0)
    return (
      <div className="sc-demo sc-demo--structure" aria-hidden="true">
        {Array.from({ length: 8 }, (_, k) => (
          <i key={k} style={{ "--k": k }} />
        ))}
      </div>
    );
  if (kind === 1)
    return (
      <div className="sc-demo sc-demo--speed" aria-hidden="true">
        <span className="sc-demo__bar">
          <b />
        </span>
        <span className="sc-demo__page">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="sc-demo__done">
          <Check size={12} /> Loaded
        </span>
      </div>
    );
  return (
    <div className="sc-demo sc-demo--trust" aria-hidden="true">
      <span className="sc-demo__url">
        <Lock size={11} /> yourfirm.com
      </span>
      {["Credentials", "Real client work", "Clear contact"].map((label, k) => (
        <span key={label} className="sc-demo__tick" style={{ "--k": k }}>
          <BadgeCheck size={15} /> {label}
        </span>
      ))}
    </div>
  );
}

function Brief({ intro, briefRef, sites, sectors, onOpenFile }) {
  const words = intro.split(" ");
  const runs = briefRuns(words);
  // The closing promise ("…trust before the first call.") is set in the accent colour.
  const accentFrom = Math.max(0, words.lastIndexOf("trust"));
  const [active, setActive] = useState(-1);

  const word = (i, text) => (
    <span key={i} className={`w${accentFrom && i >= accentFrom ? " is-accent" : ""}`} style={{ "--i": i }}>
      {text}
    </span>
  );

  /** Renders a run's words; trailing punctuation stays outside the underline. */
  const renderRun = (run) => {
    const lastI = run.idx[run.idx.length - 1];
    const [, core, punct] = words[lastI].match(/^(.*?)([.,:;]*)$/);
    const inner = run.idx.map((i) =>
      i === lastI ? word(i, core) : [word(i, words[i]), " "]
    );
    return { inner, tail: punct ? word(`${lastI}p`, punct) : null, lastI };
  };

  return (
    <section
      className="sc-brief"
      id="the-brief"
      ref={briefRef}
      style={{ "--n": words.length }}
      aria-labelledby="sc-brief-title"
    >
      <div className="sc-brief__inner">
        <aside className="sc-sheet" data-sc-reveal>
          <p className="sc-kicker" id="sc-brief-title">
            The brief
          </p>
          <dl className="sc-sheet__list">
            <div>
              <dt>For</dt>
              <dd>Firms that sell expertise</dd>
            </div>
            <div>
              <dt>Sectors</dt>
              <dd>{pad(sectors)} and counting</dd>
            </div>
            <div>
              <dt>Goal</dt>
              <dd>Trust before the first call</dd>
            </div>
          </dl>
          <span className="sc-sheet__stamp" aria-hidden="true">
            Brief
            <br />
            ✦ 01 ✦
          </span>
        </aside>

        <p className="sc-brief__text">
          {runs.map((run, r) => {
            if (!run.tag) return run.idx.map((i) => [word(i, words[i]), " "]);
            const { inner, tail } = renderRun(run);
            const n = Number(run.tag.slice(1));

            if (run.tag[0] === "s") {
              const fileIdx = sites.findIndex((s) => s.name === BRIEF_SECTORS[n].site);
              const site = sites[fileIdx];
              if (!site) return [inner, tail, " "];
              // word, thumbnail and trailing punctuation never split across lines
              return [
                <span key={`r${r}`} className="sc-ref-wrap">
                <button
                  type="button"
                  className="sc-ref"
                  onClick={() => onOpenFile(fileIdx)}
                  aria-label={`${words.slice(run.idx[0], run.idx[run.idx.length - 1] + 1).join(" ").replace(/[.,:;]+$/, "")}: see ${site.name}, case file ${pad(fileIdx + 1)}`}
                >
                  <span aria-hidden="true">{inner}</span>
                  <span
                    className="sc-ref__chip w"
                    style={{ "--i": run.idx[run.idx.length - 1], "--tilt": `${n % 2 ? 5 : -5}deg` }}
                    aria-hidden="true"
                  >
                    {site.url ? <img src={shot(site.url)} alt="" loading="lazy" /> : null}
                  </span>
                  <span className="sc-ref__pop" aria-hidden="true">
                    {site.url ? (
                      <img src={shot(site.url)} alt="" loading="lazy" />
                    ) : (
                      <span className="sc-ref__blank" />
                    )}
                    <span className="sc-ref__cap">
                      <em>File {pad(fileIdx + 1)}</em>
                      {site.name}
                      <ArrowDown size={13} />
                    </span>
                  </span>
                </button>
                {tail}
                </span>,
                " ",
              ];
            }

            // the underline draws in once the phrase's last word has lit up
            return [
              <span
                key={`r${r}`}
                className="sc-mark"
                data-active={active === n || undefined}
                style={{ "--j": run.idx[run.idx.length - 1] }}
                onPointerEnter={() => setActive(n)}
                onPointerLeave={() => setActive(-1)}
              >
                {inner}
              </span>,
              tail,
              " ",
            ];
          })}
        </p>

        <ol className="sc-principles">
          {PRINCIPLES.map((p, i) => (
            <li
              key={p.title}
              className="sc-principle"
              data-active={active === i || undefined}
              data-sc-reveal
              style={{ "--d": `${i * 120}ms` }}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(-1)}
            >
              <BriefDemo kind={i} />
              <div className="sc-principle__text">
                <h3>
                  <span aria-hidden="true">{pad(i + 1)}</span>
                  {p.title}
                </h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- files */

function FileCard({ site, i, count, isCurrent }) {
  const tone = TONES[i % TONES.length];
  const no = pad(i + 1);
  const host = site.url ? hostOf(site.url) : null;

  return (
    <li
      id={`file-${no}`}
      className={`sc-file${isCurrent ? " is-current" : ""}`}
      data-tone={tone}
      data-file={i}
      style={{ "--i": i }}
    >
      <span className="sc-file__tab" aria-hidden="true">
        {no}
      </span>
      <article className="sc-file__body" aria-labelledby={`file-${no}-name`}>
        <span className="sc-file__ghost" aria-hidden="true">
          {no}
        </span>

        <div className="sc-file__meta">
          <p className="sc-file__no">
            File {no} <span>/ {pad(count)}</span>
          </p>
          <div>
            <p className="sc-file__sector">{site.category}</p>
            <h3 className="sc-file__name" id={`file-${no}-name`}>
              {site.name}
            </h3>
          </div>
          <div className="sc-file__actions">
            <dl className="sc-file__facts">
              <div>
                <dt>Sector</dt>
                <dd>{site.category}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{host ? "Live" : "Private"}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{host || "On request"}</dd>
              </div>
            </dl>
            {site.url ? (
              <a className="sc-btn" href={site.url} target="_blank" rel="noopener">
                Visit live site <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="sc-btn sc-btn--ghost">Case study on request</span>
            )}
          </div>
        </div>

        {site.url ? (
          <a
            className="sc-frame"
            href={site.url}
            target="_blank"
            rel="noopener"
            tabIndex={-1}
            aria-hidden="true"
          >
            <span className="sc-frame__bar">
              <i />
              <i />
              <i />
              <em>{host}</em>
            </span>
            <Shot as="span" className="sc-frame__shot" site={site.url} alt="" />
            <span className="sc-frame__cta">
              Open <ArrowUpRight size={14} />
            </span>
          </a>
        ) : (
          <div className="sc-frame sc-frame--private" aria-hidden="true">
            <span className="sc-frame__bar">
              <i />
              <i />
              <i />
              <em>private project</em>
            </span>
            <span className="sc-frame__shot" />
          </div>
        )}
      </article>
    </li>
  );
}

function YourFile({ i, count, email, isCurrent }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <li
      id="your-file"
      className={`sc-file sc-file--yours${isCurrent ? " is-current" : ""}`}
      data-tone="coral"
      data-file={i}
      style={{ "--i": i }}
    >
      <span className="sc-file__tab" aria-hidden="true">
        ✦
      </span>
      <section className="sc-file__body" aria-labelledby="your-file-title">
        <span className="sc-file__ghost" aria-hidden="true">
          {pad(i + 1)}
        </span>
        <div className="sc-file__meta">
          <p className="sc-file__no">
            File {pad(i + 1)} <span>/ reserved for you</span>
          </p>
          <h2 className="sc-yours__title" id="your-file-title">
            Need a site like these? <span>Let&apos;s talk.</span>
          </h2>
          <div className="sc-yours__actions">
            <a className="sc-btn sc-btn--big" href={`mailto:${email}`}>
              <Mail size={18} aria-hidden="true" /> {email}
            </a>
            <button type="button" className="sc-copy" onClick={copy}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
        </div>
        <a className="sc-frame sc-frame--empty" href={`mailto:${email}`} tabIndex={-1} aria-hidden="true">
          <span className="sc-frame__bar">
            <i />
            <i />
            <i />
            <em>
              yourfirm.com<b />
            </em>
          </span>
          <span className="sc-frame__shot">
            <span className="sc-frame__plus">+</span>
            <span>Your first impression goes here</span>
          </span>
        </a>
      </section>
    </li>
  );
}

/* ------------------------------------------------------------------ page */

export default function ServicesExperience({ industry, prev, next, email }) {
  const rootRef = useRef(null);
  const briefRef = useRef(null);
  const stackRef = useRef(null);
  const [progress, setProgress] = useState({ current: -1, arrived: -1 });

  const sites = industry.sites;
  const total = sites.length + industry.more;
  const live = sites.filter((s) => s.url).length;
  const categories = [...new Set(sites.map((s) => s.category))];
  const count = sites.length + 1; // + the visitor's own file

  /** Where the files sit in the document, measured from the DOM. */
  const geometry = useCallback(() => {
    const stack = stackRef.current;
    const [first, second] = stack ? stack.querySelectorAll(".sc-file") : [];
    if (!first || !second) return null;
    // The gap lives on margin-top: a bottom margin would be counted against the
    // sticky container and push stacked files up once the last one lands.
    return {
      top: stack.getBoundingClientRect().top + window.scrollY,
      step: first.offsetHeight + (parseFloat(getComputedStyle(second).marginTop) || 0),
      stick: parseFloat(getComputedStyle(first).top) || 0,
    };
  }, []);

  const goToFile = useCallback(
    (i, behavior) => {
      const g = geometry();
      if (!g) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: g.top + i * g.step - g.stick + 2,
        behavior: behavior || (reduce ? "instant" : "smooth"),
      });
    },
    [geometry]
  );

  // One scroll loop: lights the brief, dims covered files, tracks the current file.
  useEffect(() => {
    const root = rootRef.current;
    root.setAttribute("data-js", "");
    const files = [...stackRef.current.querySelectorAll(".sc-file")];
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      const brief = briefRef.current;
      if (brief) {
        const b = brief.getBoundingClientRect();
        const p = clamp((vh * 0.9 - b.top) / (vh * 0.75), 0, 1);
        brief.style.setProperty("--p", p.toFixed(3));
      }

      const g = geometry();
      if (g) {
        const pos = (window.scrollY + g.stick - g.top) / g.step;
        files.forEach((el, i) => {
          const cover = i === files.length - 1 ? 0 : clamp(pos - i, 0, 1);
          el.style.setProperty("--cover", cover.toFixed(3));
          // fully covered folders are faded out so no edge peeks past the one on top
          el.toggleAttribute("data-buried", cover >= 1);
        });
        const current = clamp(Math.round(pos), 0, files.length - 1);
        const arrived = clamp(Math.floor(pos + 0.03), -1, files.length - 1);
        setProgress((s) => (s.current === current && s.arrived === arrived ? s : { current, arrived }));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geometry]);

  // Reveal-on-scroll for the smaller pieces.
  useEffect(() => {
    const items = rootRef.current.querySelectorAll("[data-sc-reveal]:not([data-in])");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keyboard users: a file that is stacked under later ones comes back to the top on focus.
  const onFocusFile = (e) => {
    const li = e.target.closest(".sc-file");
    const g = geometry();
    if (!li || !g) return;
    const i = Number(li.dataset.file);
    const pos = (window.scrollY + g.stick - g.top) / g.step;
    if (pos - i > 0.35) goToFile(i, "instant");
  };

  const onRailClick = (e, i) => {
    e.preventDefault();
    goToFile(i);
  };

  return (
    <main className="sc-page" ref={rootRef}>
      <Hero
        industry={industry}
        total={total}
        live={live}
        sectors={categories.length}
        email={email}
        onOpenFile={(i) => goToFile(i)}
      />

      <Brief
        intro={industry.intro}
        briefRef={briefRef}
        sites={sites}
        sectors={categories.length}
        onOpenFile={(i) => goToFile(i)}
      />

      {/* sectors ticker */}
      <div className="sc-sectors" aria-hidden="true">
        <div className="sc-sectors__track">
          {[0, 1].map((k) => (
            <span key={k} className="sc-sectors__group">
              {categories.map((c) => (
                <span key={c}>
                  {c}
                  <b>✦</b>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* the case files */}
      <section className="sc-deck" aria-labelledby="sc-deck-title">
        <div className="sc-deck__head">
          <p className="sc-kicker" data-sc-reveal>
            The case files
          </p>
          <h2 className="sc-deck__title" id="sc-deck-title" data-sc-reveal style={{ "--d": "80ms" }}>
            {sites.length} firms. <em>{sites.length} first impressions.</em>
          </h2>
          <p className="sc-deck__hint" data-sc-reveal style={{ "--d": "160ms" }}>
            Scroll to flip through the cabinet, or pull any tab to jump straight to a file.
          </p>
        </div>

        <div className="sc-stack" ref={stackRef} style={{ "--count": count }}>
          <nav className="sc-rail" aria-label="Case files">
            {sites.map((site, i) => (
              <a
                key={site.name}
                href={`#file-${pad(i + 1)}`}
                title={`${site.name} — ${site.category}`}
                aria-label={`File ${pad(i + 1)}: ${site.name}`}
                aria-current={progress.current === i ? "true" : undefined}
                className={i <= progress.arrived ? "is-filed" : undefined}
                data-tone={TONES[i % TONES.length]}
                onClick={(e) => onRailClick(e, i)}
              >
                {pad(i + 1)}
              </a>
            ))}
            <a
              href="#your-file"
              title="Your project"
              aria-label="Your file: start a project"
              aria-current={progress.current === count - 1 ? "true" : undefined}
              className={`sc-rail__yours${count - 1 <= progress.arrived ? " is-filed" : ""}`}
              data-tone="coral"
              onClick={(e) => onRailClick(e, count - 1)}
            >
              ✦
            </a>
          </nav>

          <ol className="sc-files" onFocus={onFocusFile}>
            {sites.map((site, i) => (
              <FileCard key={site.name} site={site} i={i} count={sites.length} isCurrent={progress.current === i} />
            ))}
            <YourFile i={count - 1} count={count} email={email} isCurrent={progress.current === count - 1} />
          </ol>
        </div>
      </section>

      {/* previous / next industry */}
      <nav className="sc-pager" aria-label="Other industries">
        <p className="sc-kicker sc-kicker--light">Keep exploring</p>
        <div className="sc-pager__links">
          <a href={prev.href} className="sc-pager__link">
            <span className="sc-pager__dir">
              <ArrowLeft size={16} aria-hidden="true" /> Previous · {prev.num}
            </span>
            <span className="sc-pager__title">{prev.title}</span>
          </a>
          <a href={next.href} className="sc-pager__link sc-pager__link--next">
            <span className="sc-pager__dir">
              Next · {next.num} <ArrowRight size={16} aria-hidden="true" />
            </span>
            <span className="sc-pager__title">{next.title}</span>
          </a>
        </div>
        <a href="/#projects" className="sc-pager__home">
          <ArrowLeft size={14} aria-hidden="true" /> Back to all industries
        </a>
      </nav>
    </main>
  );
}
