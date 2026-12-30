"use client";
import {useRef} from "react";
import {Moon,Sun} from "lucide-react";

export default function ThemeToggle() {
  const activeTransition = useRef(null);

  const toggleTheme = (event) => {
    if (activeTransition.current) return;

    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("playon-theme", next); } catch {}
    };

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const transition = document.startViewTransition(applyTheme);
    activeTransition.current = transition;

    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 800,
          easing: "cubic-bezier(.4,0,.2,1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    }).catch(() => transition.skipTransition());

    const clearTransition = () => {
      activeTransition.current = null;
    };
    transition.finished.then(clearTransition, clearTransition);
  };

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} title="Switch color mode">
      <span className="theme-toggle-dark">
        <Moon size={18} strokeWidth={1.9} aria-hidden="true"/>
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="theme-toggle-light">
        <Sun size={18} strokeWidth={1.9} aria-hidden="true"/>
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
