export function activeSectionIndex(tops: number[], activationLine: number): number {
  let active = tops.length ? 0 : -1;
  tops.forEach((top, index) => { if (top <= activationLine) active = index; });
  return active;
}

export function initSectionNavigation(): () => void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-page-section]"));
  if (!sections.length) return () => {};
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#site-nav a"));
  const header = document.querySelector<HTMLElement>(".site-header");
  let frame = 0;
  let interacted = false;
  const update = () => {
    frame = 0;
    const index = activeSectionIndex(sections.map(section => section.getBoundingClientRect().top), (header?.getBoundingClientRect().bottom ?? 0) + 48);
    links.forEach(link => {
      if (link.hash === `#${sections[index]?.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const markInteraction = () => { interacted = true; };
  const alignInitialHash = () => {
    if (interacted || !location.hash || document.body.style.overflow === "hidden") return;
    const target = sections.find(section => `#${section.id}` === location.hash);
    target?.scrollIntoView({ behavior: "instant", block: "start" });
    schedule();
  };
  const afterIntro = () => requestAnimationFrame(alignInitialHash);

  // React adds the full gallery after the document's first anchor calculation.
  const gallery = document.querySelector("#collections-root");
  const mounted = new MutationObserver(() => { alignInitialHash(); mounted.disconnect(); });
  if (gallery && !gallery.childElementCount) mounted.observe(gallery, { childList: true });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", alignInitialHash, { once: true });
  window.addEventListener("bakebyte:motion-ready", afterIntro);
  window.addEventListener("wheel", markInteraction, { passive: true });
  window.addEventListener("touchstart", markInteraction, { passive: true });
  window.addEventListener("keydown", markInteraction);
  document.fonts?.ready.then(alignInitialHash);
  alignInitialHash();
  update();
  return () => {
    cancelAnimationFrame(frame);
    mounted.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("load", alignInitialHash);
    window.removeEventListener("bakebyte:motion-ready", afterIntro);
    window.removeEventListener("wheel", markInteraction);
    window.removeEventListener("touchstart", markInteraction);
    window.removeEventListener("keydown", markInteraction);
  };
}
