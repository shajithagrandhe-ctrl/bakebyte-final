"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

export type TileTransitionHandle = {
  run: (
    swap: () => void | Promise<void>,
    options?: { x?: number; y?: number; label?: string; keepCovered?: boolean }
  ) => Promise<void>;
  uncover: (options?: { x?: number; y?: number; label?: string }) => Promise<void>;
  reset: () => void;
};

type Props = {
  ref?: Ref<TileTransitionHandle>;
  tiles?: number;
  color?: string;
  duration?: number;
  className?: string;
};

const SCENE = "cubic-bezier(0.76, 0, 0.24, 1)";

export function TileTransition({
  ref,
  tiles = 12,
  color = "#171717",
  duration = 520,
  className = "",
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const [grid, setGrid] = useState({ cols: tiles, rows: 8 });
  const busy = useRef(false);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = Math.max(w, h) / tiles;
      setGrid({ cols: Math.ceil(w / size), rows: Math.ceil(h / size) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [tiles]);

  const computeDelays = (ox: number, oy: number) => {
    const { cols, rows } = grid;
    const cw = window.innerWidth / cols;
    const ch = window.innerHeight / rows;
    const far = Math.max(
      ...[0, window.innerWidth].flatMap((x) =>
        [0, window.innerHeight].map((y) => Math.hypot(x - ox, y - oy))
      )
    );
    return (i: number) => {
      const x = (i % cols) * cw + cw / 2;
      const y = Math.floor(i / cols) * ch + ch / 2;
      return (Math.hypot(x - ox, y - oy) / far) * duration * 0.9;
    };
  };

  useImperativeHandle(ref, () => ({
    run: async (swap, options = {}) => {
      if (busy.current) return;
      busy.current = true;
      const el = host.current!;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-tile]")];
      const ox = options.x ?? window.innerWidth / 2;
      const oy = options.y ?? window.innerHeight / 2;
      const delay = computeDelays(ox, oy);

      const play = (forward: boolean) =>
        Promise.all(
          nodes.map(
            (n, i) =>
              n.animate(
                forward
                  ? [
                      { scale: 0, borderRadius: "50%" },
                      { scale: 1.06, borderRadius: "0%" },
                    ]
                  : [
                      { scale: 1.06, borderRadius: "0%" },
                      { scale: 0, borderRadius: "50%" },
                    ],
                {
                  duration: reduced ? 1 : duration,
                  delay: reduced ? 0 : delay(i),
                  easing: SCENE,
                  fill: "forwards",
                }
              ).finished
          )
        );

      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      await play(true);
      await swap();
      if (options.keepCovered) {
        return;
      }
      if (label.current && options.label && !reduced) {
        label.current.textContent = options.label;
        await label.current.animate(
          [
            { opacity: 0, transform: "translateY(30%)" },
            { opacity: 1, transform: "none", offset: 0.35 },
            { opacity: 1, transform: "none", offset: 0.7 },
            { opacity: 0, transform: "translateY(-30%)" },
          ],
          { duration: 720, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        ).finished;
      }
      await play(false);
      nodes.forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
      el.style.visibility = "hidden";
      el.style.pointerEvents = "";
      busy.current = false;
    },

    uncover: async (options = {}) => {
      if (busy.current) return;
      busy.current = true;
      const el = host.current!;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-tile]")];
      const ox = options.x ?? window.innerWidth / 2;
      const oy = options.y ?? window.innerHeight / 2;
      const delay = computeDelays(ox, oy);

      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      nodes.forEach((n) => {
        n.style.transform = "scale(1.06)";
        n.style.borderRadius = "0%";
      });
      document.documentElement.classList.remove("is-tile-entering");

      if (label.current && options.label && !reduced) {
        label.current.textContent = options.label;
        await label.current.animate(
          [
            { opacity: 0, transform: "translateY(24%)" },
            { opacity: 1, transform: "none", offset: 0.35 },
            { opacity: 1, transform: "none", offset: 0.72 },
            { opacity: 0, transform: "translateY(-24%)" },
          ],
          { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        ).finished;
      }

      await Promise.all(
        nodes.map(
          (n, i) =>
            n.animate(
              [
                { transform: "scale(1.06)", borderRadius: "0%" },
                { transform: "scale(0)", borderRadius: "50%" },
              ],
              {
                duration: reduced ? 1 : duration,
                delay: reduced ? 0 : delay(i),
                easing: SCENE,
                fill: "forwards",
              }
            ).finished
        )
      );

      nodes.forEach((n) => {
        n.getAnimations().forEach((a) => a.cancel());
        n.style.transform = "";
        n.style.borderRadius = "";
      });
      el.style.visibility = "hidden";
      el.style.pointerEvents = "";
      busy.current = false;
    },

    reset: () => {
      const el = host.current;
      document.documentElement.classList.remove("is-tile-entering");
      if (!el) return;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-tile]")];
      nodes.forEach((n) => {
        n.getAnimations().forEach((a) => a.cancel());
        n.style.transform = "";
        n.style.borderRadius = "";
      });
      el.style.visibility = "hidden";
      el.style.pointerEvents = "";
      busy.current = false;
    },
  }));

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[1100] grid ${className}`}
      style={{
        visibility: "hidden",
        gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
        gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
      }}
    >
      {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
        <div key={i} data-tile className="scale-0" style={{ background: color }} />
      ))}
      <p
        ref={label}
        className="absolute inset-0 m-auto h-fit text-center text-[clamp(2.2rem,6vw,5.2rem)] leading-none font-semibold tracking-[-0.04em] text-[var(--label,#fdfbf7)] opacity-0"
      />
    </div>
  );
}

export default TileTransition;
