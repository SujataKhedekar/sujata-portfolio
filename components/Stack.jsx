"use client";

import { useState } from "react";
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
  // The last panel hovered or focused stays open; desktop only (CSS stacks them on smaller screens).
  const [active, setActive] = useState(0);

  return (
    <section id="work" className="stack-section px-5 sm:px-8 md:px-10 py-16 sm:py-24 md:py-28 w-full relative z-30">
      <div className="stack2-head mx-auto" data-fade="true" data-y="20">
        <div className="stack2-head__main">
          <p className="stack2-eyebrow">What I work with</p>
          <h2 className="stack-title stack2-title">
            My <span>stack</span>
          </h2>
        </div>
        <p className="stack2-intro">
          The tools behind thoughtful, reliable digital experiences.
          <span className="stack2-hint">Hover a panel to open it</span>
        </p>
      </div>

      <div className="stack2-panels mx-auto" id="stack-grid" data-fade="true" data-y="30" data-delay="0.1">
        {stackCards.map((card, i) => {
          const Icon = ICONS[card.icon];
          const isActive = i === active;
          return (
            <article
              key={card.num}
              className={`stack2-panel${isActive ? " is-active" : ""}`}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`${card.title}: ${card.desc}`}
            >
              {/* Collapsed strip: number, vertical title, icon */}
              <div className="stack2-collapsed" aria-hidden="true">
                <span className="stack2-num">{card.num}</span>
                <span className="stack2-vtitle">{card.title}</span>
                <Icon className="stack2-collapsed__icon" />
              </div>

              {/* Open panel */}
              <div className="stack2-open">
                <div className="stack2-open__top">
                  <span className="stack2-bignum">{card.num}</span>
                  <span className="stack2-icon">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>
                <div className="stack2-open__body">
                  <h3 className="stack2-name">{card.title}</h3>
                  <p className="stack2-desc">{card.desc}</p>
                  <ul className="stack2-pills">
                    {card.pills.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <span className="stack2-ghost" aria-hidden="true">{card.num}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
