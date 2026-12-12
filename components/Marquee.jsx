"use client";

import { useEffect, useRef } from "react";
import Shot from "@/components/Shot";
import { hostOf } from "@/lib/shot";
import { marqueeProjects } from "@/lib/data";

const ACCENTS = ["#E9785B", "#E9785B", "#E9E0D4", "#E9E0D4"];

const mid = Math.ceil(marqueeProjects.length / 2);
const rows = [marqueeProjects.slice(0, mid), marqueeProjects.slice(mid)];

function MarqueeTrack({ items, dir }) {
  const trackRef = useRef(null);
  const rowRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const row = rowRef.current;
    if (!track || !row) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let offset = dir < 0 ? -1 : 0;
    const baseSpeed = 0.4 * dir;
    let dragging = false,
      paused = false,
      startX = 0,
      startOffset = 0,
      moved = 0,
      velocity = 0,
      lastX = 0,
      loopWidth = 0,
      raf = 0,
      boost = 0,
      lastScrollY = window.scrollY;

    // Page scrolling briefly speeds the row up, then it settles back.
    const onScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      boost = Math.max(-14, Math.min(14, boost + delta * 0.08));
    };
    if (!reduceMotion) window.addEventListener("scroll", onScroll, { passive: true });

    const measure = () => {
      loopWidth = row.scrollWidth / 3;
    };
    measure();
    window.addEventListener("load", measure);
    window.addEventListener("resize", measure);

    const wrap = () => {
      if (!loopWidth) return;
      if (offset <= -loopWidth) offset += loopWidth;
      if (offset > 0) offset -= loopWidth;
    };

    const tick = () => {
      if (!dragging) {
        if (!paused) offset += baseSpeed;
        if (Math.abs(velocity) > 0.1) {
          offset += velocity;
          velocity *= 0.92;
        }
      }
      if (!dragging && Math.abs(boost) > 0.01) {
        offset += Math.abs(boost) * 0.6 * dir;
        boost *= 0.9;
      }
      wrap();
      row.style.transform = `translate3d(${offset}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };

    if (!reduceMotion) raf = requestAnimationFrame(tick);
    else row.style.transform = `translate3d(${dir < 0 ? -loopWidth : 0}px,0,0)`;

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    if (finePointer) {
      track.addEventListener("mouseenter", onEnter);
      track.addEventListener("mouseleave", onLeave);
    }

    const down = (x) => {
      dragging = true;
      track.classList.add("dragging");
      startX = x;
      lastX = x;
      startOffset = offset;
      moved = 0;
      velocity = 0;
    };
    const move = (x) => {
      if (!dragging) return;
      const dx = x - startX;
      offset = startOffset + dx;
      velocity = x - lastX;
      lastX = x;
      moved = Math.abs(dx);
    };
    const up = () => {
      dragging = false;
      track.classList.remove("dragging");
    };

    const onMouseDown = (e) => {
      e.preventDefault();
      down(e.clientX);
    };
    const onMouseMove = (e) => move(e.clientX);
    const onTouchStart = (e) => down(e.touches[0].clientX);
    const onTouchMove = (e) => move(e.touches[0].clientX);
    const onClickCapture = (e) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    track.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", up);
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchmove", onTouchMove, { passive: true });
    track.addEventListener("touchend", up);
    track.addEventListener("click", onClickCapture, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", measure);
      window.removeEventListener("resize", measure);
      track.removeEventListener("mouseenter", onEnter);
      track.removeEventListener("mouseleave", onLeave);
      track.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", up);
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchmove", onTouchMove);
      track.removeEventListener("touchend", up);
      track.removeEventListener("click", onClickCapture, true);
    };
  }, [dir]);

  // Triple the list so the loop is seamless.
  const tripled = [...items, ...items, ...items];

  return (
    <div
      className="marquee-track"
      ref={trackRef}
      data-marquee
      data-dir={dir}
      data-fade="true"
      data-y="18"
      data-delay={dir > 0 ? "0.08" : "0.18"}
    >
      <div className="marquee-row flex w-max gap-4 will-change-transform" ref={rowRef}>
        {tripled.map(([url, label, size = "md"], i) => (
          <Shot
            key={`${url}-${i}`}
            as="a"
            className={`marquee-card marquee-card--${size}`}
            site={url}
            alt={label}
            href={url}
            target="_blank"
            rel="noopener"
            data-no-drag-click=""
            data-spotlight=""
            data-accent={ACCENTS[i % ACCENTS.length]}
          >
            <span className="marquee-card__bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>{hostOf(url)}</em>
            </span>
            <span className="marquee-card__label">{label}</span>
            <span className="marquee-card__visit">Visit site ↗</span>
          </Shot>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      id="marquee"
      className="pt-14 sm:pt-28 md:pt-32 pb-14 sm:pb-36 overflow-hidden w-full relative z-30 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] border-b border-white/5"
    >
      <div className="relative z-10 flex flex-col gap-4 sm:gap-5 w-full">
        <div
          className="marquee-heading-row px-5 sm:px-6 md:px-10 mb-2 max-w-7xl mx-auto w-full"
          data-fade="true"
          data-y="20"
        >
          <div className="marquee-heading-copy">
            <span className="marquee-eyebrow">
              Selected work <span className="marquee-eyebrow__count">· {marqueeProjects.length} live sites</span>
            </span>
            <h2 className="marquee-heading-title">
              Out in the <span className="marquee-heading-outline">world</span>
            </h2>
          </div>
          <div className="marquee-heading-side">
            <p className="marquee-heading-text">
              <strong>Real websites</strong> I&apos;ve designed and built, live and running for clients across industries.
            </p>
            <div className="marquee-drag-hint" aria-label="Drag the project gallery to explore">
              <span className="marquee-drag-orb" aria-hidden="true">
                <i className="marquee-drag-orb__l">←</i>
                <b>Drag</b>
                <i className="marquee-drag-orb__r">→</i>
              </span>
              <span className="marquee-drag-track" aria-hidden="true">
                <span className="marquee-drag-dot" />
              </span>
              <span className="marquee-drag-caption" aria-hidden="true">to explore</span>
            </div>
          </div>
        </div>
        <div className="marquee-band">
          <MarqueeTrack items={rows[0]} dir={1} />
          <MarqueeTrack items={rows[1]} dir={-1} />
        </div>
      </div>
    </section>
  );
}
