"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = document.querySelector<HTMLElement>(".loader");
    if (reduce) { loader?.remove(); return; }

    const off: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: EventTarget, ev: string, fn: (e: any) => void) => {
      el.addEventListener(ev, fn);
      off.push(() => el.removeEventListener(ev, fn));
    };

    // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
    const lenis = new Lenis({ lerp: 0.09, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const ctx = gsap.context(() => {
      // Split headings into words/characters (aria-label keeps them readable)
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const text = el.getAttribute("aria-label") ?? el.textContent ?? "";
        el.setAttribute("aria-label", text);
        el.textContent = "";
        text.split(" ").forEach((word) => {
          const w = document.createElement("span");
          w.className = "w";
          w.setAttribute("aria-hidden", "true");
          [...word].forEach((ch) => {
            const c = document.createElement("span");
            c.className = "c";
            c.textContent = ch;
            w.appendChild(c);
          });
          el.appendChild(w);
          el.appendChild(document.createTextNode(" "));
        });
        if (!el.closest(".hero")) {
          gsap.from(el.querySelectorAll(".c"), {
            yPercent: 110, duration: 0.9, stagger: 0.015, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        }
      });

      // Intro: loader counter -> curtain lift -> hero entrance
      const num = document.querySelector<HTMLElement>(".loader-num");
      const counter = { v: 0 };
      gsap.timeline()
        .to(counter, {
          v: 100, duration: 1.1, ease: "power2.inOut",
          onUpdate: () => { if (num) num.textContent = String(Math.round(counter.v)).padStart(3, "0"); },
        })
        .to(".loader-bar", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0)
        .to(".loader", { yPercent: -100, duration: 1, ease: "power4.inOut" })
        .set(".loader", { display: "none" })
        .add(() => lenis.start())
        .from(".hero h1 .c", { yPercent: 115, duration: 1.1, stagger: 0.018, ease: "power4.out" }, "-=0.5")
        .from(".nav", { yPercent: -100, opacity: 0, duration: 0.8, ease: "power3.out" }, "<0.2")
        .from(".hero .badge, .hero .lead, .hero .cta, .api", { y: 36, opacity: 0, stagger: 0.14, duration: 0.9, ease: "power3.out" }, "-=0.7");

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((g) =>
        gsap.from(g.children, {
          y: 44, opacity: 0, stagger: 0.1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: g, start: "top 85%" },
        })
      );
      gsap.utils.toArray<HTMLElement>(".rule").forEach((r) =>
        gsap.from(r, { scaleX: 0, transformOrigin: "left", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: r, start: "top 90%" } })
      );

      // Animated counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: Number(el.dataset.count), duration: 1.8, ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // Marquee that speeds up with scroll velocity
      const track = document.querySelector(".marquee-track");
      if (track) {
        const mq = gsap.to(track, { xPercent: -50, repeat: -1, duration: 38, ease: "none" });
        ScrollTrigger.create({
          onUpdate: (s) => {
            const boost = 1 + Math.min(Math.abs(s.getVelocity()) / 220, 6);
            gsap.fromTo(mq, { timeScale: boost }, { timeScale: 1, duration: 1.2, overwrite: true });
          },
        });
      }

      // Scroll progress bar + hero parallax
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      gsap.to(".hero-text", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".api", { yPercent: -22, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    });

    // 3D tilt on the API card
    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
      });
      on(el, "pointerleave", () => { rx(0); ry(0); });
    });

    // Magnetic buttons + spotlight on glass cards
    document.querySelectorAll<HTMLElement>(".btn").forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.3 });
      });
      on(el, "pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" }));
    });
    document.querySelectorAll<HTMLElement>(".glass").forEach((el) =>
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      })
    );

    // Custom cursor (mouse devices only)
    if (window.matchMedia("(pointer: fine)").matches) {
      document.documentElement.classList.add("has-cursor");
      const dx = gsap.quickTo(".cursor-dot", "x", { duration: 0.08 });
      const dy = gsap.quickTo(".cursor-dot", "y", { duration: 0.08 });
      const rx = gsap.quickTo(".cursor-ring", "x", { duration: 0.35, ease: "power3.out" });
      const ry = gsap.quickTo(".cursor-ring", "y", { duration: 0.35, ease: "power3.out" });
      on(window, "pointermove", (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
      on(document, "pointerover", (e: PointerEvent) => {
        const hot = (e.target as Element).closest("a,button,input,textarea");
        gsap.to(".cursor-ring", { scale: hot ? 1.9 : 1, duration: 0.3 });
      });
    }

    return () => {
      off.forEach((f) => f());
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return null;
}
