"use client";

import React from "react";
import { StepStack, type Step } from "@/components/ui/step-stack";

const PROCESS_ITEMS = [
  {
    title: "Share Your Idea",
    line: "Pick your date, servings, flavor direction, design reference & budget.",
  },
  {
    title: "Confirm Details",
    line: "Chat directly with the owner on WhatsApp. No automated checkout.",
  },
  {
    title: "Baked Fresh",
    line: "Prepared to order in our home kitchen with at least 24 hours’ notice.",
  },
  {
    title: "Custom Finished",
    line: "Colors, piping, florals & toppers crafted around your celebration.",
  },
  {
    title: "Pickup in Ongole",
    line: "Packed chilled and carefully boxed for safe collection.",
  },
];

const STEPS: Step[] = PROCESS_ITEMS.map((s, i) => ({
  label: `Step ${i + 1} of ${PROCESS_ITEMS.length}: ${s.title}. ${s.line}`,
  content: (
    <div className="h-full w-full bg-[var(--step-bg,#fffdf9)] text-[var(--step-ink,#171717)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pt-[10cqw] pb-[8cqw]">
        <span className="text-[28cqw] leading-[0.8] font-medium tracking-[-0.07em] text-[var(--step-accent,#c88208)]">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="mt-auto text-[8.8cqw] leading-[1.05] font-semibold tracking-[-0.03em]">
          {s.title}
        </span>
        <span className="mt-[2.8cqw] text-[4.5cqw] leading-[1.38] text-[var(--step-mute,#5d4a3d)]">
          {s.line}
        </span>
        <span className="mt-[6.5cqw] flex gap-[1.6cqw]">
          {PROCESS_ITEMS.map((_, j) => (
            <span
              key={j}
              className="h-[1.2cqw] flex-1 rounded-full"
              style={{
                background:
                  j <= i
                    ? "var(--step-accent, #c88208)"
                    : "var(--step-track, rgba(23,23,23,0.1))",
              }}
            />
          ))}
        </span>
      </div>
    </div>
  ),
}));

export function ProcessStepStack() {
  return (
    <div className="w-full" style={{ background: "#160f0b" }}>
      <StepStack
        steps={STEPS}
        marquee="How It Works"
        length={5}
        tint="#ffb31a"
        tintInk="#171717"
        curl={110}
        bounce={0.5}
        marqueeClassName="text-[clamp(4.2rem,12vw,11.5rem)] leading-none font-light tracking-[-0.045em] text-[#fdf9f2]/85"
      >
        <div className="absolute inset-0 bg-[#160f0b]" />
        <div className="absolute inset-x-[-20%] bottom-0 h-[72svh] bg-[radial-gradient(50%_62%_at_50%_100%,rgba(255,179,26,0.34),rgba(255,179,26,0.08)_52%,transparent_80%)]" />
      </StepStack>

      <section className="flex flex-col items-center justify-center gap-6 bg-[#f7f3ec] px-6 py-20 text-center text-[#171717]">
        <p className="max-w-2xl text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
          Five steps.{" "}
          <span className="text-[#7a685b]">Then we bake.</span>
        </p>
        <p className="max-w-md text-sm text-[#5d4a3d]">
          Homemade, fully customized cakes in Ongole. Preorder at least 24 hours ahead. Pickup only.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a className="family-pill family-pill--dark" href="customization.html">
            Plan a cake
          </a>
          <a className="family-pill family-pill--light" href="cake-gallery.html">
            Browse cake gallery
          </a>
        </div>
      </section>
    </div>
  );
}

export default ProcessStepStack;
