import { EMAIL } from "@/lib/data";
import KineticNavigation from "@/components/ui/KineticNavigation";
import HeroCharacter from "@/components/HeroCharacter";

export default function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col relative w-full overflow-hidden bg-beige ">

      {/* Sparkle accents */}
      <svg className="hero-sparkle hero-sparkle--a absolute top-[16%] left-[6%] w-7 h-7 md:w-9 md:h-9 z-10 pointer-events-none" viewBox="0 0 24 24" fill="#E9785B" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>
      <svg className="hero-sparkle hero-sparkle--b absolute top-[30%] right-[9%] w-5 h-5 md:w-6 md:h-6 z-10 pointer-events-none hidden sm:block" viewBox="0 0 24 24" fill="#E9785B" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>
      <svg className="hero-sparkle hero-sparkle--c absolute top-[42%] left-[26%] w-6 h-6 z-10 pointer-events-none hidden md:block" viewBox="0 0 24 24" fill="#E9785B" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>


      {/* Floating status tag */}
      {/* <div
        className="hero-tag absolute left-[5%] top-[34%] z-20 hidden md:inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-md border border-deepspace/10 px-4 py-2"
        data-fade="true"
        data-y="0"
        data-delay="0.8"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange" />
        </span>
        <span className="text-deepspace font-bold uppercase tracking-widest text-[11px]">Available for freelance</span>
      </div> */}

      <KineticNavigation />

      <div
        className="hero-title mt-20 sm:mt-24 md:mt-28 w-full overflow-hidden z-20 flex-grow-0 text-center"
        data-fade="true"
        data-y="40"
        data-delay="0.15"
      >
        <h1 className="text-white font-black uppercase tracking-tight leading-none whitespace-nowrap text-[13vw] sm:text-[12vw] md:text-[10vw] lg:text-[clamp(4.5rem,9.5vw,10rem)] drop-shadow-[0_10px_10px_rgba(32,39,34,0.15)]">
          Hi, i&apos;m sujata
        </h1>
      </div>

      <div
        className="absolute left-0 right-0 mx-auto md:right-[4%] md:left-auto md:mx-0 z-10 w-[420px] md:w-[48%] lg:w-[44%] md:max-w-[600px] bottom-0 top-auto"
        id="magnet-wrapper"
        data-fade="true"
        data-y="30"
        data-delay="0.6"
      >
        <HeroCharacter />
      </div>

      <div className="hero-bottom-actions flex justify-between items-center md:flex-col md:items-start md:justify-end md:gap-6 pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20 mt-auto w-full max-w-[96%] md:w-[46%] md:max-w-none mx-auto md:ml-[2%]">
        <p
          className="text-white font-bold uppercase tracking-wide leading-relaxed max-w-[420px] sm:max-w-[320px] md:max-w-[680px] text-[clamp(0.85rem,1.2vw,1.5rem)] text-left"
          data-fade="true"
          data-y="20"
          data-delay="0.35"
        >
          I TURN IDEAS INTO DIGITAL EXPERIENCES.  <br />  <span className="normal-case font-normal text-[clamp(0.85rem,1.2vw,1.2rem)]  ">I'm a Full Stack Developer passionate about turning creative ideas into powerful digital experiences. I blend clean code, thoughtful design and modern technologies to build websites and applications that look stunning, perform seamlessly and make an impact.  </span>  </p>
        <div className="hero-cta-row" data-fade="true" data-y="20" data-delay="0.5">
          <a
            href={`mailto:${EMAIL}`}
            data-magnetic
            className="bg-beige border-2 rounded-full text-white font-bold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base inline-block text-center hover:bg-deepspace transition-colors"
          >
            <span data-magnetic-text className="inline-block">
              LET'S BUILD
            </span>
          </a>
          {/* Rotating seal badge, travels with the CTA */}
          <a
            href="#projects"
            aria-label="View my work"
            title="View my work"
            className="hero-seal relative z-20 hidden lg:flex items-center justify-center w-[124px] h-[124px] shrink-0"
          >
            <svg viewBox="0 0 136 136" className="hero-badge absolute inset-0 w-full h-full">
              <defs>
                <path id="heroSealPath" d="M68,68 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" fill="none" />
              </defs>
              <text fill="#E9785B" fontSize="11" fontWeight="700" letterSpacing="1.9">
                <textPath href="#heroSealPath" startOffset="0">DESIGN ✦ DEVELOP ✦ INNOVATE ✦ BUILD ✦ </textPath>
              </text>
            </svg>
            <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-coral text-charcoal shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="hero-scroll absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none"
        data-fade="true"
        data-delay="1"
        data-y="0"
      >
        <span className="text-ivory text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <span className="scroll-cue" />
      </div>
    </section>
  );
}
