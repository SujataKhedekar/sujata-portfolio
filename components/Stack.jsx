import { LayoutDashboard, Server, ShoppingBag, Gauge, Sparkles } from "lucide-react";
import { stackCards } from "@/lib/data";

const ICONS = {
  "layout-dashboard": LayoutDashboard,
  server: Server,
  "shopping-bag": ShoppingBag,
  gauge: Gauge,
  sparkles: Sparkles,
};

export default function Stack() {
  return (
    <section
      id="work"
      className="stack-section px-5 sm:px-8 md:px-10 py-16 sm:py-24 md:py-28 w-full relative z-30"
    >
      <div className="stack-heading flex flex-col items-center gap-3 mb-10 sm:mb-16" data-fade="true" data-y="20">
        <div className="flex items-center gap-3">
          <span className="stack-rule" />
          <p className="stack-eyebrow font-bold tracking-[0.3em] uppercase text-xs sm:text-sm">
            What I Work With
          </p>
          <span className="stack-rule" />
        </div>
        <h2 className="stack-title font-black text-center leading-none w-full">
          My <span>stack</span>
        </h2>
        <p className="stack-intro">The tools behind thoughtful, reliable digital experiences.</p>
      </div>

      <div
        className="stack-grid mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 w-full pb-4"
        id="stack-grid"
      >
        {stackCards.map((card, i) => {
          const Icon = ICONS[card.icon];
          return (
            <article
              key={card.num}
              className="service-card"
              data-tilt
              data-spotlight
              data-accent={card.accent}
              data-fade="true"
              data-y="30"
              data-delay={(0.1 + i * 0.08).toFixed(2)}
            >
              <span className="service-ghost">{card.num}</span>
              <div className="service-card-top relative z-10">
                <div className="service-num" style={{ WebkitTextStroke: "2px #0C0C0C", color: card.accent }}>
                  {card.num}
                </div>
                <span className="service-icon">
                  <Icon className="w-5 h-5" />
                </span>
              </div>

              <div className="flex flex-col gap-4 relative z-10">
                <h3 className="service-title">{card.title}</h3>
                <p className="service-desc">{card.desc}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {card.pills.map((p) => (
                    <span key={p} className="tech-pill">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
