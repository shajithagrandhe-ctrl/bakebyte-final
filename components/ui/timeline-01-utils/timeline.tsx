"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface TimelineItem {
  title: string;
  description: string;
  date: string;
  image: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(line, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            end: "bottom 70%",
            scrub: 0.7,
          },
        }
      );

      root.querySelectorAll<HTMLElement>("[data-tl-item]").forEach((row) => {
        gsap.fromTo(
          row,
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="tl-wrap">
      <div className="tl-rail" aria-hidden="true">
        <div ref={lineRef} className="tl-rail-fill" />
      </div>

      {items.map((item, idx) => (
        <article key={idx} data-tl-item className="tl-row">
          <div className="tl-date-col">
            <span className="tl-dot" aria-hidden="true" />
            <span className="tl-date">{item.date}</span>
          </div>
          <div className="tl-content">
            <div className="tl-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <div className="tl-media">
              <img src={item.image} alt={item.title} width={640} height={480} loading="lazy" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default Timeline;
