"use client";

import { useEffect } from "react";

// কার্ডের ওপর মাউসের সাথে সাথে আলো ঘোরে
const GLOW = ".rule-grid li, .recipe-grid li, .ways li, .offer-list li";

// স্ক্রল করলে হেডার কাচের মতো হয়, কার্ডে মাউস-আলো, পণ্যের ছবিতে হালকা ৩D ঝোঁক
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const offs: Array<() => void> = [];

    // প্রতি ফ্রেমে একবারই হিসাব; ক্লাস বদলায় শুধু অবস্থা পাল্টালে
    let ticking = false;
    let scrolled = false;
    const update = () => {
      ticking = false;
      const nextScrolled = window.scrollY > 12;
      if (nextScrolled !== scrolled) root.classList.toggle("scrolled", (scrolled = nextScrolled));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    offs.push(() => window.removeEventListener("scroll", onScroll));

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer) return () => offs.forEach((f) => f());

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(GLOW);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    offs.push(() => document.removeEventListener("pointermove", onMove));

    const fig = document.querySelector<HTMLElement>(".product-img");
    if (fig && !calm) {
      const tilt = (e: PointerEvent) => {
        const r = fig.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        fig.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
        fig.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
      };
      const reset = () => {
        fig.style.setProperty("--ry", "0deg");
        fig.style.setProperty("--rx", "0deg");
      };
      fig.addEventListener("pointermove", tilt);
      fig.addEventListener("pointerleave", reset);
      offs.push(() => {
        fig.removeEventListener("pointermove", tilt);
        fig.removeEventListener("pointerleave", reset);
      });
    }

    return () => offs.forEach((f) => f());
  }, []);

  return null;
}
