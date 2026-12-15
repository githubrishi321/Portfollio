import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }) {
  const location = useLocation();
  const lenisRef = useRef(null);
  const progressBarRef = useRef(null);
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      anchors: true,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    const onLenisScroll = ({ progress }) => {
      ScrollTrigger.update();
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    };

    lenis.on("scroll", onLenisScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Recalculate ScrollTrigger coordinates as fonts, images, and sections finish sizing
    let resizeRaf = null;
    const scheduleRefresh = () => {
      if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    let ro = null;
    if (typeof ResizeObserver !== "undefined" && document.body) {
      ro = new ResizeObserver(scheduleRefresh);
      ro.observe(document.body);
    }
    window.addEventListener("load", scheduleRefresh);
    document.fonts?.ready?.then(scheduleRefresh).catch(() => {});

    return () => {
      window.clearTimeout(refreshId);
      if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  // Reset scroll position and refresh triggers on route transitions
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [location.pathname]);

  const scrollTo = useCallback((target, options = {}) => {
    const reduced = prefersReducedMotion();
    if (lenisRef.current && !reduced) {
      lenisRef.current.scrollTo(target, {
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        ...options,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
      return;
    }

    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {/* Subtle Lenis-inspired scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-primary/80 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {children}
    </SmoothScrollContext.Provider>
  );
}

SmoothScrollProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
