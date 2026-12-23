"use client";

import { useEffect } from "react";

export default function HomeReveal() {
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll(".home-section [data-reveal]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return null;
}
