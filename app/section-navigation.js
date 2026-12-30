"use client";

import {useEffect, useLayoutEffect, useRef, useState} from "react";

export function useActiveSection(sectionSelector, initialSection, enabled = true) {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    if (!enabled) return;

    const sections = [...document.querySelectorAll(sectionSelector)];
    const header = document.querySelector("header");
    if (!sections.length || !header) return;

    let frame = 0;
    const syncSection = () => {
      frame = 0;
      const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const scrollMargin = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0;
      const activationLine = Math.max(header.offsetHeight + 12, window.innerHeight * .3, scrollPadding + scrollMargin + 1);
      let current = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        current = section;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY >= maxScroll - 2) {
        current = sections[sections.length - 1];
      }

      setActiveSection(`#${current.id}`);
    };

    const scheduleSync = () => {
      if (!frame) frame = window.requestAnimationFrame(syncSection);
    };

    const observer = new ResizeObserver(scheduleSync);
    sections.forEach(section => observer.observe(section));
    syncSection();
    window.addEventListener("scroll", scheduleSync, {passive: true});
    window.addEventListener("resize", scheduleSync);
    window.addEventListener("hashchange", scheduleSync);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("hashchange", scheduleSync);
    };
  }, [enabled, sectionSelector]);

  return activeSection;
}

export function useNavIndicator(activeSection, expanded) {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const updateIndicator = () => {
      const link = nav.querySelector('[aria-current="location"]');
      if (!link || !nav.getClientRects().length) {
        nav.dataset.indicatorVisible = "false";
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      nav.style.setProperty("--indicator-x", `${linkRect.left - navRect.left + linkRect.width / 2}px`);
      nav.style.setProperty("--indicator-y", `${linkRect.top - navRect.top - 6}px`);
      nav.dataset.indicatorVisible = "true";
    };

    updateIndicator();
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [activeSection, expanded]);

  return navRef;
}
