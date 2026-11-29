import Shot from "@/components/Shot";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 w-full relative z-40 pb-20 sm:pb-32 md:pb-5"
    >
      <div className="projects-inner pt-14 sm:pt-24 md:pt-24 px-5 sm:px-8 md:px-10">
        <header className="projects-heading mb-10 sm:mb-16" data-fade="true" data-y="30">
          <p className="projects-eyebrow">A portfolio shaped by different fields</p>
          <h2><span className="projects-heading-main">Industries</span><span className="projects-heading-sub">I’ve worked in</span></h2>
        </header>

        <div className="max-w-6xl mx-auto flex flex-col relative pb-8 md:pb-[20vh]" id="projects-container">
          {projects.map((p) => (
            <article key={p.num} className="project-card" data-accent={p.accent} data-color={p.color}>
              <div
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 w-full shrink-0"
                data-fade="true"
                data-y="18"
                data-delay={(0.08 + Number(p.num) * 0.05).toFixed(2)}
              >
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="font-black text-[clamp(2.5rem,6vw,80px)] leading-none project-card-num">
                    {p.num}
                  </span>
                  <div className="flex flex-col">
                    <span className="uppercase text-xs sm:text-sm tracking-wider font-semibold project-card-count">
                      {p.count}
                    </span>
                    <h3 className="text-sky font-medium text-xl sm:text-2xl md:text-3xl tracking-wide">
                      {p.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:gap-2.5 justify-start md:justify-end md:max-w-[55%]">
                  {p.pills.map((pill) =>
                    pill.href ? (
                      <a
                        key={pill.name}
                        href={pill.href}
                        target="_blank"
                        rel="noopener"
                        className={`live-btn live-btn--${p.color}`}
                      >
                        {pill.name}
                      </a>
                    ) : (
                      <span key={pill.name} className={`live-btn-static live-btn-static--${p.color}`}>
                        {pill.name}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div
                className="project-grid"
                data-fade="true"
                data-y="24"
                data-delay={(0.16 + Number(p.num) * 0.05).toFixed(2)}
              >
                {p.shots.map((s) => (
                  <Shot
                    key={s.site}
                    as="a"
                    className={`project-shot project-shot--${s.size}`}
                    site={s.site}
                    alt={`${p.title}: ${s.site}`}
                    href={s.site}
                    target="_blank"
                    rel="noopener"
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
