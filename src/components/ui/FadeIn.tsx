"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  direction?: "up" | "left" | "none";
  once?: boolean;
}

/**
 * Progressive-enhancement intersection-observer fade-in wrapper.
 * - Renders visible (opacity: 1) during SSR, print, reduced motion, and for crawlers.
 * - Only defers elements genuinely below the fold on interactive browsers.
 * - Hardened against fast scrolling, tall mobile blocks, and stalled observers
 *   via threshold: 0, scroll fallback checks, and a failsafe visibility timer.
 */
export default function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      el.dataset.fade = "visible";
      return;
    }

    // If already visible in or above the viewport on mount, never hide it.
    const initialRect = el.getBoundingClientRect();
    if (initialRect.top < window.innerHeight * 0.98) {
      el.dataset.fade = "visible";
      return;
    }

    el.dataset.fade = "pending";

    let revealed = false;
    const reveal = () => {
      if (revealed && once) return;
      revealed = true;
      el.dataset.fade = "visible";
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          reveal();
          if (once) observer.disconnect();
        } else if (!once) {
          revealed = false;
          el.dataset.fade = "pending";
        }
      },
      { threshold: 0, rootMargin: "0px 0px 40px 0px" }
    );

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        reveal();
        if (once) {
          observer.disconnect();
          window.removeEventListener("scroll", onScroll);
        }
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Failsafe so below-the-fold sections can never remain stuck invisible
    // (e.g. headless full-page captures or interrupted scroll events).
    const fallbackTimer = window.setTimeout(() => {
      reveal();
      if (once) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    }, 2400);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(fallbackTimer);
    };
  }, [once]);

  const initialTransform =
    direction === "up"
      ? "translateY(18px)"
      : direction === "left"
      ? "translateX(-18px)"
      : "none";

  return (
    <div
      ref={ref}
      className={cn("fade-in", className)}
      style={
        {
          "--fade-delay": `${delay}ms`,
          "--fade-transform": initialTransform,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
