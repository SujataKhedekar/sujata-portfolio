"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MousePointer2, Hand, ArrowDown, Sparkles } from "lucide-react";

export const dynamic = "force-static";

// ---- Tuning ----
const SIDE_HOLD_MS = 2600; // how long a left/right reaction is held before returning to idle
const CENTER_STEP_MS = 1500; // time spent on each step of the greeting sequence
const EASE = 0.085; // rAF interpolation factor (higher = snappier)

const ZONE = { LEFT: "left", CENTER: "center", RIGHT: "right" };

const MESSAGES = {
  idle: "",
  left: "Anyone here on the left?",
  right: "Anyone here on the right?",
  center: ["Hey, it's you!", "Hiiii!", "Check out the portfolio"],
};

export default function HeroPage() {
  const containerRef = useRef(null);
  const charRef = useRef(null);

  const [zone, setZone] = useState(null); // 'left' | 'center' | 'right' | null
  const [centerPhase, setCenterPhase] = useState(0); // 0 = not in center, 1..3 = greeting steps
  const [isMobile, setIsMobile] = useState(false);

  // Mutable interaction state kept out of React so pointer-move never triggers a re-render by itself.
  const zoneRef = useRef(null);
  const holdTimerRef = useRef(null);
  const phaseTimerRef = useRef(null);
  const targetTiltRef = useRef(0); // -1 (left) .. 1 (right)
  const currentTiltRef = useRef(0);
  const targetLiftRef = useRef(0); // 0..1 excitement amount
  const currentLiftRef = useRef(0);
  const rafRef = useRef(null);

  const clearTimers = () => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    holdTimerRef.current = null;
    phaseTimerRef.current = null;
  };

  const goIdle = useCallback(() => {
    zoneRef.current = null;
    setZone(null);
    setCenterPhase(0);
    targetTiltRef.current = 0;
    targetLiftRef.current = 0;
  }, []);

  const enterLeft = useCallback(() => {
    clearTimers();
    zoneRef.current = ZONE.LEFT;
    setZone(ZONE.LEFT);
    setCenterPhase(0);
    targetTiltRef.current = -1;
    targetLiftRef.current = 0;
    holdTimerRef.current = setTimeout(() => {
      if (zoneRef.current === ZONE.LEFT) goIdle();
    }, SIDE_HOLD_MS);
  }, [goIdle]);

  const enterRight = useCallback(() => {
    clearTimers();
    zoneRef.current = ZONE.RIGHT;
    setZone(ZONE.RIGHT);
    setCenterPhase(0);
    targetTiltRef.current = 1;
    targetLiftRef.current = 0;
    holdTimerRef.current = setTimeout(() => {
      if (zoneRef.current === ZONE.RIGHT) goIdle();
    }, SIDE_HOLD_MS);
  }, [goIdle]);

  const enterCenter = useCallback(() => {
    clearTimers();
    zoneRef.current = ZONE.CENTER;
    setZone(ZONE.CENTER);
    targetTiltRef.current = 0;
    targetLiftRef.current = 1;

    let phase = 1;
    setCenterPhase(phase);
    const advance = () => {
      phase += 1;
      if (phase > 3) return; // hold on the final "pointing at portfolio" beat
      setCenterPhase(phase);
      phaseTimerRef.current = setTimeout(advance, CENTER_STEP_MS);
    };
    phaseTimerRef.current = setTimeout(advance, CENTER_STEP_MS);
  }, []);

  const handlePointerMove = useCallback(
    (e) => {
      if (isMobile || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const third = rect.width / 3;
      const next = x < third ? ZONE.LEFT : x > third * 2 ? ZONE.RIGHT : ZONE.CENTER;
      if (next === zoneRef.current) return;
      if (next === ZONE.LEFT) enterLeft();
      else if (next === ZONE.RIGHT) enterRight();
      else enterCenter();
    },
    [isMobile, enterLeft, enterRight, enterCenter]
  );

  const handlePointerLeave = useCallback(() => {
    if (isMobile) return;
    clearTimers();
    goIdle();
  }, [isMobile, goIdle]);

  // Detect mobile layout and auto-play the greeting once there.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const t = setTimeout(() => enterCenter(), 700);
    return () => clearTimeout(t);
  }, [isMobile, enterCenter]);

  // Single rAF loop drives the character's transform directly — no per-frame React state.
  useEffect(() => {
    const tick = () => {
      currentTiltRef.current += (targetTiltRef.current - currentTiltRef.current) * EASE;
      currentLiftRef.current += (targetLiftRef.current - currentLiftRef.current) * EASE;
      const bob = Math.sin(performance.now() / 1200) * 3;
      if (charRef.current) {
        const tilt = currentTiltRef.current;
        const lift = currentLiftRef.current;
        charRef.current.style.transform = `translate(${tilt * 16}px, ${bob - lift * 12}px) scale(${1 + lift * 0.045}) rotate(${tilt * 5}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => () => clearTimers(), []);

  const bubbleText =
    zone === ZONE.LEFT
      ? MESSAGES.left
      : zone === ZONE.RIGHT
      ? MESSAGES.right
      : zone === ZONE.CENTER
      ? MESSAGES.center[Math.max(0, centerPhase - 1)] ?? ""
      : "";

  const showWave = zone === ZONE.CENTER && centerPhase >= 2;
  const showPoint = zone === ZONE.CENTER && centerPhase >= 3;
  const showSparkle = zone === ZONE.CENTER && centerPhase >= 1;

  return (
    <main
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 50% 38%, #F7F3EB 0%, #F7F3EB 32%, #E9E0D4 52%, #E9785B 72%, #74121B 100%)",
      }}
    >
      {/* Nav */}
      <header className="relative z-20 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <span className="text-sm font-semibold tracking-[0.25em] text-burgundy uppercase">Sujata Khedekar</span>
        <nav className="hidden gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy/70 sm:flex">
          <a href="/#projects" className="transition hover:text-burgundy">Work</a>
          <a href="/services-consulting" className="transition hover:text-burgundy">Services</a>
          <a href="/#contact" className="transition hover:text-burgundy">Contact</a>
        </nav>
      </header>

      {/* Left note */}
      <div className="pointer-events-none absolute left-6 top-1/2 z-20 hidden max-w-[220px] -translate-y-1/2 sm:left-10 md:block">
        <p className="font-serif text-2xl italic leading-tight text-burgundy" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
          I&rsquo;m Sujata Khedekar
          <br />
          Web Developer
        </p>
        <div className="mt-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
          </span>
          Move cursor to call me!
          <MousePointer2 className="h-3.5 w-3.5 text-coral" strokeWidth={2.2} />
        </div>
      </div>

      {/* Character + laptop composition */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-16 pt-24 sm:pt-16">
        {/* Contextual message bubble */}
        <div className="mb-5 flex h-8 items-center justify-center sm:mb-7">
          <p
            key={bubbleText}
            className="animate-[fadeSlide_.45s_ease] rounded-full bg-white/70 px-5 py-1.5 text-xs font-medium tracking-wide text-burgundy shadow-[0_4px_18px_rgba(122,47,61,0.12)] backdrop-blur-sm sm:text-sm"
            style={{ opacity: bubbleText ? 1 : 0, transition: "opacity .35s ease" }}
          >
            {bubbleText || " "}
          </p>
        </div>

        <div className="relative w-full max-w-[760px]">
          {/* soft glow behind character */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(247,243,235,0.95) 0%, rgba(247,243,235,0) 70%)" }}
          />

          <div ref={charRef} className="relative mx-auto w-[88%] sm:w-[72%]">
            {/* character at her laptop, headset on — the normal working state */}
            <img
              src="/assets/hero/working.png"
              alt="Sujata Khedekar working at her laptop"
              className="relative z-10 w-full select-none drop-shadow-[0_25px_45px_rgba(116,18,27,0.25)]"
              draggable={false}
            />

            {/* excitement sparkle */}
            <Sparkles
              className="absolute right-[6%] top-[2%] z-20 h-7 w-7 text-beige transition-all duration-500 sm:h-9 sm:w-9"
              style={{ opacity: showSparkle ? 1 : 0, transform: showSparkle ? "scale(1) rotate(0deg)" : "scale(.4) rotate(-20deg)" }}
              strokeWidth={1.75}
            />

            {/* wave */}
            <div
              className="absolute right-[2%] top-[22%] z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 shadow-md transition-all duration-500 sm:h-12 sm:w-12"
              style={{
                opacity: showWave && !showPoint ? 1 : 0,
                transform: showWave ? "translateY(0) scale(1) rotate(0deg)" : "translateY(10px) scale(.6) rotate(-15deg)",
              }}
            >
              <Hand className="h-5 w-5 -rotate-12 text-coral sm:h-6 sm:w-6" strokeWidth={2} />
            </div>
          </div>

          {/* point-down cue */}
          <div
            className="relative z-20 mx-auto mt-4 flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy transition-all duration-500 sm:text-sm"
            style={{ opacity: showPoint ? 1 : 0, transform: showPoint ? "translateY(0)" : "translateY(-8px)" }}
          >
            <ArrowDown className="h-4 w-4 animate-bounce text-coral" strokeWidth={2.4} />
            <a href="/#projects" className="hover:text-burgundy">
              Portfolio below
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
