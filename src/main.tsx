import React from "react";
import { createRoot } from "react-dom/client";
import StickyScroll from "@/components/ui/sticky-scroll";
import { CakeInquiry } from "@/components/cake-inquiry";
import { CakeCollections } from "@/components/cake-collections";
import { BestDesignsStream } from "@/components/best-designs-stream";
import ProcessStepStack from "@/components/process-step-stack";
import TimelineBlock01 from "@/components/ui/timeline-01";
import PageTileTransition from "@/components/page-tile-transition";
import { initMotionSystem } from "./motion-system";
import "./tailwind.css";
import "./collections.css";

// Global Tile Page Transition overlay (mounted on every page)
let tileHost = document.querySelector("#tile-transition-root");
if (!tileHost) {
  tileHost = document.createElement("div");
  tileHost.id = "tile-transition-root";
  document.body.appendChild(tileHost);
}
createRoot(tileHost).render(<PageTileTransition />);

const streamRoot = document.querySelector("#best-designs-stream-root");
if (streamRoot) createRoot(streamRoot).render(<BestDesignsStream />);

const timelineRoot = document.querySelector("#home-timeline-root");
if (timelineRoot) createRoot(timelineRoot).render(<TimelineBlock01 />);

const stepStackRoot = document.querySelector("#step-stack-root");
if (stepStackRoot) createRoot(stepStackRoot).render(<ProcessStepStack />);

const gallery = document.querySelector("#gallery-root");
if (gallery) createRoot(gallery).render(<StickyScroll />);

const collections = document.querySelector("#collections-root");
if (collections) createRoot(collections).render(<CakeCollections />);

const inquiry = document.querySelector("#inquiry-root");
if (inquiry) createRoot(inquiry).render(<CakeInquiry />);

const cleanupMotion = initMotionSystem();

window.addEventListener("pagehide", (event) => {
  if (!event.persisted) cleanupMotion();
});
