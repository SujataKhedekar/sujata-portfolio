import { Copy, Mail, Linkedin } from "lucide-react";
import { EMAIL } from "@/lib/data";
import NudgeFooterStage from "@/components/NudgeFooterStage";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-40 -mt-10 sm:-mt-12 md:-mt-14 w-full overflow-hidden rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-background pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12 flex flex-col"
    >
      {/* Ambient glow + grid backdrop */}
      <div className="footer-aurora pointer-events-none absolute left-1/2 top-[38%] z-0 h-[55vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]" />
      <div className="footer-bg-grid pointer-events-none absolute inset-0 z-0" />

      <div
        className="relative z-20 mx-auto mt-8 sm:mt-10 flex w-full max-w-6xl flex-col items-center gap-7 sm:gap-9 px-5 sm:px-8 md:px-10 text-center"
        data-fade="true"
        data-y="20"
      >
        {/* <div className="inline-flex items-center gap-3 rounded-full border border-bluegreen/30 bg-bluegreen/5 px-4 py-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bluegreen" />
          </span>
          <span className="font-bold uppercase tracking-widest text-xs text-white">Available for work</span>
          <span className="font-medium text-xs tabular-nums text-white/40" id="local-time">
            --:--:-- IST
          </span>
        </div> */}

        <NudgeFooterStage />

        <p className="max-w-7xl text-base md:text-lg font-light text-white/60">
          Available for freelance opportunities and full-time roles.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            data-magnetic
            className="group rounded-full bg-orange text-white font-bold uppercase tracking-widest px-8 md:px-10 py-4 hover:scale-105 transition-transform flex items-center gap-3 shadow-[0_0_30px_rgba(251,133,0,0.3)]"
          >
            <span data-magnetic-text className="inline-flex items-center gap-3">
              <Mail className="w-5 h-5" />
              Get In Touch
            </span>
          </a>

          <button
            type="button"
            id="copy-email"
            data-email={EMAIL}
            data-magnetic
            className="footer-glass-pill group flex items-center gap-3 rounded-full px-6 py-4 text-left"
          >
            <span data-magnetic-text className="inline-flex items-center gap-3">
              <span className="email-text font-bold uppercase tracking-tight text-sm md:text-base text-white/80 transition-colors group-hover:text-white">
                {EMAIL}
              </span>
              <span className="copy-hint shrink-0 flex items-center gap-1.5 text-white/50 font-bold uppercase tracking-widest text-[10px] border border-white/15 rounded-full px-3 py-1.5 transition-colors group-hover:border-orange group-hover:text-orange">
                <Copy className="w-3.5 h-3.5" />
                <span className="copy-label">Copy</span>
              </span>
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2" data-fade="true" data-y="16" data-delay="0.1">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              data-magnetic
              className="footer-glass-pill flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white/60"
            >
              <span data-magnetic-text className="flex items-center gap-2">
                <Icon className="w-4 h-4" />
                {label}
              </span>
            </a>
          ))}
        </div>

      </div>

      <div
        className="relative z-20 mt-16 sm:mt-20 flex w-full max-w-6xl mx-auto flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10 px-5 sm:px-8 md:px-10 pt-8"
        data-fade="true"
        data-y="18"
        data-delay="0.12"
      >
        <p className="order-2 md:order-1 text-xs font-medium tracking-wide text-white/40">
          &copy; 2026 Sujata Khedekar. All Rights Reserved.
        </p>

        <div className="footer-glass-pill order-1 md:order-2 flex items-center gap-2 rounded-full px-6 py-3 cursor-default">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/50">Crafted with</span>
          <span className="footer-heartbeat text-sm md:text-base text-orange">❤</span>
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/50">by</span>
          <span className="ml-1 text-xs md:text-sm font-black text-white">Sujata</span>
        </div>

      </div>

    </footer>
  );
}
