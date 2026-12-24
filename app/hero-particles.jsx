"use client";

import {useEffect,useRef} from "react";

export default function HeroParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const hero = canvas.parentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = {x: 0, y: 0, active: false};
    let particles = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let color;
    let accent;

    const draw = (elapsed = 0) => {
      context.clearRect(0, 0, width, height);
      const connectionDistance = width < 600 ? 112 : 155;

      for (const particle of particles) {
        particle.x += particle.vx * elapsed;
        particle.y += particle.vy * elapsed;
        if (particle.x < -12) particle.vx = Math.abs(particle.vx);
        if (particle.x > width + 12) particle.vx = -Math.abs(particle.vx);
        if (particle.y < -12) particle.vy = Math.abs(particle.vy);
        if (particle.y > height + 12) particle.vy = -Math.abs(particle.vy);
      }

      // Fade connections naturally as neighboring particles move apart.
      context.lineWidth = 0.45;
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const neighbor = particles[j];
          const distance = Math.hypot(particle.x - neighbor.x, particle.y - neighbor.y);
          if (distance >= connectionDistance) continue;

          context.strokeStyle = `rgba(${color},${0.22 * (1 - distance / connectionDistance)})`;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }

        if (pointer.active) {
          const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (distance < 145) {
            context.strokeStyle = `rgba(${accent},${0.25 * (1 - distance / 145)})`;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(pointer.x, pointer.y);
            context.stroke();
          }
        }

        context.fillStyle = `rgba(${particle.highlight ? accent : color},${particle.opacity})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const updatePalette = () => {
      const style = getComputedStyle(canvas);
      const dark = document.documentElement.dataset.theme === "dark";
      color = style.getPropertyValue("--particle-color").trim() || (dark ? "190,208,224" : "78,104,133");
      accent = style.getPropertyValue("--particle-accent").trim() || (dark ? "65,218,164" : "13,130,100");
      draw();
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.min(100, Math.max(24, Math.round(width * height / 11000)));
      particles = Array.from({length: count}, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 8 + Math.random() * 14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 0.6 + Math.random() * 1.25,
          opacity: 0.25 + Math.random() * 0.31,
          highlight: Math.random() < 0.18,
        };
      });
      pointer.active = false;
      updatePalette();
    };

    const animate = (time) => {
      const elapsed = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      draw(elapsed);
      frame = window.requestAnimationFrame(animate);
    };

    const syncMotion = () => {
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      pointer.active = false;
      draw();
      if (visible && !reducedMotion.matches) frame = window.requestAnimationFrame(animate);
    };

    const movePointer = (event) => {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
    };
    const clearPointer = () => { pointer.active = false; };

    resize();
    syncMotion();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    visibilityObserver.observe(hero);
    const themeObserver = new MutationObserver(updatePalette);
    themeObserver.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});
    reducedMotion.addEventListener("change", syncMotion);
    hero.addEventListener("pointermove", movePointer, {passive: true});
    hero.addEventListener("pointerleave", clearPointer);
    hero.addEventListener("pointercancel", clearPointer);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      reducedMotion.removeEventListener("change", syncMotion);
      hero.removeEventListener("pointermove", movePointer);
      hero.removeEventListener("pointerleave", clearPointer);
      hero.removeEventListener("pointercancel", clearPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true"/>;
}
