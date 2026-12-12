"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/lib/data";

const CARDS = [
  {
    n: "01",
    client: "Client 1",
    label: "Aviation site",
    sub: "Project 01",
    img: "/assets/shots/plexusaviation-in.webp",
    rotate: -7,
    fx: "-70px",
    fy: "90px",
    fr: "-24deg",
  },
  {
    n: "02",
    client: "Client 2",
    label: "Engineering site",
    sub: "Project 02",
    img: "/assets/shots/arhamengg-com.webp",
    rotate: 2,
    fx: "0px",
    fy: "100px",
    fr: "0deg",
  },
  {
    n: "03",
    client: "Client 3",
    label: "Healthcare site",
    sub: "Project 03",
    img: "/assets/shots/asgeyehospital-com.webp",
    rotate: 8,
    fx: "70px",
    fy: "90px",
    fr: "24deg",
  },
];

export default function WordmarkHero() {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x, y });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-coral text-charcoal"
    >
      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-5 text-[10px] font-semibold uppercase tracking-[0.1em] sm:px-10 sm:pt-8 sm:text-xs sm:tracking-[0.15em]">
        <span>Portfolio · 2026</span>
        <nav className="flex items-center gap-3 sm:gap-7">
          <a href="/work" className="transition hover:opacity-60">Work</a>
          <a href="/services-consulting" className="transition hover:opacity-60">Services</a>
          <a href={`mailto:${EMAIL}`} className="transition hover:opacity-60">Contact</a>
        </nav>
      </div>

      {/* Wordmark */}
      <div className="pointer-events-none absolute inset-x-0 top-[22%] z-0 select-none sm:top-[12%]">
        <span
          aria-hidden="true"
          className="absolute left-0 block w-full whitespace-nowrap text-[26vw] font-black uppercase leading-[0.82] tracking-[-0.03em] text-black/10 sm:text-[22vw]"
          style={{
            transform: `translate(${tilt.x * -28}px, ${tilt.y * -16 + 18}px)`,
            transition: reduced ? "none" : "transform 0.4s cubic-bezier(.22,1,.36,1)",
          }}
        >
          Sujata
        </span>
        <h1
          className="relative block w-full whitespace-nowrap text-[26vw] font-black uppercase leading-[0.82] tracking-[-0.03em] text-beige sm:text-[22vw]"
          style={{ animation: reduced ? "none" : "wordmark-slam 0.9s cubic-bezier(.22,1,.36,1) both" }}
        >
          Sujata
        </h1>
      </div>

      {/* Fanned client cards */}
      <div
        className="absolute left-1/2 top-[48%] z-10 -translate-x-1/2 -translate-y-1/2 sm:top-[44%]"
        style={{
          transform: `translate(-50%, -50%) rotate(${tilt.x * 2.5}deg)`,
          transition: reduced ? "none" : "transform 0.5s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <div className="relative flex h-[280px] w-[260px] items-center justify-center sm:h-[340px] sm:w-[320px]">
          {CARDS.map((card, i) => (
            <div
              key={card.n}
              className="absolute left-1/2 top-1/2 w-[150px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-charcoal shadow-[0_25px_50px_rgba(0,0,0,0.45)] sm:w-[190px]"
              style={{
                "--fx": card.fx,
                "--fy": card.fy,
                "--fr": card.fr,
                "--tr": `${card.rotate}deg`,
                marginLeft: `${(i - 1) * 90}px`,
                zIndex: i + 1,
                animation: reduced
                  ? "none"
                  : `card-fly-in 0.8s cubic-bezier(.22,1,.36,1) ${0.15 + i * 0.12}s both, card-breathe ${4.5 + i * 0.4}s ease-in-out ${1 + i * 0.2}s infinite`,
                transform: reduced ? `rotate(${card.rotate}deg)` : undefined,
              }}
            >
              <div className="px-3 pt-3 sm:px-4 sm:pt-4">
                <p className="text-sm font-bold text-white sm:text-base">{card.client}</p>
                <p className="mt-2 text-[10px] leading-tight text-white/45 sm:text-xs">
                  {card.label}
                  <span className="block">{card.sub}</span>
                </p>
              </div>
              <div className="mt-3 aspect-[4/3] w-full overflow-hidden sm:mt-4">
                <img src={card.img} alt="" className="h-full w-full object-cover object-center" />
              </div>
              <p className="px-3 py-2 text-[10px] text-white/35 sm:px-4 sm:text-xs">{card.n} / 03</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer line */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-5 pb-6 sm:px-10 sm:pb-8">
        <p className="max-w-[220px] text-xs leading-relaxed text-black/70 sm:max-w-xs sm:text-sm">
          Sujata Khedekar builds fast, reliable websites for brands and teams
          who want to be found.
        </p>
        <a
          href="/work"
          className="flex shrink-0 items-center gap-3 rounded-full bg-charcoal py-2 pl-5 pr-2 text-xs font-bold text-white transition hover:bg-black sm:text-sm"
        >
          See the work
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-sm sm:h-8 sm:w-8">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
