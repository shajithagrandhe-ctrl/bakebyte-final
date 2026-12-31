import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCENES = [
  ".bakery-menu-group",
  ".menu-order-note > *",
  ".chef-placeholder",
  ".chef-copy > *",
  ".chef-teaser > *",
  ".cake-studio--direct",
  ".collection-heading",
  ".cake-collection [data-thumb]",
  ".footer-grid > div",
  ".page-intro > :not([data-reveal]):not([data-masked-reveal])",
].join(",");

const MOTION = { duration: 0.8, distance: 24, touchDistance: 12, stagger: 0.055 };

/** Animate content as it enters view, including gallery tiles mounted by React. */
export function initScrollScenes(): () => void {
  const media = gsap.matchMedia();
  media.add(
    { all: "all", reduce: "(prefers-reduced-motion: reduce)", desktop: "(min-width: 821px) and (pointer: fine)" },
    (context) => {
      if (context.conditions?.reduce) return;
      const desktop = Boolean(context.conditions?.desktop);
      const animations = gsap.context(() => {});
      const seen = new WeakSet<Element>();
      let refreshFrame = 0;
      const refresh = () => {
        if (refreshFrame) return;
        refreshFrame = requestAnimationFrame(() => {
          refreshFrame = 0;
          ScrollTrigger.refresh();
        });
      };

      const reveal = (element: HTMLElement) => {
        const photo = element.hasAttribute("data-thumb");
        const column = photo && element.parentElement
          ? Array.from(element.parentElement.children).indexOf(element) % (desktop ? 4 : 2)
          : 0;
        animations.add(() => {
          gsap.fromTo(element,
            { opacity: photo ? 0.35 : 0, y: photo ? 0 : desktop ? MOTION.distance : MOTION.touchDistance },
            {
              opacity: 1, y: 0, duration: MOTION.duration,
              delay: column * MOTION.stagger, ease: "power3.out", clearProps: "opacity,transform",
            },
          );
        });
      };

      // Content stays readable until observed; no CSS hides these sections on load.
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        });
      }, { rootMargin: "0px 0px -24px 0px", threshold: 0 });

      const observe = (root: Element) => {
        const candidates = root.matches(SCENES) ? [root, ...root.querySelectorAll(SCENES)] : root.querySelectorAll(SCENES);
        candidates.forEach((element) => {
          if (seen.has(element)) return;
          seen.add(element);
          observer.observe(element);
        });
      };
      observe(document.body);
      const mutations = new MutationObserver((records) => {
        let added = false;
        records.forEach((record) => record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          observe(node);
          added = true;
        }));
        if (added) refresh();
      });
      mutations.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });

      // Move photographs inside their frames; text and gallery hit areas stay stable.
      if (desktop) {
        animations.add(() => {
          document.querySelectorAll<HTMLElement>(".family-float img").forEach((image, index) => {
            gsap.fromTo(image, { scale: 1.18, y: 8 }, {
              y: index % 2 ? -12 : -8, ease: "none",
              scrollTrigger: {
                trigger: ".family-hero", start: "top top", end: "bottom top",
                scrub: 0.9, invalidateOnRefresh: true,
              },
            });
          });
        });
      }

      const resize = new ResizeObserver(refresh);
      resize.observe(document.body);
      window.addEventListener("load", refresh);
      refresh();
      return () => {
        observer.disconnect();
        mutations.disconnect();
        resize.disconnect();
        window.removeEventListener("load", refresh);
        cancelAnimationFrame(refreshFrame);
        animations.revert();
      };
    },
  );
  return () => media.revert();
}
