"use client";
import React, { forwardRef } from "react";
import { cakes, type Cake } from "@/src/gallery-data";

function CakeTile({ cake, index }: { cake: Cake; index: number }) {
  return (
    <a
      className="sticky-tile"
      href={"https://www.instagram.com/bake.byte_ongole/" + cake.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={cake.title + " on Instagram"}
    >
      <img
        src={"/assets/images/gallery/" + cake.image + "-enhanced.webp"}
        alt={cake.title}
        width="640"
        height="800"
        loading="lazy"
      />
      <span>
        <em>Plate {String(index + 1).padStart(2, "0")}</em>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </span>
    </a>
  );
}

export const StickyScroll = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div className="sticky-gallery" ref={ref}>
      <div className="gallery-column">
        <CakeTile cake={cakes[0]} index={0} />
        <CakeTile cake={cakes[2]} index={2} />
        <CakeTile cake={cakes[5]} index={5} />
      </div>
      <div className="gallery-column gallery-pinned">
        <CakeTile cake={cakes[3]} index={3} />
        <CakeTile cake={cakes[4]} index={4} />
      </div>
      <div className="gallery-column">
        <CakeTile cake={cakes[1]} index={1} />
        <CakeTile cake={cakes[6]} index={6} />
      </div>
    </div>
  );
});

StickyScroll.displayName = "StickyScroll";
export default StickyScroll;
