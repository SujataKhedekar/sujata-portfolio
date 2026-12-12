"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";

const CODE = `<section class="hero">
  <h1>Hi, I'm Sujata</h1>
</section>
.hero { display: grid; }`;

// Order matches the cards rendered below; higher = drifts more with the cursor.
const CARD_DEPTHS = [1.4, 1.7, 2.1];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function HeroCharacter() {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const glowRef = useRef(null);
  const sheenRef = useRef(null);
  const cardRefs = useRef([]);
  const codeRef = useRef(null);
  const suggestRef = useRef(null);
  const seoNumRef = useRef(null);
  const seoLineRef = useRef(null);
  const seoAreaRef = useRef(null);
  const seoDotRef = useRef(null);
  const pausedRef = useRef(false);

  // Pause JS loops and CSS animations while the hero is scrolled out of view.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const io = new IntersectionObserver(([entry]) => {
      pausedRef.current = !entry.isIntersecting;
      stage.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  // Cursor parallax + proximity glow. Writes styles directly; no React state per pointer move.
  useEffect(() => {
    const tilt = tiltRef.current;
    const hero = tilt?.closest("section");
    if (!tilt || !hero) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const target = { x: 0, y: 0, near: 0 };
    const cur = { x: 0, y: 0, near: 0 };
    let raf = 0;

    const render = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      cur.near += (target.near - cur.near) * 0.08;

      tilt.style.transform = `translate3d(${cur.x * 10}px, ${cur.y * 6}px, 0) rotateY(${cur.x * 5}deg) rotateX(${-cur.y * 3.5}deg)`;
      if (glowRef.current) glowRef.current.style.opacity = cur.near.toFixed(3);
      if (sheenRef.current) {
        sheenRef.current.style.opacity = (cur.near * 0.55).toFixed(3);
        sheenRef.current.style.backgroundPosition = `${50 - cur.x * 45}% 0`;
      }
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const d = CARD_DEPTHS[i] ?? 1.5;
        card.style.transform = `translate3d(${cur.x * d * 12}px, ${cur.y * d * 8}px, 0)`;
      });

      const settled =
        Math.abs(target.x - cur.x) < 0.001 &&
        Math.abs(target.y - cur.y) < 0.001 &&
        Math.abs(target.near - cur.near) < 0.001;
      raf = settled ? 0 : requestAnimationFrame(render);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = hero.getBoundingClientRect();
      target.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      target.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      const t = tilt.parentElement.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - (t.left + t.width / 2), e.clientY - (t.top + t.height / 2));
      target.near = clamp(1 - dist / (t.width * 0.95), 0, 1);
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      target.near = 0;
      kick();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // AI code assistant: type the code, offer a ghost suggestion, accept it, repeat.
  useEffect(() => {
    const el = codeRef.current;
    const suggest = suggestRef.current;
    if (!el || !suggest) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = CODE;
      suggest.classList.add("is-accepted");
      return;
    }
    let i = 0;
    let timer = 0;
    const later = (fn, ms) => {
      timer = setTimeout(fn, ms);
    };
    const restart = () => {
      i = 0;
      el.textContent = "";
      suggest.classList.remove("is-ghost", "is-accepted");
      step();
    };
    const step = () => {
      if (pausedRef.current) return later(step, 600);
      i += 1;
      el.textContent = CODE.slice(0, i);
      if (i >= CODE.length) {
        later(() => {
          suggest.classList.add("is-ghost");
          later(() => {
            suggest.classList.remove("is-ghost");
            suggest.classList.add("is-accepted");
            later(restart, 2200);
          }, 1500);
        }, 500);
        return;
      }
      later(step, CODE[i - 1] === "\n" ? 380 : 40 + Math.random() * 70);
    };
    later(step, 1600);
    return () => clearTimeout(timer);
  }, []);

  // SEO card: count up to +128% while the trend line draws, hold, fade, repeat.
  useEffect(() => {
    const num = seoNumRef.current;
    const line = seoLineRef.current;
    const area = seoAreaRef.current;
    const dot = seoDotRef.current;
    if (!num || !line || !area || !dot) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      num.textContent = "+128%";
      line.style.strokeDashoffset = "0";
      area.style.opacity = "1";
      dot.style.opacity = "1";
      return;
    }
    const CYCLE = 6500;
    const GROW = 1800;
    const FADE = 450;
    const start = performance.now() + 1900;
    let shown = -1;
    let raf = 0;
    const frame = (now) => {
      if (!pausedRef.current && now >= start) {
        const t = (now - start) % CYCLE;
        const p = easeOutCubic(clamp(t / GROW, 0, 1));
        const value = Math.round(128 * p);
        if (value !== shown) {
          num.textContent = `+${value}%`;
          shown = value;
        }
        const fade = t > CYCLE - FADE ? (CYCLE - t) / FADE : 1;
        line.style.strokeDashoffset = (100 * (1 - p)).toFixed(2);
        line.style.opacity = fade.toFixed(2);
        area.style.opacity = (p * fade).toFixed(2);
        dot.style.opacity = p >= 0.999 ? fade.toFixed(2) : "0";
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const setCard = (i) => (el) => {
    cardRefs.current[i] = el;
  };

  return (
    <div ref={stageRef} className="hero-stage">
      <div ref={tiltRef} className="hero-tilt relative">
        <div ref={glowRef} className="hero-char-glow" aria-hidden="true" />

        <img
          src="/assets/sujata-working.png"
          alt="Sujata Khedekar, Full Stack Developer, working at her laptop"
          className="relative w-full h-auto object-contain hero-portrait origin-bottom"
        />

        {/* light from the screen falling on her, flickering as if content is changing */}
        <div className="hero-screen-light" aria-hidden="true" />
        {/* specular sheen on the laptop lid, follows the cursor */}
        <div ref={sheenRef} className="hero-lid-sheen" aria-hidden="true" />

        {/* AI chatbot */}
        <div ref={setCard(0)} className="hero-float-slot hidden lg:block left-[-20%] top-[4%]" style={{ "--in-delay": "1.2s" }} aria-hidden="true">
          <div className="hero-float" style={{ "--float-dur": "7s", "--float-delay": "-2s" }}>
            <div className="hero-card hero-card-light w-[172px]">
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-burgundy to-coral text-[6.5px] font-bold text-ivory">AI</span>
                <span className="text-[9px] font-bold text-burgundy">AI Assistant</span>
                <span className="ml-auto flex items-center gap-1 text-[7.5px] font-semibold text-burgundy">
                  <i className="block h-1.5 w-1.5 rounded-full bg-burgundy" />online
                </span>
              </div>
              <div className="mt-2 flex flex-col gap-1.5">
                <p className="hero-chat-user self-end rounded-xl rounded-br-sm bg-ivory px-2 py-1 text-[8.5px] font-medium text-burgundy">Can you build my portfolio?</p>
                <div className="relative min-h-[20px]">
                  <span className="hero-chat-typing absolute left-0 top-0 flex gap-[3px] rounded-xl rounded-bl-sm bg-burgundy/10 px-2 py-1.5">
                    <i /><i /><i />
                  </span>
                  <p className="hero-chat-bot w-fit rounded-xl rounded-bl-sm bg-burgundy/10 px-2 py-1 text-[8.5px] font-medium text-burgundy">Sure! Fast, responsive and SEO-ready.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI code assistant */}
        <div ref={setCard(1)} className="hero-float-slot hidden md:block left-[-8%] lg:left-[-18%] top-[46%] lg:top-[40%]" style={{ "--in-delay": "1.4s" }} aria-hidden="true">
          <div className="hero-float" style={{ "--float-dur": "6.5s", "--float-delay": "-1s" }}>
            <div className="hero-card hero-card-code w-[140px] lg:w-[192px]">
              <div className="mb-2 flex items-center gap-1">
                <i className="hero-dot bg-coral" />
                <i className="hero-dot bg-beige" />
                <i className="hero-dot bg-coral" />
                <span className="ml-auto flex items-center gap-1 rounded-full bg-ivory/12 px-1.5 py-[2px] text-[7px] font-bold uppercase tracking-[0.12em] text-ivory">
                  <Sparkles className="h-2 w-2" strokeWidth={2.4} />AI Assist
                </span>
              </div>
              <pre className="hero-code">
                <code ref={codeRef} />
                <span className="hero-caret" />
              </pre>
              <div ref={suggestRef} className="hero-suggest">
                <span>.hero:hover {"{"} scale: 1.02 {"}"}</span>
                <kbd>Tab</kbd>
              </div>
            </div>
          </div>
        </div>

        {/* SEO analytics */}
        <div ref={setCard(2)} className="hero-float-slot hidden md:block right-0 top-[30%]" style={{ "--in-delay": "1.6s" }} aria-hidden="true">
          <div className="hero-float" style={{ "--float-dur": "7.5s", "--float-delay": "-3s" }}>
            <div className="hero-card hero-card-light w-[124px] lg:w-[146px]">
              <div className="flex items-center justify-between">
                <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-[0.14em] text-burgundy/60">SEO</span>
                <span className="text-[7px] lg:text-[7.5px] font-semibold text-burgundy/45">Organic traffic</span>
              </div>
              <p ref={seoNumRef} className="mt-0.5 text-[15px] lg:text-[18px] font-black leading-none tracking-tight text-burgundy tabular-nums">+0%</p>
              <svg viewBox="0 0 100 40" className="mt-1.5 w-full overflow-visible" fill="none">
                <path ref={seoAreaRef} d="M0 34 L18 28 L34 30 L52 19 L70 21 L100 4 L100 40 L0 40 Z" fill="rgba(116,18,27,0.09)" style={{ opacity: 0 }} />
                <path ref={seoLineRef} d="M0 34 L18 28 L34 30 L52 19 L70 21 L100 4" pathLength="100" stroke="#74121B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} />
                <g ref={seoDotRef} style={{ opacity: 0 }}>
                  <circle cx="100" cy="4" r="5.5" className="hero-seo-ping" />
                  <circle cx="100" cy="4" r="2.6" fill="#74121B" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
