"use client";
import {useState,useRef,useEffect,useLayoutEffect} from "react";

const highlights = [
  "creativity",
  "ideas",
  "colors",
  "typography",
  "imagination",
  "possibilities",
];

function useHeroGlow() {
  const motion = useRef({x: 0, y: 0, targetX: 0, targetY: 0, frame: 0});

  useEffect(() => {
    const glow = motion.current;
    return () => {
      window.cancelAnimationFrame(glow.frame);
      glow.frame = 0;
    };
  }, []);

  const updateHeroGlow = (event) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = event.currentTarget;
    const bounds = hero.getBoundingClientRect();
    const glow = motion.current;
    glow.targetX = event.clientX - bounds.left;
    glow.targetY = event.clientY - bounds.top;

    const writePosition = () => {
      hero.style.setProperty("--glow-x", `${glow.x}px`);
      hero.style.setProperty("--glow-y", `${glow.y}px`);
    };

    if (!hero.hasAttribute("data-glow-active")) {
      glow.x = glow.targetX;
      glow.y = glow.targetY;
      writePosition();
      hero.dataset.glowActive = "true";
      return;
    }
    if (glow.frame) return;

    let lastTime = performance.now();
    const followCursor = (time) => {
      const smoothing = 1 - Math.exp(-Math.max(0, time - lastTime) / 100);
      lastTime = time;
      glow.x += (glow.targetX - glow.x) * smoothing;
      glow.y += (glow.targetY - glow.y) * smoothing;

      if (Math.hypot(glow.targetX - glow.x, glow.targetY - glow.y) < 0.5) {
        glow.x = glow.targetX;
        glow.y = glow.targetY;
        glow.frame = 0;
      } else {
        glow.frame = window.requestAnimationFrame(followCursor);
      }
      writePosition();
    };

    glow.frame = window.requestAnimationFrame(followCursor);
  };

  const hideHeroGlow = (event) => {
    window.cancelAnimationFrame(motion.current.frame);
    motion.current.frame = 0;
    event.currentTarget.removeAttribute("data-glow-active");
  };

  return {updateHeroGlow, hideHeroGlow};
}

function useScrollReveal() {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll("[data-reveal]");
    const enterObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.target.dataset.revealState !== "pending") continue;
        entry.target.dataset.revealState = entry.target.contains(document.activeElement)
          ? "complete"
          : "visible";
      }
    }, {threshold: 0.01, rootMargin: "12px 0px"});

    // Reset beyond the entrance margin so the slide-up cannot retrigger at an edge.
    const exitObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.dataset.revealState = "pending";
        }
      }
    }, {rootMargin: "44px 0px"});

    for (const element of elements) {
      element.dataset.revealState = "pending";
      enterObserver.observe(element);
      exitObserver.observe(element);
    }

    const revealFocusedElement = (event) => {
      const element = event.target.closest("[data-reveal]");
      if (!element) return;
      element.dataset.revealState = "complete";
    };

    document.addEventListener("focusin", revealFocusedElement);
    return () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
      document.removeEventListener("focusin", revealFocusedElement);
      for (const element of elements) {
        delete element.dataset.revealState;
      }
    };
  }, []);
}

function RotatingHighlight() {
  const [rotation, setRotation] = useState(0);
  const highlightRef = useRef(null);
  const measureRef = useRef(null);
  const current = rotation % highlights.length;
  const previous = (current + highlights.length - 1) % highlights.length;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const updateTimer = () => {
      window.clearInterval(timer);
      if (!preference.matches) {
        timer = window.setInterval(() => setRotation(value => value + 1), 2500);
      }
    };

    updateTimer();
    preference.addEventListener("change", updateTimer);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener("change", updateTimer);
    };
  }, []);

  useLayoutEffect(() => {
    const measure = measureRef.current;
    const highlight = highlightRef.current;
    const updateWidth = () => {
      highlight.style.width = measure.getBoundingClientRect().width + "px";
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [current]);

  return (
    <span className="rotating-highlight" ref={highlightRef}>
      <span className="rotating-measure" ref={measureRef}>{highlights[current]}</span>
      <span className="rotating-viewport">
        {rotation > 0 && (
          <span key={rotation - 1} className="rotating-word is-leaving">
            {highlights[previous]}
          </span>
        )}
        <span key={rotation} className={`rotating-word is-current${rotation > 0 ? " is-entering" : ""}`}>
          {highlights[current]}
        </span>
      </span>
    </span>
  );
}

const services = [
  ["Brand Identity","From naming and positioning to logos, typography and brand guidelines, we build a visual language your team can use every day."],
  ["Packaging Design","We develop packaging concepts, illustrations, label systems and print-ready artwork across your product range."],
  ["Web Design","We map user journeys, prototype interactions and create responsive websites with reusable design components."],
  ["Motion Design","We bring identities to life with animated logos, product loops and motion guidelines for digital channels."],
  ["Art Direction","We shape campaign concepts, plan shoots and direct photography and illustration across print and digital."],
];
const projects = [
  ["Orbit","Brand Identity · Motion Design","A ribbed ring becomes a moving letter O for an electronic music platform. Its grooves echo the texture of a vinyl record."],
  ["Mello","Packaging Design · Art Direction","Soft lettering and juicy color pairings distinguish flavors for a sparkling fruit drink. A single oversized wordmark wraps each can."],
  ["Forma","Web Design · Brand Identity","A modular grid for an architecture practice lets each building set the pace of the page. The geometric symbol echoes its concrete facades."],
  ["Sunny Side","Brand Identity · Art Direction","A bright, rounded sun doubles as a flower for a neighborhood brunch spot. It travels from the window sign to takeaway cups and menus."]
];
function Arrow({angle=0}){
 return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" style={{transform:"rotate("+angle+"deg)"}} aria-hidden="true"><path d="M3 12H21M13 4L21 12 13 20"/></svg>
}
function Logo(){
 return <a href="#home" className="logo" aria-label="PlayOn home"><svg width="37" height="38" viewBox="0 0 40 40" fill="currentColor"><path d="M2 7Q2 2 7 5L25 17Q29 20 25 23L7 35Q2 38 2 33Z"/><path d="M16 5Q16 1 20 4L38 17Q42 20 38 23L20 36Q16 39 16 35V32L30 22Q33 20 30 18L16 8Z"/></svg>PlayOn<sup>®</sup></a>
}
function ThemeToggle() {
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
          duration: 650,
          easing: "cubic-bezier(.22,1,.36,1)",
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
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.8 14.3A8.8 8.8 0 0 1 9.7 3.2 9.1 9.1 0 1 0 20.8 14.3Z"/>
        </svg>
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="theme-toggle-light">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>
        </svg>
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
function Artwork({id}){
 return <div className={"art art"+id} aria-hidden="true">
 {id===0?<><img src="/loop.webp" alt=""/>Orbit</>:id===1?<>{["Peach","Lemon","Berry"].map(t=><div className="can" key={t}>mello<small>{t} soda</small></div>)}</>:id===2?<><i/>Forma</>:<><img src="/spark.webp" alt=""/>Sunny<br/>Side</>}
 </div>
}
export default function Home(){
 const [menu,setMenu]=useState(false),[active,setActive]=useState(0);
 const dialog=useRef(null);
 const {updateHeroGlow,hideHeroGlow}=useHeroGlow();
 useScrollReveal();
 useEffect(()=>{
   const close=e=>{if(e.key==="Escape")setMenu(false)};
   window.addEventListener("keydown",close);
   return ()=>window.removeEventListener("keydown",close);
 },[]);
 return <>
 <header onClick={e=>{if(e.target.closest("a"))setMenu(false)}}>
  <Logo/>
  <nav className={menu?"open":""}>{["Work","Services","About","Contact"].map(t=><a key={t} href={"#"+t.toLowerCase()}>{t}</a>)}</nav>
  <div className="nav-actions">
    <ThemeToggle/>
    <a className="btn btn-dark" href="#contact">Let’s talk <Arrow angle={-45}/></a>
    <button className="md:hidden text-2xl nav-menu" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"×":"☰"}</button>
  </div>
 </header>
 <main>
  <section
    id="home"
    className="hero"
    onPointerMove={updateHeroGlow}
    onPointerLeave={hideHeroGlow}
    onPointerCancel={hideHeroGlow}
  >
   <a href="#about" className="badge label"><span/>Creative Design Studio</a>
   <h1 aria-label="We love to play with creativity">
     <span className="hero-title-line">We love to play</span><br/>
     <span className="hero-highlight-line" aria-hidden="true">with <RotatingHighlight/></span>
   </h1>
   <p>PlayOn is a creative studio crafting bold visual identities, packaging, and digital experiences for ambitious brands.</p>
   <div className="hero-actions flex gap-3"><a className="btn btn-primary" href="#contact">Let’s talk <Arrow angle={-45}/></a><a className="btn outlineBtn" href="#work">See our work <Arrow angle={90}/></a></div>
  </section>
  <div className="ticker" aria-hidden="true" data-reveal="0">{[0,1].map(i=><div key={i}>{services.map(([t])=><span key={t}>{t}<b>✳</b></span>)}</div>)}</div>
  <section id="work" className="blockSection">
   <div className="label" data-reveal="0">01 / Concept portfolio</div><h2 data-reveal="1">Selected work.</h2>
   <div className="grid md:grid-cols-2 gap-x-6 gap-y-12">{projects.map(([title,type],i)=>
    <button key={title} className="text-left" data-reveal={i % 2 === 0 ? "2" : "3"} onClick={()=>{setActive(i);dialog.current.showModal()}}>
     <Artwork id={i}/><div className="flex justify-between items-center mt-4 text-2xl font-bold">{title}<Arrow angle={-45}/></div><p>{type}</p>
    </button>)}</div>
  </section>
  <section id="services" className="blockSection bg-secondary">
   <div className="label" data-reveal="0">02 / Services</div><h2 data-reveal="1">What we do.</h2>
   {services.map(([t,d],i)=><details key={t} data-reveal={Math.min(i + 2, 4)}><summary>{t}</summary><p>{d}</p></details>)}
  </section>
  <section id="about" className="blockSection">
   <div className="label" data-reveal="0">03 / About PlayOn</div><h2 data-reveal="1">Play is our process.</h2>
   <p className="max-w-3xl text-xl md:text-3xl" data-reveal="2">We’re a creative design studio working with founders and marketing teams. We start with a conversation, explore ideas through sketches and prototypes, then test them where people will see them — on a shelf, on a screen, or out in the street.</p>
  </section>
 </main>
 <footer className="blockSection" id="contact"><div className="label" data-reveal="0">04 / Contact</div><h2 data-reveal="1">Let’s talk.</h2>
 <a className="btn btn-primary" data-reveal="2" href="mailto:hello@playon.studio">hello@playon.studio <Arrow angle={-45}/></a>
 <div className="mt-24 flex justify-between items-center" data-reveal="3"><Logo/><a className="flex gap-2" href="#home">Back to top <Arrow angle={-90}/></a></div></footer>
 <dialog ref={dialog} aria-label={projects[active][0]} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <article><Artwork id={active}/><div className="p-7"><h3 className="text-3xl font-bold mb-3">{projects[active][0]}</h3>{projects[active][2]}</div>
 <button className="absolute top-4 right-4 rounded-full bg-card size-10 text-2xl" aria-label="Close project" onClick={()=>dialog.current.close()}>×</button></article></dialog>
 </>
}
