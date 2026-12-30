"use client";

import React from "react";
import Timeline, { type TimelineItem } from "@/components/ui/timeline-01-utils/timeline";

const timelineData: TimelineItem[] = [
  {
    title: "Share your brief",
    description:
      "Pick your celebration date and pickup time, servings, preferred flavor, design idea or reference link, and approximate budget in our 3-step form.",
    date: "Step 01",
    image: "/assets/images/process-bake.png",
  },
  {
    title: "Baked & finished fresh",
    description:
      "Once confirmed directly on WhatsApp, your cake is baked to order in our home kitchen and custom decorated around your theme or photo.",
    date: "Step 02",
    image: "/assets/images/process-decorate.png",
  },
  {
    title: "Pickup in Ongole",
    description:
      "Carefully packed chilled and boxed for safe collection. Please allow at least 24 hours’ advance notice for every custom order.",
    date: "Step 03",
    image: "/assets/images/process-pack.png",
  },
];

export function TimelineBlock01() {
  return (
    <section className="tl-block">
      <div className="tl-frame">
        <div className="tl-head">
          <div className="tl-head-copy">
            <span className="badge">How it works</span>
            <h2>Made around your date.</h2>
            <p>
              From your first WhatsApp brief to chilled pickup in Ongole—every custom cake follows a calm, fresh three-step process.
            </p>
          </div>
          <a className="text-link" href="how-it-works.html">
            Explore full step deck →
          </a>
        </div>
        <div className="tl-body">
          <Timeline items={timelineData} />
        </div>
      </div>
    </section>
  );
}

export default TimelineBlock01;
