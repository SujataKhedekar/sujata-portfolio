import { ArrowRight } from "lucide-react";
import { aboutMore, aboutParagraph, aboutPrinciples, EMAIL, stats } from "@/lib/data";

const ABOUT_TITLE_WORDS = "I build digital experiences that help ideas".split(" ");

export default function About() {
  return (
    <section id="about" className="about-intro relative w-full overflow-hidden px-5 py-10 sm:px-8 sm:py-24 md:px-10 md:py-10" data-curve-top>
      {/* Top corners curve in as this section scrolls up over the banner */}
      <span className="section-corner section-corner--left" aria-hidden="true" />
      <span className="section-corner section-corner--right" aria-hidden="true" />
      <div className="about-intro__content relative z-10 mx-auto">
        <div className="about-intro__head">
          <p className="about-intro__eyebrow" data-fade="true" data-y="16">Who I am</p>
          <h2 className="about-intro__title" id="animated-text" data-fade="true" data-y="28" data-delay="0.08">
            {ABOUT_TITLE_WORDS.map((word, i) => (
              <span className={`char-reveal${word === "digital" ? " about-intro__title-outline" : ""}`} key={i}>
                {word}&nbsp;
              </span>
            ))}
            <span className="char-reveal about-intro__title-accent">
              grow.
              <svg className="about-swash" data-draw viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 20 C 60 6, 120 4, 170 12 S 260 24, 296 8" pathLength="100" />
              </svg>
            </span>
          </h2>
        </div>

        <div className="about-intro__body">
          <div className="about-intro__aside">
            <p className="about-intro__copy" data-fade="true" data-y="20" data-delay="0.16">
              {aboutParagraph}
            </p>
            <p className="about-intro__more" data-fade="true" data-y="20" data-delay="0.2">
              {aboutMore}
            </p>

            <div className="about-intro__actions" data-fade="true" data-y="16" data-delay="0.28">
              <a href="#projects" className="about-intro__button" data-magnetic>
                <span data-magnetic-text>Explore my work <ArrowRight size={16} aria-hidden="true" /></span>
              </a>
              <a className="about-intro__contact" href={`mailto:${EMAIL}`}>Let&apos;s talk</a>
            </div>
            <p className="about-intro__status" data-fade="true" data-y="12" data-delay="0.32">
              <span className="about-intro__status-dot" aria-hidden="true" />
              Available for freelance opportunities and full-time roles.
            </p>
          </div>

          {/* Bento stats: one tall feature tile, two small, one wide */}
          <ul className="about-stats">
            {stats.map((s, i) => (
              <li
                key={s.label}
                className={`about-stat about-stat--${i + 1}`}
                data-tilt="3"
                data-fade="true"
                data-y="24"
                data-delay={(0.1 + i * 0.07).toFixed(2)}
              >
                <span className="about-stat__index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="about-stat__value">
                  <span className="stat-num tabular-nums" data-count={s.count}>0</span>
                  <span className="about-stat__suffix">{s.suffix}</span>
                </span>
                <span className="about-stat__meta">
                  <span className="about-stat__label">{s.label}</span>
                  <span className="about-stat__note">{s.note}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* Principles: full-width row of three under both columns */}
          <ol className="about-principles" data-fade="true" data-y="20" data-delay="0.24">
            {aboutPrinciples.map((item) => (
              <li key={item.num} className="about-principle">
                <span className="about-principle__num">{item.num}</span>
                <span className="about-principle__text">
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
