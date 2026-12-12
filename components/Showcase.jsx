import { ArrowUpRight } from "lucide-react";
import { EMAIL } from "@/lib/data";

const FOCUS = ["Web development", "AI-assisted workflows", "SEO & growth"];
// Six words over three styles, so the pattern repeats cleanly across the loop.
const TICKER = ["Design", "Develop", "Deploy", "Launch", "AI-powered", "SEO-ready"];
const TICKER_STYLES = ["solid", "outline", "italic"];
const ROTATING = ["craft", "care", "detail", "logic"];

export default function Showcase() {
  return (
    <section id="showcase" className="showcase relative w-full overflow-hidden" data-curve-top>
      {/* Top corners curve in as this section scrolls up over the burgundy section above */}
      <span className="section-corner section-corner--left" aria-hidden="true" />
      <span className="section-corner section-corner--right" aria-hidden="true" />

      <div className="showcase__inner">
        <div className="showcase__copy" data-fade="true" data-y="24">
          <div className="showcase__head">
            <p className="showcase__eyebrow">Behind the screen</p>
            <h2 className="showcase__title">
              <span className="showcase__line">Where code</span>{" "}
              <span className="showcase__line">
                meets{" "}
                <span className="showcase__rotator" aria-hidden="true">
                  {ROTATING.map((word, i) => (
                    <span key={word} className="showcase__outline" style={{ "--i": i }}>
                      {word}
                    </span>
                  ))}
                </span>
                <span className="sr-only">craft</span>
              </span>{" "}
              <span className="showcase__line">
                <em>&amp; AI.</em>
              </span>
            </h2>
          </div>
          <div className="showcase__details">
          <p className="showcase__text">
            Every build blends hand-written code with smart, AI-assisted tooling, so ideas move from sketch to live
            site faster, without cutting corners.
          </p>
          <ol className="showcase__list">
            {FOCUS.map((item, i) => (
              <li key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
          <a className="showcase__cta" href={`mailto:${EMAIL}`} data-magnetic>
            <span data-magnetic-text>
              Start a project <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>
          </div>
        </div>

        <div className="about-feature showcase__media" data-fade="true" data-y="24" data-delay="0.12">
          <div className="about-feature__image" data-scroll-parallax="48" data-tilt="5">
            <video
              className="about-feature__video"
              src="/assets/sujata.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </div>
          <span className="about-feature__note about-feature__note--left" data-scroll-parallax="24">Thoughtful by design</span>
          <span className="about-feature__note about-feature__note--right" data-scroll-parallax="34">Built to perform ✳</span>
        </div>
      </div>

      {/* Ticker: two copies so the loop is seamless; styles cycle solid / outline / italic */}
      <div className="showcase-ticker" aria-hidden="true">
        <div className="showcase-ticker__track">
          {[0, 1].map((copy) => (
            <span className="showcase-ticker__group" key={copy}>
              {TICKER.map((word, i) => (
                <span key={`${copy}-${word}`} className="showcase-ticker__item">
                  <span className={`showcase-ticker__word is-${TICKER_STYLES[i % TICKER_STYLES.length]}`}>{word}</span>
                  <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
