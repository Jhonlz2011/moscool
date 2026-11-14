import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    // If reduced motion is preferred, remove hidden or transform constraints immediately
    document.querySelectorAll("[data-reveal], [data-stagger-child], [data-hero-word]").forEach((el) => {
      (el as HTMLElement).style.opacity = "1";
      (el as HTMLElement).style.transform = "none";
    });
    return;
  }

  // 1. Hero text split animation
  const heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
  if (heroTitle && !heroTitle.dataset.animated) {
    heroTitle.dataset.animated = "true";
    const text = heroTitle.innerText.trim();
    const words = text.split(/\s+/);
    heroTitle.innerHTML = words
      .map(
        (word) =>
          `<span class="inline-block overflow-hidden pb-1"><span class="inline-block transform-gpu" data-hero-word>${word}</span></span>`
      )
      .join(" ");

    const heroWords = heroTitle.querySelectorAll<HTMLElement>("[data-hero-word]");
    gsap.fromTo(
      heroWords,
      { y: "115%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.85,
        stagger: 0.04,
        ease: "power3.out",
        delay: 0.15,
      }
    );
  }

  // 2. Reveal on scroll for standalone elements
  const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
  revealElements.forEach((el) => {
    if (el.dataset.animated) return;
    el.dataset.animated = "true";
    gsap.fromTo(
      el,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });

  // 3. Staggered groups
  const staggerParents = document.querySelectorAll<HTMLElement>("[data-stagger-parent]");
  staggerParents.forEach((parent) => {
    if (parent.dataset.animated) return;
    parent.dataset.animated = "true";
    const children = parent.querySelectorAll<HTMLElement>("[data-stagger-child]");
    if (children.length > 0) {
      gsap.fromTo(
        children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: parent,
            start: "top 85%",
            once: true,
          },
        }
      );
    }
  });

  // 4. Parallax effect for cards/images
  const parallaxElements = document.querySelectorAll<HTMLElement>("[data-parallax]");
  parallaxElements.forEach((el) => {
    const parent = el.parentElement || el;
    gsap.to(el, {
      yPercent: -8,
      ease: "none",
      scrollTrigger: {
        trigger: parent,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  });

  // 5. Counters
  const counters = document.querySelectorAll<HTMLElement>("[data-counter]");
  counters.forEach((el) => {
    if (el.dataset.animated) return;
    el.dataset.animated = "true";
    const targetValue = parseInt(el.dataset.counter || "0", 10);
    const suffix = el.dataset.counterSuffix || "";
    const counterObj = { val: 0 };
    gsap.to(counterObj, {
      val: targetValue,
      duration: 1.8,
      ease: "power1.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        el.textContent = `${Math.round(counterObj.val)}${suffix}`;
      },
    });
  });

  // Refresh ScrollTrigger calculations after everything is initialized
  ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAnimations);
} else {
  initAnimations();
}

document.addEventListener("astro:page-load", () => {
  ScrollTrigger.getAll().forEach((st) => st.kill());
  initAnimations();
});
