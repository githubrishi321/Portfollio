import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scroll-triggered reveal combining GSAP ScrollTrigger with an IntersectionObserver
 * fallback and immediate in-view check so elements never remain stuck at opacity: 0.
 */
export function revealOnScroll({
  scope,
  targets,
  trigger,
  from = { y: 20, opacity: 0 },
  duration = 0.6,
  stagger = 0,
  ease = "power3.out",
  start = "top 95%",
  transformOrigin,
  onEnter,
}) {
  const root = scope?.current || document;
  const targetEls = gsap.utils.toArray(targets, root);
  if (!targetEls.length) return () => {};

  const triggerEl =
    typeof trigger === "string"
      ? root.querySelector(trigger) || document.querySelector(trigger)
      : trigger || targetEls[0];

  if (!triggerEl || prefersReducedMotion()) {
    return () => {};
  }

  // Already in view or scrolled past on mount -> leave visible immediately
  const rect = triggerEl.getBoundingClientRect();
  if (rect.top <= window.innerHeight * 0.96) {
    if (typeof onEnter === "function") onEnter();
    return () => {};
  }

  let hasRevealed = false;
  let observer = null;
  let st = null;

  gsap.set(targetEls, {
    ...from,
    ...(transformOrigin ? { transformOrigin } : {}),
  });

  const playReveal = () => {
    if (hasRevealed) return;
    hasRevealed = true;
    observer?.disconnect();
    st?.kill();

    const toProps = {
      duration,
      stagger,
      ease,
      clearProps: "opacity,transform",
    };
    if ("opacity" in from) toProps.opacity = 1;
    if ("y" in from) toProps.y = 0;
    if ("x" in from) toProps.x = 0;
    if ("scale" in from) toProps.scale = 1;
    if ("scaleX" in from) toProps.scaleX = 1;
    if ("rotate" in from) toProps.rotate = 0;

    gsap.to(targetEls, toProps);
    if (typeof onEnter === "function") onEnter();
  };

  st = ScrollTrigger.create({
    trigger: triggerEl,
    start,
    once: true,
    onEnter: playReveal,
    onEnterBack: playReveal,
  });

  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) =>
              entry.isIntersecting ||
              entry.boundingClientRect.top <= window.innerHeight * 0.96
          )
        ) {
          playReveal();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(triggerEl);
  }

  return () => {
    observer?.disconnect();
    st?.kill();
    gsap.killTweensOf(targetEls);
    gsap.set(targetEls, { clearProps: "opacity,transform" });
  };
}

export { gsap, ScrollTrigger };
