"use client";

import { useRef } from "react";

const stickers = [
  { className: "nudge-sticker nudge-sticker--design", label: "DESIGN", detail: "with purpose" },
  { className: "nudge-sticker nudge-sticker--code", label: "CODE", detail: "with care" },
  { className: "nudge-sticker nudge-sticker--launch", label: "LAUNCH", detail: "with confidence" },
  { className: "nudge-sticker nudge-sticker--orbit", label: "GOOD IDEAS", detail: "go places ↗" },
  { className: "nudge-sticker nudge-sticker--spark", label: "✳", detail: "" },
];

export default function NudgeFooterStage() {
  const stageRef = useRef(null);

  function nudgeArtwork(event) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    const { clientX, clientY } = event;

    stage.querySelectorAll("[data-nudge]").forEach((item) => {
      if (item.dataset.homeX === undefined) {
        const rect = item.getBoundingClientRect();
        item.dataset.homeX = String(rect.left + rect.width / 2 - stageRect.left);
        item.dataset.homeY = String(rect.top + rect.height / 2 - stageRect.top);
      }
      const dx = stageRect.left + Number(item.dataset.homeX) - clientX;
      const dy = stageRect.top + Number(item.dataset.homeY) - clientY;
      const distance = Math.hypot(dx, dy) || 1;
      const reach = 190;
      const strength = Math.max(0, (reach - distance) / reach);
      const push = strength * 12;
      const tilt = (dx / distance) * strength * 2.5;
      item.style.transform = `translate3d(${(dx / distance) * push}px, ${(dy / distance) * push}px, 0) rotate(${tilt}deg)`;
    });
  }

  function settleArtwork() {
    stageRef.current?.querySelectorAll("[data-nudge]").forEach((item) => {
      item.style.transform = "";
    });
  }

  return (
    <div className="nudge-stage">
      <div
        ref={stageRef}
        className="nudge-artwork"
        onPointerMove={nudgeArtwork}
        onPointerLeave={settleArtwork}
        aria-hidden="true"
      >
        {stickers.map(({ className, label, detail }) => (
          <div key={className} className={className} data-nudge>
            <span>{label}</span>
            {detail && <small>{detail}</small>}
          </div>
        ))}
      </div>
      <h2 className="nudge-wordmark">
        Let&apos;s make
        <span>
          <em>good</em> things.
        </span>
      </h2>
    </div>
  );
}
