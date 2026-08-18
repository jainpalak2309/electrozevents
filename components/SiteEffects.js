"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* ==========================================================================
   SiteEffects — ports the original js/main.js interactions to the App
   Router. Split into two effects:
     - "global" (runs once): header/footer/mobile-nav/cursor — these DOM
       nodes live in the root layout and are never remounted between
       client-side navigations.
     - "per-page" (re-runs on every pathname change): reveals, counters,
       parallax, filters, carousel — these live inside page content that
       IS remounted on every navigation.
   Elements are marked with a data-*-bound attribute once a listener is
   attached, so re-running the per-page effect never double-binds
   listeners on nodes that happen to persist (e.g. header/footer magnetic
   buttons) while still binding fresh nodes on every new page.
   ========================================================================== */

function bindMagnetic(root = document) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.querySelectorAll(".magnetic").forEach((btn) => {
    if (btn.dataset.magneticBound) return;
    btn.dataset.magneticBound = "1";
    const strength = 18;
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${(x / rect.width) * strength}px,${(y / rect.height) * strength}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0,0)";
    });
  });
}

function bindCursorTargets() {
  // Look up the live .cursor-dot inside each handler (rather than closing
  // over the element passed in at bind time) so this survives the dot being
  // removed and recreated — e.g. React StrictMode double-invokes the mount
  // effect in development, which removes and recreates the dot once. Without
  // this, a target bound before that swap would keep toggling "big" on an
  // orphaned, invisible element forever (the bind guard below prevents ever
  // re-attaching to the fresh one).
  document.querySelectorAll("a, button, .work-card, .artist-card").forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = "1";
    el.addEventListener("mouseenter", () => document.querySelector(".cursor-dot")?.classList.add("big"));
    el.addEventListener("mouseleave", () => document.querySelector(".cursor-dot")?.classList.remove("big"));
  });
}

export default function SiteEffects() {
  const pathname = usePathname();

  /* ---------------- Global, bind-once effects ---------------- */
  useEffect(() => {
    const header = document.querySelector(".site-header");
    let onHeaderScroll;
    if (header) {
      onHeaderScroll = () => {
        if (window.scrollY > 24) header.classList.add("is-stuck");
        else header.classList.remove("is-stuck");
      };
      onHeaderScroll();
      window.addEventListener("scroll", onHeaderScroll, { passive: true });
    }

    const progress = document.getElementById("scroll-progress");
    let onProgress;
    if (progress) {
      onProgress = () => {
        const h = document.documentElement;
        const scrollable = h.scrollHeight - h.clientHeight;
        const pct = scrollable > 0 ? (h.scrollTop || window.scrollY) / scrollable : 0;
        progress.style.width = Math.min(pct * 100, 100) + "%";
      };
      onProgress();
      window.addEventListener("scroll", onProgress, { passive: true });
      window.addEventListener("resize", onProgress);
    }

    const navToggle = document.querySelector(".nav-toggle");
    const mobileNav = document.querySelector(".mobile-nav");
    let onToggleClick;
    let mobileLinkHandlers = [];
    if (navToggle && mobileNav) {
      const closeIcon =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      const openIcon =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
      navToggle.innerHTML = openIcon;
      onToggleClick = () => {
        const isOpen = mobileNav.classList.toggle("is-open");
        document.body.style.overflow = isOpen ? "hidden" : "";
        navToggle.innerHTML = isOpen ? closeIcon : openIcon;
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      };
      navToggle.addEventListener("click", onToggleClick);
      mobileNav.querySelectorAll("a").forEach((a) => {
        const handler = () => {
          mobileNav.classList.remove("is-open");
          document.body.style.overflow = "";
          navToggle.innerHTML = openIcon;
          navToggle.setAttribute("aria-expanded", "false");
        };
        a.addEventListener("click", handler);
        mobileLinkHandlers.push([a, handler]);
      });
    }

    let dot;
    let onMouseMove;
    let onDocMouseLeave;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      dot = document.createElement("div");
      dot.className = "cursor-dot";
      document.body.appendChild(dot);
      onMouseMove = (e) => {
        dot.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
        dot.classList.add("show");
      };
      window.addEventListener("mousemove", onMouseMove);
      onDocMouseLeave = () => dot.classList.remove("show");
      document.addEventListener("mouseleave", onDocMouseLeave);
    }

    return () => {
      if (onHeaderScroll) window.removeEventListener("scroll", onHeaderScroll);
      if (onProgress) {
        window.removeEventListener("scroll", onProgress);
        window.removeEventListener("resize", onProgress);
      }
      if (onToggleClick) navToggle.removeEventListener("click", onToggleClick);
      mobileLinkHandlers.forEach(([a, handler]) => a.removeEventListener("click", handler));
      if (onMouseMove) window.removeEventListener("mousemove", onMouseMove);
      if (onDocMouseLeave) document.removeEventListener("mouseleave", onDocMouseLeave);
      if (dot) dot.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- Per-page effects (re-run on navigation) ---------------- */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll reveals
    const revealEls = document.querySelectorAll(".reveal, .reveal-scale, .reveal-stagger");
    let io;
    if (revealEls.length) {
      if (reduceMotion) {
        revealEls.forEach((el) => el.classList.add("in"));
      } else {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
        );
        revealEls.forEach((el) => io.observe(el));
      }
    }

    // Animated counters
    const counters = document.querySelectorAll("[data-count-to]");
    let cio;
    if (counters.length) {
      const animateCount = (el) => {
        const to = parseFloat(el.getAttribute("data-count-to"));
        const suffix = el.getAttribute("data-suffix") || "";
        const dur = 1400;
        let start = null;
        if (reduceMotion) {
          el.textContent = to + suffix;
          return;
        }
        const step = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * to) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = to + suffix;
        };
        requestAnimationFrame(step);
      };
      cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => cio.observe(el));
    }

    // Magnetic buttons + custom cursor hover targets (guarded, safe to re-run)
    bindMagnetic(document);
    bindCursorTargets();

    // Hero parallax
    const heroLayers = document.querySelectorAll("[data-parallax]");
    let onScrollParallax;
    let ticking = false;
    if (heroLayers.length && !reduceMotion) {
      const updateParallax = () => {
        const y = window.scrollY;
        heroLayers.forEach((layer) => {
          const speed = parseFloat(layer.getAttribute("data-parallax")) || 0.15;
          layer.style.transform = `translateY(${Math.min(y * speed, 220)}px)`;
        });
        ticking = false;
      };
      onScrollParallax = () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      };
      window.addEventListener("scroll", onScrollParallax, { passive: true });
      updateParallax();
    }

    // Filter grids (Work / Artists)
    const filterCleanups = [];
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const groupName = group.getAttribute("data-filter-group");
      const buttons = group.querySelectorAll(".filter-btn");
      const items = document.querySelectorAll(`[data-filter-target="${groupName}"] > *`);
      buttons.forEach((btn) => {
        const handler = () => {
          buttons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const val = btn.getAttribute("data-filter");
          items.forEach((item) => {
            const cats = (item.getAttribute("data-cat") || "").split(",");
            const show = val === "all" || cats.indexOf(val) !== -1;
            item.style.display = show ? "" : "none";
          });
        };
        btn.addEventListener("click", handler);
        filterCleanups.push([btn, handler]);
      });
    });

    // Testimonial carousel
    const track = document.querySelector(".testimonial-track");
    let prevHandler, nextHandler, prevBtn, nextBtn;
    if (track) {
      const slides = track.querySelectorAll(".testimonial-slide");
      let idx = 0;
      const goTo = (i) => {
        idx = (i + slides.length) % slides.length;
        track.scrollTo({ left: slides[idx].offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
      };
      prevBtn = document.querySelector(".t-btn.prev");
      nextBtn = document.querySelector(".t-btn.next");
      if (prevBtn) {
        prevHandler = () => goTo(idx - 1);
        prevBtn.addEventListener("click", prevHandler);
      }
      if (nextBtn) {
        nextHandler = () => goTo(idx + 1);
        nextBtn.addEventListener("click", nextHandler);
      }
    }

    return () => {
      if (io) io.disconnect();
      if (cio) cio.disconnect();
      if (onScrollParallax) window.removeEventListener("scroll", onScrollParallax);
      filterCleanups.forEach(([btn, handler]) => btn.removeEventListener("click", handler));
      if (prevBtn && prevHandler) prevBtn.removeEventListener("click", prevHandler);
      if (nextBtn && nextHandler) nextBtn.removeEventListener("click", nextHandler);
    };
  }, [pathname]);

  return null;
}
