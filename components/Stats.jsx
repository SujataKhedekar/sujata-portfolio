import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section
      id="stats"
      className="bg-white w-full px-5 sm:px-8 md:px-10 py-14 sm:py-20 md:py-24 relative z-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10 sm:gap-14">
       

        <div className="stats-heading uppercase " data-fade="true" data-y="20" data-delay="0.06">
          <h2>Real results, <span>not just deliverables.</span></h2>
          <p>Selected milestones from the work I do with ambitious teams.</p>
        </div>

        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`stat-tile stat-tile--${i + 1} group flex flex-col items-center justify-center text-center p-8 sm:p-9 md:p-10 transition-transform duration-300`}
              aria-label={`${s.count}${s.suffix} ${s.label}`}
              data-spotlight
              data-tilt="3.5"
              data-fade="true"
              data-y="30"
              data-delay={(0.05 + i * 0.07).toFixed(2)}
            >
              <span className="stat-value font-black leading-none text-[clamp(4rem,8vw,7.25rem)]">
                <span className="stat-num tabular-nums" data-count={s.count}>
                  0
                </span>
                <span className="stat-suffix">{s.suffix}</span>
              </span>
              <span className="stat-label font-semibold text-sm sm:text-base">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
