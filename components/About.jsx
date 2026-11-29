import { ArrowRight } from "lucide-react";
import { aboutParagraph, EMAIL } from "@/lib/data";

const ABOUT_TITLE_WORDS = "I build digital experiences that help ideas".split(" ");

export default function About() {
  return (
    <section id="about" className="about-intro relative w-full overflow-hidden px-5 py-10 sm:px-8 sm:py-24 md:px-10 md:py-10">
      <div className="about-intro__content relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="about-intro__eyebrow" data-fade="true" data-y="16">Who I am</p>
        <h2 className="about-intro__title max-w-7xl" id="animated-text" data-fade="true" data-y="28" data-delay="0.08">
          {ABOUT_TITLE_WORDS.map((word, i) => (
            <span className="char-reveal" key={i}>
              {word}&nbsp;
            </span>
          ))}
          <span className="char-reveal about-intro__title-accent">grow.</span>
        </h2>
        <p className="about-intro__copy" data-fade="true" data-y="20" data-delay="0.16">
          {aboutParagraph}
        </p>
        <div className="about-intro__actions" data-fade="true" data-y="16" data-delay="0.22">
          <a href="#projects" className="about-intro__button" data-magnetic>
            <span data-magnetic-text>Explore my work <ArrowRight size={16} aria-hidden="true" /></span>
          </a>
          <a className="about-intro__contact" href={`mailto:${EMAIL}`}>Let&apos;s talk</a>
        </div>

        <div className="about-feature" data-fade="true" data-y="24" data-delay="0.28">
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
    </section>
  );
}
