"use client";
import {useState,useRef,useEffect,useLayoutEffect} from "react";
import {flushSync} from "react-dom";
import Link from "next/link";
import {ArrowUp,ArrowUpRight,Asterisk,House,LayoutGrid,Menu,Minus,Moon,Palette,Plus,Sun,Telescope,Unplug,X} from "lucide-react";

const highlights = [
  "creativity",
  "ideas",
  "colors",
  "typography",
  "imagination",
  "possibilities",
];

const LIGHTBOX_DURATION=800;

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
  ["Sunny Side","Brand Identity · Art Direction","A bright, rounded sun doubles as a flower for a neighborhood brunch spot. It travels from the window sign to takeaway cups and menus."],
  ["Stillform","Packaging Design · Brand Identity","A concept for a daily skincare range with minimal typography, earthy colors and sculptural packaging."],
  ["Fieldnote","Web Design · Art Direction","An editorial website concept that uses a flexible layout and expressive color to present stories about the outdoors."],
  ["Kinetic","Motion Design · Brand Identity","A concept for a movement studio with an energetic wordmark, rhythmic patterns and a bold digital identity."],
  ["Goodday","Art Direction · Packaging Design","A playful campaign concept for a morning coffee brand, built around warm colors and optimistic typography."],
  ["Tideway","Web Design · Brand Identity","A coastal travel concept with a flowing visual identity, ocean-inspired colors and a simple digital journey for discovering new destinations."]
];
function Logo({href="#home"}) {
  return (
    <a href={href} className="logo" aria-label="FlyOn home">
      <span className="logo-mark" aria-hidden="true"/>
      <span>FlyOn</span>
    </a>
  );
}
function ThemeToggle() {
  const activeTransition = useRef(null);

  const toggleTheme = (event) => {
    if (activeTransition.current) return;

    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("flyon-theme", next); } catch {}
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
function Artwork({id}){
 let content;
 switch(id){
  case 0:
    content=<><img src="/loop.webp" alt=""/>Orbit</>;
    break;
  case 1:
    content=<>{["Peach","Lemon","Berry"].map(t=><div className="can" key={t}>mello<small>{t} soda</small></div>)}</>;
    break;
  case 2:
    content=<><i/>Forma</>;
    break;
  case 3:
    content=<><img src="/spark.webp" alt=""/>Sunny<br/>Side</>;
    break;
  case 4:
    content=<div className="stillform-products">
      <div className="stillform-box"><strong>stillform</strong><small>DAILY SKINCARE</small></div>
      <div className="stillform-bottle"><strong>stillform</strong><small>01 / DAILY WASH</small></div>
    </div>;
    break;
  case 5:
    content=<div className="fieldnote-screen">
      <div className="fieldnote-top"><span>fieldnote.</span><span>JOURNAL · 01</span></div>
      <div className="fieldnote-story"><span>Go<br/>further.</span><i/></div>
      <div className="fieldnote-caption">STORIES FROM THE OUTSIDE</div>
    </div>;
    break;
  case 6:
    content=<div className="kinetic-word">kinetic<span>BUILT TO MOVE</span></div>;
    break;
  case 7:
    content=<div className="goodday-poster"><span>good<br/>day.</span><small>GOOD COFFEE, GOOD DAYS.</small><i/></div>;
    break;
  case 8:
    content=<div className="tideway-card"><div className="tideway-mark"><i/><i/><i/></div><strong>tideway</strong><small>FOLLOW THE COAST.</small></div>;
    break;
  default:
    content=projects[id][0];
 }
 return <div className={"art art"+id} aria-hidden="true">{content}</div>;
}
function ServiceAccordion({title,description,index,open,onToggle}){
 const panelId=`service-panel-${index}`;

 return <div className="service-item" data-reveal={Math.min(index+2,4)}>
  <button type="button" className="service-trigger" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
   <span>{title}</span>
   <span className="service-indicator" aria-hidden="true">
    <Plus className="service-expand"/>
    <Minus className="service-collapse"/>
   </span>
  </button>
  <div id={panelId} className="service-panel" aria-hidden={!open}>
   <div className="service-panel-inner"><p>{description}</p></div>
  </div>
 </div>;
}
export default function FlyOnPage({allProjects=false}){
 const [menu,setMenu]=useState(false),[active,setActive]=useState(0);
 const [activeSection,setActiveSection]=useState(allProjects?"#work":"");
 const [selectedCategory,setSelectedCategory]=useState(null);
 const [openService,setOpenService]=useState(null);
 const dialog=useRef(null);
 const lightboxCloseTimer=useRef(null);
 const navRef=useRef(null);
 const workGrid=useRef(null);
 const workTransition=useRef(null);
 const visibleProjects=allProjects?projects:projects.slice(0,6);
 const {updateHeroGlow,hideHeroGlow}=useHeroGlow();
 useScrollReveal();
 useEffect(()=>{
   const close=e=>{if(e.key==="Escape")setMenu(false)};
   window.addEventListener("keydown",close);
   return ()=>window.removeEventListener("keydown",close);
 },[]);
 useEffect(()=>{
   if(allProjects) return;
   const sections=[...document.querySelectorAll("main > section[id], footer[id]")];
   const header=document.querySelector("header");
   let frame=0;

   const syncSection=()=>{
     frame=0;
     const activationLine=Math.max(header.offsetHeight+12,window.innerHeight*.3);
     let current=sections[0];

     for(const section of sections){
       if(section.getBoundingClientRect().top>activationLine) break;
       current=section;
     }

     const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
     if(maxScroll>0 && window.scrollY>=maxScroll-2){
       current=sections[sections.length-1];
     }

     setActiveSection("#"+current.id);
   };

   const scheduleSync=()=>{
     if(!frame) frame=window.requestAnimationFrame(syncSection);
   };

   const observer=new ResizeObserver(scheduleSync);
   sections.forEach(section=>observer.observe(section));
   syncSection();
   window.addEventListener("scroll",scheduleSync,{passive:true});
   window.addEventListener("resize",scheduleSync);
   window.addEventListener("hashchange",scheduleSync);

   return ()=>{
     observer.disconnect();
     window.cancelAnimationFrame(frame);
     window.removeEventListener("scroll",scheduleSync);
     window.removeEventListener("resize",scheduleSync);
     window.removeEventListener("hashchange",scheduleSync);
   };
 },[allProjects]);
 useLayoutEffect(()=>{
   const nav=navRef.current;
   const updateIndicator=()=>{
     const link=nav.querySelector('[aria-current="location"]');
     if(!link || !nav.getClientRects().length){
       nav.dataset.indicatorVisible="false";
       return;
     }

     const navRect=nav.getBoundingClientRect();
     const linkRect=link.getBoundingClientRect();
     nav.style.setProperty("--indicator-x",`${linkRect.left-navRect.left+linkRect.width/2}px`);
     nav.style.setProperty("--indicator-y",`${linkRect.top-navRect.top-6}px`);
     nav.dataset.indicatorVisible="true";
   };

   updateIndicator();
   const observer=new ResizeObserver(updateIndicator);
   observer.observe(nav);
   nav.querySelectorAll("a").forEach(link=>observer.observe(link));
   return ()=>observer.disconnect();
 },[activeSection,menu]);
 useEffect(()=>()=>{
   const transition=workTransition.current;
   workTransition.current=null;
   transition?.skipTransition();
   if(transition) delete document.documentElement.dataset.workFilterTransition;
 },[]);
 useEffect(()=>()=>window.clearTimeout(lightboxCloseTimer.current),[]);
 const openProject=(index)=>{
   const modal=dialog.current;
   if(modal.open) return;

   flushSync(()=>setActive(index));
   modal.showModal();
   modal.getBoundingClientRect();
   modal.dataset.visible="true";
 };
 const closeProject=()=>{
   const modal=dialog.current;
   if(!modal.open || lightboxCloseTimer.current!==null) return;

   delete modal.dataset.visible;
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
     modal.close();
     return;
   }

   lightboxCloseTimer.current=window.setTimeout(()=>{
     lightboxCloseTimer.current=null;
     if(modal.open) modal.close();
   },LIGHTBOX_DURATION);
 };
 const selectCategory=(category)=>{
   if(category===selectedCategory && !workTransition.current) return;
   if(!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches){
     setSelectedCategory(category);
     return;
   }

   workTransition.current?.skipTransition();
   const root=document.documentElement;
   root.dataset.workFilterTransition="true";

   const transition=document.startViewTransition(()=>{
     if(workTransition.current!==transition) return;
     flushSync(()=>setSelectedCategory(category));

     for(const project of workGrid.current.querySelectorAll(".work-project:not([hidden])")){
       const bounds=project.getBoundingClientRect();
       if(bounds.bottom>0 && bounds.top<window.innerHeight){
         project.dataset.revealState="complete";
       }
     }
   });

   workTransition.current=transition;
   transition.ready.catch(()=>{});
   const clearTransition=()=>{
     if(workTransition.current!==transition) return;
     workTransition.current=null;
     delete root.dataset.workFilterTransition;
   };
   transition.finished.then(clearTransition,clearTransition);
 };
 return <>
 <header onClick={e=>{if(e.target.closest("a"))setMenu(false)}}>
  <Logo href={allProjects?"/#home":"#home"}/>
  <nav ref={navRef} className={menu?"open":""}>{["Work","Services","About","Contact"].map(t=>{
    const href="#"+t.toLowerCase();
    return <a key={t} href={allProjects?`/${href}`:href} aria-current={activeSection===href?"location":undefined}>{t}</a>;
  })}</nav>
  <div className="nav-actions">
    <ThemeToggle/>
    <a className="btn btn-dark" href={allProjects?"/#contact":"#contact"}>Let’s talk</a>
    <button className="md:hidden nav-menu" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={24} strokeWidth={1.9} aria-hidden="true"/>:<Menu size={24} strokeWidth={1.9} aria-hidden="true"/>}</button>
  </div>
 </header>
 <main className={allProjects?"projects-page":undefined}>
  {!allProjects && <>
  <section
    id="home"
    className="hero"
    onPointerMove={updateHeroGlow}
    onPointerLeave={hideHeroGlow}
    onPointerCancel={hideHeroGlow}
  >
   <a href="#about" className="badge label"><Telescope size={16} strokeWidth={1.9} aria-hidden="true"/>Creative Design Studio</a>
   <h1 aria-label="We love to play with creativity">
     <span className="hero-title-line">We love to play</span><br/>
     <span className="hero-highlight-line" aria-hidden="true">with <RotatingHighlight/></span>
   </h1>
   <p>Design isn't just about making something look beautiful. It's a process of turning ideas into visual experiences that grab attention, communicate messages clearly, and leave a strong impression.</p>
   <div className="hero-actions flex gap-3"><a className="btn btn-primary" href="#contact">Start a project <Unplug size={21} strokeWidth={1.9} aria-hidden="true"/></a><a className="btn outlineBtn" href="#work">See our work <Palette size={19} strokeWidth={1.9} aria-hidden="true"/></a></div>
  </section>
  <div className="ticker" aria-hidden="true" data-reveal="0">{[0,1].map(i=><div key={i}>{services.map(([t])=><span key={t}>{t}<Asterisk /></span>)}</div>)}</div>
  </>}
  <section id="work" className="blockSection">
   {allProjects? <>
    <Link className="projects-back" href="/#work" data-reveal="0"><House size={19} strokeWidth={1.9} aria-hidden="true"/>Back</Link>
    <h1 data-reveal="1">What we've done</h1>
   </>: <>
    <div className="label" data-reveal="0"><span className="section-number">01</span> / Selected work</div><h2 data-reveal="1">Explore our work</h2>
   </>}
   <div className="work-filters" role="group" aria-label="Filter work by service" data-reveal="2">
    {[null,...services.map(([title])=>title)].map(category=><button
      key={category ?? "all"}
      type="button"
      aria-pressed={selectedCategory===category}
      onClick={()=>selectCategory(category)}
    >{category ?? "All work"}</button>)}
   </div>
   <div ref={workGrid} className="grid md:grid-cols-2 gap-4 work-gallery-grid">{visibleProjects.map(([title,type,description],i)=>
    <button key={title} className="work-project text-left" style={{"--project-transition-name":`work-project-${i}`}} aria-label={`${title} ${type}`} hidden={selectedCategory!==null && !type.split(" · ").includes(selectedCategory)} data-reveal={i % 2 === 0 ? "2" : "3"} onClick={()=>openProject(i)}>
     <Artwork id={i}/>
     <div className="project-card-overlay">
      <span className="project-card-icon"><Plus size={24} strokeWidth={1.9} aria-hidden="true"/></span>
      <div className="project-card-content">
       <span className="project-card-title">{title}</span>
       <div className="project-card-description" aria-hidden="true"><div><p>{description}</p></div></div>
      </div>
     </div>
    </button>)}</div>
   {!allProjects && <div className="work-more" data-reveal="2"><Link className="btn" href="/projects">See all projects <LayoutGrid size={19} strokeWidth={1.9} aria-hidden="true"/></Link></div>}
  </section>
  {!allProjects && <>
  <section id="services" className="blockSection bg-secondary">
   <div className="label" data-reveal="0"><span className="section-number">02</span> / Services</div><h2 data-reveal="1">What we do</h2>
   {services.map(([t,d],i)=><ServiceAccordion key={t} title={t} description={d} index={i} open={openService===i} onToggle={()=>setOpenService(current=>current===i?null:i)}/>)}
  </section>
  <section id="about" className="blockSection">
   <div className="label" data-reveal="0"><span className="section-number">03</span> / About FlyOn</div><h2 data-reveal="1">Play is our process</h2>
   <p className="max-w-3xl text-xl md:text-3xl" data-reveal="2">We’re a creative design studio working with founders and marketing teams. We start with a conversation, explore ideas through sketches and prototypes, then test them where people will see them — on a shelf, on a screen, or out in the street.</p>
  </section>
  </>}
 </main>
 <footer className="blockSection" id="contact"><div className="label" data-reveal="0"><span className="section-number">04</span> / Contact</div><h2 data-reveal="1">Let’s talk</h2>
 <a className="btn btn-primary" data-reveal="2" href="mailto:hello@flyon.studio">hello@flyon.studio <ArrowUpRight size={19} strokeWidth={1.9} aria-hidden="true"/></a>
 <div className="mt-24 flex justify-between items-center" data-reveal="3"><Logo href={allProjects?"/#home":"#home"}/><a className="flex gap-2" href={allProjects?"#work":"#home"}>Back to top <ArrowUp size={19} strokeWidth={1.9} aria-hidden="true"/></a></div></footer>
 <dialog ref={dialog} style={{"--lightbox-duration":`${LIGHTBOX_DURATION}ms`}} aria-label={projects[active][0]} onCancel={e=>{e.preventDefault();closeProject()}} onClick={e=>{if(e.target===dialog.current)closeProject()}}>
 <article><Artwork id={active}/><div className="p-7"><h3 className="text-3xl font-bold mb-3">{projects[active][0]}</h3>{projects[active][2]}</div>
 <button className="absolute top-4 right-4 rounded-full bg-card size-10 grid place-items-center" aria-label="Close project" onClick={closeProject}><X size={24} strokeWidth={1.9} aria-hidden="true"/></button></article></dialog>
 </>
}
