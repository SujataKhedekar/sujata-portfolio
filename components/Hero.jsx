import { EMAIL } from "@/lib/data";
import KineticNavigation from "@/components/ui/KineticNavigation";

export default function Hero() {
  return (
    <section id="hero" className="h-screen flex flex-col relative w-full overflow-hidden bg-[#F4D35E] ">

      {/* Sparkle accents */}
      <svg className="hero-sparkle absolute top-[16%] left-[6%] w-7 h-7 md:w-9 md:h-9 z-10 pointer-events-none" viewBox="0 0 24 24" fill="#FFB703" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>
      <svg className="hero-sparkle hero-sparkle--b absolute top-[30%] right-[9%] w-5 h-5 md:w-6 md:h-6 z-10 pointer-events-none hidden sm:block" viewBox="0 0 24 24" fill="#FB8500" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>
      <svg className="hero-sparkle hero-sparkle--c absolute bottom-[26%] left-[10%] w-6 h-6 z-10 pointer-events-none hidden md:block" viewBox="0 0 24 24" fill="#FB8500" aria-hidden="true">
        <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12C8 10 11 7 12 0Z" />
      </svg>

      {/* Rotating seal badge */}
      <div
        className="absolute right-[4%] top-1/2 -translate-y-1/2 z-20 hidden lg:flex items-center justify-center w-[136px] h-[136px]"
        data-fade="true"
        data-y="0"
        data-delay="0.7"
      >
        <svg viewBox="0 0 136 136" className="hero-badge absolute inset-0 w-full h-full">
          <defs>
            <path id="heroSealPath" d="M68,68 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" fill="none" />
          </defs>
          <text fill="#FF712F" fontSize="11" fontWeight="700" letterSpacing="2.4">
            <textPath href="#heroSealPath" startOffset="0">DESIGN ✦ DEVELOP ✦ INNOVATE ✦ FULL-STACK DEV ✦ </textPath>
          </text>
        </svg>
        <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-orange text-white shadow-[0_10px_24px_-8px_rgba(251,133,0,0.7)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M17 7H8M17 7v9" />
          </svg>
        </span>
      </div>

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
        className="mt-20 sm:mt-24 md:mt-28 w-full overflow-hidden z-20 flex-grow-0 text-center"
        data-fade="true"
        data-y="40"
        data-delay="0.15"
      >
        <h1 className="text-white font-black uppercase tracking-tight leading-none whitespace-nowrap text-[13vw] sm:text-[14vw] md:text-[12vw] lg:text-[14.8vw] drop-shadow-[0_10px_10px_rgba(2,48,71,0.15)]">
          Hi, i&apos;m sujata
        </h1>
      </div>

      <div
        className="absolute left-0 right-0 mx-auto z-10 w-[420px] md:w-[440px] lg:w-[520px] bottom-0 top-auto"
        id="magnet-wrapper"
        data-fade="true"
        data-y="30"
        data-delay="0.6"
      >
        <img
          src="/assets/sujata.png"
          alt="Sujata Khedekar, Full Stack Developer"
          className="w-full h-auto object-contain hero-portrait origin-bottom"
        />
      </div>

      <div className="hero-bottom-actions flex justify-between items-center pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20 mt-auto w-full max-w-[96%] mx-auto">
        <p
          className="text-white font-bold uppercase tracking-wide leading-relaxed max-w-[420px] sm:max-w-[320px] md:max-w-[680px] text-[clamp(0.85rem,1.2vw,1.5rem)] text-left"
          data-fade="true"
          data-y="20"
          data-delay="0.35"
        >
          I TURN IDEAS INTO DIGITAL EXPERIENCES.  <br />  <span className="normal-case font-normal text-[clamp(0.85rem,1.2vw,1.2rem)]  ">I'm a Full Stack Developer passionate about turning creative ideas into powerful digital experiences. I blend clean code, thoughtful design and modern technologies to build websites and applications that look stunning, perform seamlessly and make an impact.  </span>  </p>
        <div data-fade="true" data-y="20" data-delay="0.5">
          <a
            href={`mailto:${EMAIL}`}
            data-magnetic
            className="bg-[#E19AF4] border-2 rounded-full text-white font-bold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base inline-block text-center hover:bg-deepspace transition-colors"
          >
            <span data-magnetic-text className="inline-block">
              LET'S BUILD
            </span>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 pointer-events-none"
        data-fade="true"
        data-delay="1"
        data-y="0"
      >
        <span className="text-[#ffffff] text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <span className="scroll-cue" />
      </div>
    </section>
  );
}
