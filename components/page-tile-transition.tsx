"use client";

import React, { useEffect, useRef } from "react";
import { TileTransition, type TileTransitionHandle } from "@/components/ui/tile-transition";

const TRANSITION_KEY = "bakebyte-tile-transition";

const PAGE_LABELS: Record<string, string> = {
  "index.html": "Home",
  "cake-gallery.html": "Cake Gallery",
  "how-it-works.html": "How It Works",
  "customization.html": "Plan a Cake",
  "privacy.html": "Privacy",
  "menu.html": "Cake Gallery",
  "about.html": "How It Works",
  "faq.html": "FAQs",
  "contact.html": "Plan a Cake",
};

function labelForHref(href: string): string {
  const clean = href.split("?")[0].split("#")[0].split("/").pop() || "index.html";
  return PAGE_LABELS[clean] || "BAKE BYTE";
}

export function PageTileTransition() {
  const tilesRef = useRef<TileTransitionHandle>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Incoming page reveal if we arrived via a tile transition
    try {
      const raw = sessionStorage.getItem(TRANSITION_KEY);
      if (raw) {
        sessionStorage.removeItem(TRANSITION_KEY);
        if (reduced) {
          document.documentElement.classList.remove("is-tile-entering");
        } else {
          const data = JSON.parse(raw) as { x?: number; y?: number; label?: string };
          requestAnimationFrame(() => {
            tilesRef.current?.uncover({
              x: data.x ?? window.innerWidth / 2,
              y: data.y ?? window.innerHeight / 2,
              label: data.label,
            });
          });
        }
      } else {
        document.documentElement.classList.remove("is-tile-entering");
      }
    } catch {
      document.documentElement.classList.remove("is-tile-entering");
    }

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        tilesRef.current?.reset();
      }
    };
    window.addEventListener("pageshow", onPageShow);

    if (reduced) {
      return () => window.removeEventListener("pageshow", onPageShow);
    }

    // 2. Intercept local page navigations so the tile wave covers before changing URL
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (!url.pathname.endsWith(".html") && url.pathname !== "/") return;

      // Same page hash scroll — let Lenis handle smoothly
      if (url.pathname === window.location.pathname && url.hash) return;
      if (url.href === window.location.href) return;

      event.preventDefault();
      const label = labelForHref(url.pathname);
      const x = event.clientX;
      const y = event.clientY;

      tilesRef.current?.run(
        () => {
          try {
            sessionStorage.setItem(TRANSITION_KEY, JSON.stringify({ x, y, label }));
          } catch {
            // ignore storage errors
          }
          window.location.href = url.href;
        },
        { x, y, keepCovered: true }
      );
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return <TileTransition ref={tilesRef} tiles={12} duration={480} color="#171717" />;
}

export default PageTileTransition;
