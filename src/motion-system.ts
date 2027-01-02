import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
gsap.defaults({ ease: "power3.out", duration: 0.85 });

const SPLASH_KEY = "bakebyte-arc-splash-v1";

function escapeHTML(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function splitMaskedReveal(element: HTMLElement): void {
  if (element.dataset.maskedRevealReady === "true") return;
  const text = (element.textContent || "").trim().replace(/\s+/g, " ");
  if (!text) return;
  element.setAttribute("aria-label", text);
  element.innerHTML = text
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      return `<span class="word-mask" aria-hidden="true"><span class="word">${escapeHTML(part)}</span></span>`;
    })
    .join("");
  element.dataset.maskedRevealReady = "true";
  element.classList.add("is-split");
}

/**
 * Plays the unique BAKE BYTE splash screen once per session (or when replayed):
 * 1. Golden progress arc sweeps around the original supplied logo
 * 2. Brand name ("BAKE BYTE") & tagline rise smoothly through an overflow mask
 * 3. Logo flies along a smooth curved quadratic Bézier arc path straight into
 *    the exact navbar .brand-logo bounding box, scaling seamlessly into place.
 */
function runSplashScreen(
  splash: HTMLElement,
  onComplete: () => void,
  forceReplay = false
): () => void {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const reduced = motionPreference.matches;
  const navLogo = document.querySelector<HTMLImageElement>(".brand-logo");
  const navBrand = document.querySelector<HTMLElement>(".brand");

  let seen = false;
  try {
    seen = Boolean(sessionStorage.getItem(SPLASH_KEY));
  } catch {
    seen = false;
  }

  if (reduced || (seen && !forceReplay)) {
    document.documentElement.classList.remove("is-splash-pending");
    splash.hidden = true;
    onComplete();
    return () => {};
  }

  const splashLogo = splash.querySelector<HTMLImageElement>(".splash-logo");
  const arcCircle = splash.querySelector<SVGCircleElement>(".splash-ring circle.arc");
  const words = splash.querySelectorAll<HTMLElement>(".splash-word");
  const tagline = splash.querySelector<HTMLElement>(".splash-tagline");
  const progressBar = splash.querySelector<HTMLElement>(".splash-progress > span");
  const backdrop = splash.querySelector<HTMLElement>(".splash-backdrop");
  const skipBtn = splash.querySelector<HTMLButtonElement>(".splash-skip");

  if (!splashLogo || !navLogo) {
    document.documentElement.classList.remove("is-splash-pending");
    splash.hidden = true;
    onComplete();
    return () => {};
  }

  let finished = false;
  let activeTl: gsap.core.Timeline | null = null;
  let safetyTimer = 0;
  const onMotionPreference = (event: MediaQueryListEvent) => {
    if (event.matches) finish();
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(safetyTimer);
    motionPreference.removeEventListener("change", onMotionPreference);
    activeTl?.kill();
    splash.hidden = true;
    if (navBrand) gsap.set(navBrand, { clearProps: "opacity" });
    if (navLogo) gsap.set(navLogo, { clearProps: "opacity" });
    gsap.set(splashLogo, { clearProps: "transform,opacity" });
    if (backdrop) gsap.set(backdrop, { clearProps: "opacity" });
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    document.body.style.overflow = "";
    onComplete();
  };
  motionPreference.addEventListener("change", onMotionPreference);

  // Reset initial states cleanly for replay
  splash.hidden = false;
  document.documentElement.classList.remove("is-splash-pending");
  document.body.style.overflow = "hidden";
  if (navLogo) gsap.set(navLogo, { opacity: 0 });
  if (backdrop) gsap.set(backdrop, { opacity: 1 });
  gsap.set(splashLogo, { x: 0, y: 0, scale: 0.84, opacity: 0, rotation: -3 });
  gsap.set(words, { yPercent: 110, opacity: 0 });
  if (tagline) gsap.set(tagline, { y: 12, opacity: 0 });
  if (progressBar) gsap.set(progressBar, { scaleX: 0 });
  if (skipBtn) gsap.set(skipBtn, { opacity: 1 });

  let circumference = 465;
  if (arcCircle) {
    const r = Number(arcCircle.getAttribute("r") || 74);
    circumference = 2 * Math.PI * r;
    gsap.set(arcCircle, {
      strokeDasharray: circumference,
      strokeDashoffset: circumference,
      opacity: 1,
    });
  }

  const onSkip = () => finish();
  skipBtn?.addEventListener("click", onSkip);
  safetyTimer = window.setTimeout(finish, 4800);

  const flyAlongArc = () => {
    if (finished) return;
    const src = splashLogo.getBoundingClientRect();
    const dst = navLogo.getBoundingClientRect();

    // Calculate center-to-center delta for the curved arc flight
    const srcCx = src.left + src.width / 2;
    const srcCy = src.top + src.height / 2;
    const dstCx = dst.left + dst.width / 2;
    const dstCy = dst.top + dst.height / 2;

    const endX = dstCx - srcCx;
    const endY = dstCy - srcCy;
    const endScale = dst.width / Math.max(src.width, 1);

    // Control point bowed gracefully outward then curving cleanly into the navbar logo (stays inside viewport)
    const ctrlX = endX * 0.12 + 120;
    const ctrlY = endY * 0.55;

    const arcTl = gsap.timeline({ onComplete: finish });
    activeTl = arcTl;

    // Hide splash chrome immediately while the logo arcs to the navbar
    arcTl.to(
      [words, tagline, progressBar?.parentElement, arcCircle?.parentElement, skipBtn].filter(Boolean),
      { opacity: 0, duration: 0.28, ease: "power2.out" },
      0
    );

    if (backdrop) {
      arcTl.to(backdrop, { opacity: 0, duration: 0.72, ease: "power2.inOut" }, 0.18);
    }

    arcTl.to(
      splashLogo,
      {
        duration: 0.92,
        ease: "power3.inOut",
        scale: endScale,
        rotation: 0,
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: ctrlX, y: ctrlY },
            { x: endX, y: endY },
          ],
          curviness: 1.35,
          autoRotate: false,
        },
      },
      0.04
    );

    // Reveal the real navbar logo seamlessly on arrival
    arcTl.to(navLogo, { opacity: 1, duration: 0.16, ease: "none" }, 0.84);
  };

  // Phase 1: Logo + arc ring + brand name reveal
  const introTl = gsap.timeline({ onComplete: flyAlongArc });
  activeTl = introTl;

  introTl.to(splashLogo, {
    opacity: 1,
    scale: 1,
    rotation: 0,
    duration: 0.68,
    ease: "power4.out",
  });

  if (arcCircle) {
    introTl.to(
      arcCircle,
      {
        strokeDashoffset: 0,
        duration: 0.92,
        ease: "power3.inOut",
      },
      0.08
    );
  }

  introTl.to(
    words,
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.66,
      stagger: 0.1,
      ease: "power4.out",
    },
    0.26
  );

  if (tagline) {
    introTl.to(tagline, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, 0.45);
  }

  if (progressBar) {
    introTl.to(progressBar, { scaleX: 1, duration: 0.95, ease: "power2.inOut" }, 0.18);
  }

  introTl.to({}, { duration: 0.24 });

  return () => {
    window.clearTimeout(safetyTimer);
    motionPreference.removeEventListener("change", onMotionPreference);
    skipBtn?.removeEventListener("click", onSkip);
    activeTl?.kill();
    document.body.style.overflow = "";
  };
}

/**
 * Sole motion engine for BAKE BYTE:
 * - Single Lenis smooth-scroll synced with GSAP ScrollTrigger
 * - Masked word reveals ([data-masked-reveal])
 * - Staggered fade-up reveals ([data-reveal-group] / [data-reveal])
 * - Clip image reveals ([data-image-reveal])
 * - Subtle parallax ([data-parallax-image])
 * - Gentle magnetic hover on desktop CTA buttons ([data-magnetic])
 * - Mobile menu drawer & optional splash replay control
 */
export function initMotionSystem(): () => void {
  document.documentElement.classList.add("js");
  const cleanups: Array<() => void> = [];
  const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Mobile navigation drawer
  const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
  const nav = document.querySelector<HTMLElement>(".nav");
  if (toggle && nav) {
    const closeNav = () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      toggle.textContent = "Menu";
    };
    const onToggle = () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      toggle.textContent = open ? "Close" : "Menu";
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeNav();
        toggle.focus();
      }
    };
    const onLink = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest("a") && window.innerWidth <= 720) {
        closeNav();
      }
    };
    toggle.addEventListener("click", onToggle);
    document.addEventListener("keydown", onKey);
    nav.addEventListener("click", onLink);
    cleanups.push(() => {
      toggle.removeEventListener("click", onToggle);
      document.removeEventListener("keydown", onKey);
      nav.removeEventListener("click", onLink);
    });
  }

  let lenis: Lenis | null = null;
  let onTick: ((time: number) => void) | null = null;

  const initPageAnimations = () => {
    if (reducedMedia.matches) {
      gsap.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
        autoAlpha: 1,
        clearProps: "all",
      });
      return;
    }

    // Masked staggered word reveals (from masked-reveal skill)
    document.querySelectorAll<HTMLElement>("[data-masked-reveal]").forEach((element) => {
      splitMaskedReveal(element);
      const words = element.querySelectorAll<HTMLElement>(".word");
      const isHero = Boolean(element.closest(".hero, .family-hero"));
      gsap.set(element, { autoAlpha: 1 });
      if (isHero) {
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.04,
            onComplete: () => element.classList.add("is-revealed"),
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.035,
            onComplete: () => element.classList.add("is-revealed"),
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          }
        );
      }
    });

    // Staggered card groups
    gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.82,
          ease: "power3.out",
          stagger: 0.065,
          onComplete: () => items.forEach((it) => it.classList.add("is-revealed")),
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        }
      );
    });

    // Single reveal elements
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      const isHero = Boolean(el.closest(".hero, .family-hero"));
      const delay = Number(el.dataset.revealDelay || 0);
      if (isHero) {
        gsap.fromTo(
          el,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            delay,
            ease: "power3.out",
            onComplete: () => el.classList.add("is-revealed"),
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay,
            ease: "power3.out",
            onComplete: () => el.classList.add("is-revealed"),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      }
    });

    // Clip-path curtain reveals on hero / feature photography
    gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((figure) => {
      const img = figure.querySelector("img");
      const isHero = Boolean(figure.closest(".hero"));
      const tl = gsap.timeline(
        isHero
          ? { delay: 0.1 }
          : { scrollTrigger: { trigger: figure, start: "top 84%", once: true } }
      );
      tl.fromTo(
        figure,
        { clipPath: "inset(0 0 12% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 1.0, ease: "power4.out", clearProps: "clipPath" }
      );
      if (img) {
        tl.fromTo(
          img,
          { scale: 1.07 },
          { scale: 1, duration: 1.15, ease: "power4.out", clearProps: "transform" },
          0
        );
      }
    });

    // Subtle scroll-linked parallax
    gsap.utils.toArray<HTMLElement>("[data-parallax-image]").forEach((img) => {
      const section = img.closest("[data-parallax-section]") || img.parentElement || img;
      gsap.to(img, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      });
    });

    // Gentle magnetic hover on desktop primary controls
    if (!window.matchMedia("(pointer: coarse)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const strength = Number(el.dataset.magnetic || 0.15);
        const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * strength);
          yTo((e.clientY - r.top - r.height / 2) * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    ScrollTrigger.refresh();
  };

  // Single Lenis instance synced with GSAP ticker
  const stopSmoothScroll = () => {
    if (onTick) gsap.ticker.remove(onTick);
    onTick = null;
    lenis?.destroy();
    lenis = null;
  };
  const syncScrollLock = () => {
    if (!lenis) return;
    const locked = document.documentElement.style.overflow === "hidden" || document.body.style.overflow === "hidden";
    if (locked && !lenis.isStopped) lenis.stop();
    else if (!locked && lenis.isStopped) lenis.start();
  };
  const startSmoothScroll = () => {
    if (reducedMedia.matches || lenis) return;
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      anchors: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    onTick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    syncScrollLock();
  };
  startSmoothScroll();
  // The gallery and intro can lock scrolling without a moving page underneath.
  const scrollLockObserver = new MutationObserver(syncScrollLock);
  scrollLockObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  scrollLockObserver.observe(document.body, { attributes: true, attributeFilter: ["style"] });

  // Run splash screen (first visit per session) then trigger hero & scroll animations
  const splash = document.querySelector<HTMLElement>(".splash-screen");
  let animationsStarted = false;
  const startOnce = () => {
    if (animationsStarted) return;
    animationsStarted = true;
    initPageAnimations();
    window.dispatchEvent(new Event("bakebyte:motion-ready"));
  };

  if (splash) {
    cleanups.push(runSplashScreen(splash, startOnce, false));
  } else {
    startOnce();
  }

  // Allow user to replay the arc splash anytime from the footer link
  const replaySplashBtn = document.querySelector<HTMLButtonElement>("[data-replay-splash]");
  if (replaySplashBtn && splash) {
    const onReplay = () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      runSplashScreen(splash, () => ScrollTrigger.refresh(), true);
    };
    replaySplashBtn.addEventListener("click", onReplay);
    cleanups.push(() => replaySplashBtn.removeEventListener("click", onReplay));
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  const onReducedChange = (e: MediaQueryListEvent) => {
    if (e.matches) {
      stopSmoothScroll();
      ScrollTrigger.getAll().forEach((t) => t.kill(true));
      gsap.set("[data-masked-reveal], [data-reveal], [data-reveal-item], [data-image-reveal]", {
        autoAlpha: 1,
        clearProps: "all",
      });
      document.querySelectorAll<HTMLElement>("[data-masked-reveal], [data-reveal], [data-reveal-item]")
        .forEach((element) => element.classList.add("is-revealed"));
      if (splash) splash.hidden = true;
    } else startSmoothScroll();
  };
  reducedMedia.addEventListener("change", onReducedChange);

  const onPageHide = (e: PageTransitionEvent) => {
    if (!e.persisted) {
      stopSmoothScroll();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    }
  };
  window.addEventListener("pagehide", onPageHide);

  cleanups.push(() => {
    reducedMedia.removeEventListener("change", onReducedChange);
    window.removeEventListener("pagehide", onPageHide);
    scrollLockObserver.disconnect();
    stopSmoothScroll();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
