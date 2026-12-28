"use client";
import {useState,useRef,useEffect,useLayoutEffect} from "react";
import {flushSync} from "react-dom";
import Image from "next/image";
import Link from "next/link";
import HeroParticles from "./hero-particles";
import {ArrowUp,ArrowUpRight,Asterisk,ChevronDown,ChevronLeft,ChevronRight,House,LayoutGrid,Mail,MapPin,Menu,MessageCircle,Minus,Moon,Palette,Plus,Sun,Telescope,Unplug,X} from "lucide-react";
import nineCommLogo from "../client_logo/9COMM.svg";
import bniLogo from "../client_logo/BNI.svg";
import gojekLogo from "../client_logo/GOJEK.svg";
import inkaLogo from "../client_logo/INKA.svg";
import inluLogo from "../client_logo/INLU 2022.svg";
import kementerianPuLogo from "../client_logo/KEMENTERIAN PU.svg";
import kkiLogo from "../client_logo/kki-consulting.png";
import matayaLogo from "../client_logo/MATAYA.svg";
import mrtLogo from "../client_logo/MRT JAKARTA.svg";
import pegadaianLogo from "../client_logo/PEGADAIAN.svg";
import pertaminaLogo from "../client_logo/PERTAMINA.svg";
import qcommLogo from "../client_logo/qcomm.png";
import saratogaLogo from "../client_logo/SARATOGA.svg";
import telkomselLogo from "../client_logo/TELKOMSEL.svg";
import toeanLogo from "../client_logo/TOEAN.svg";
import undpLogo from "../client_logo/UNDP.svg";
import valeLogo from "../client_logo/VALE INDONESIA.svg";

const clientLogos = [
  ["9COMM", nineCommLogo, 1.15],
  ["BNI", bniLogo, .82],
  ["Mataya", matayaLogo, 1.1],
  ["Pertamina", pertaminaLogo, 1.02],
  ["Saratoga", saratogaLogo, .98],
  ["Kementerian PU", kementerianPuLogo, .91],
  ["UNDP", undpLogo, .78],
  ["Gojek", gojekLogo, .91],
  ["INLU 2022", inluLogo, 1.16],
  ["Telkomsel", telkomselLogo, .98],
  ["KKI Consulting", kkiLogo, 1.16],
  ["MRT Jakarta", mrtLogo, .95],
  ["Pegadaian", pegadaianLogo, .95],
  ["INKA", inkaLogo, .83],
  ["QCOMM", qcommLogo, 1.1],
  ["Toean", toeanLogo, 1.04],
  ["Vale Indonesia", valeLogo, .79],
];

const clientTickerHold = 1800;
const clientTickerSlide = 500;
const clientTickerStep = clientTickerHold + clientTickerSlide;
const clientTickerDuration = clientLogos.length * clientTickerStep;

const clientTickerStops = clientLogos.flatMap((_,index)=>[0,.25,.5,.75,1].map(progress=>{
  const eased = progress * progress * (3 - 2 * progress);
  const distance = (index + eased) / clientLogos.length;
  const time = (index * clientTickerStep + clientTickerHold + progress * clientTickerSlide) / clientTickerDuration;
  return `${distance.toFixed(7)} ${(time * 100).toFixed(6)}%`;
}));
const clientTickerStyle = {
  "--client-ticker-count": clientLogos.length,
  "--client-ticker-duration": `${clientTickerDuration}ms`,
  "--client-ticker-timing": `linear(0 0%, ${clientTickerStops.join(", ")})`,
};

function balanceClientLogoGaps(track, repeatTrack) {
  const logos = [...track.querySelectorAll("img")];
  const repeats = repeatTrack.querySelectorAll("img");
  const margins = logos.map(logo=>{
    const slotWidth = logo.parentElement.getBoundingClientRect().width;
    return (slotWidth - logo.getBoundingClientRect().width) / 2;
  });
  const averageGap = 2 * margins.reduce((total,margin)=>total + margin,0) / margins.length;
  const gutter = Math.min(6, logos[0].parentElement.getBoundingClientRect().width * .02);
  const limits = margins.map(margin=>Math.max(0, margin - gutter));

  // Distribute the free space over the entire loop, including its seam.
  const offsets = [0];
  for(let i=1;i<margins.length;i++) {
    offsets.push(offsets[i-1] + averageGap - margins[i-1] - margins[i]);
  }
  const lower = Math.max(...offsets.map((offset,i)=>-limits[i] - offset));
  const upper = Math.min(...offsets.map((offset,i)=>limits[i] - offset));
  const center = (lower + upper) / 2;

  logos.forEach((logo,i)=>{
    const offset = Math.max(-limits[i], Math.min(limits[i], offsets[i] + center));
    const position = `${offset}px`;
    logo.style.setProperty("--client-logo-offset", position);
    repeats[i].style.setProperty("--client-logo-offset", position);
  });
}

const highlights = [
  "creativity",
  "ideas",
  "colors",
  "typography",
  "imagination",
  "possibilities",
];

const LIGHTBOX_DURATION=800;
const DETAIL_SCROLL_DURATION=800;
const SECTION_SCROLL_DURATION=800;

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
  {
    title: "Orbit", client: "Orbit", year: 2012,
    resultLabel: "pertaminastorage…",
    services: ["Brand Identity"],
    description: "A ribbed ring becomes a moving letter O for Orbit, an electronic music discovery platform. Its grooves echo the texture of a vinyl record, giving the identity a tactile quality that carries across album sleeves, posters, and digital screens.\n\nThe ring stretches, rotates, and changes scale as it moves between layouts, while a restrained palette of black and violet keeps the artwork recognizable. On the platform, clear typography and a modular grid give new releases, artist profiles, and curated playlists room to breathe. Each format uses the same visual elements at a different pace, from quiet moments in the interface to bold, full-frame campaign graphics.",
  },
  {
    title: "Mello", client: "Mello", year: 2021, resultUrl: "https://example.com",
    services: ["Packaging Design"],
    description: "Soft lettering and juicy color pairings distinguish the flavors of Mello, a sparkling fruit drink. A single oversized wordmark wraps each can, framed by peach, lemon, or berry tones. The flavor name sits just below the wordmark so it stays easy to spot when several cans are lined up on a shelf.\n\nEach flavor has a darker accent for small print and a lighter shade for photography backdrops. On multipacks and display cards, the cans can be arranged in alternating colors, with the repeated wordmark tying the range together.",
  },
  {
    title: "Forma", client: "Forma", year: 2022, resultUrl: "https://example.com",
    services: ["Web Design"],
    description: "A modular grid for Forma, an architecture practice, lets each building set the pace of the page. The geometric symbol echoes its concrete facades, and the muted palette gives materials and natural light room to stand out. Wide photographs establish the scale of a project before tighter crops show the details.\n\nEach case study uses the same framework for plans, captions, and project notes. On smaller screens, the page follows a simple sequence from the opening image to the site plan and material studies, with project credits grouped at the end.",
  },
  {
    title: "Sunny Side", client: "Sunny Side", year: 2023, resultUrl: "https://example.com",
    services: ["Brand Identity"],
    description: "A bright, rounded sun doubles as a flower for Sunny Side, a neighborhood brunch spot. It travels from the window sign to takeaway cups and menus, pairing with wide lettering and a palette of butter yellow and leafy green. The mark stays recognizable even when it is printed in a single color.\n\nMenus use the flower to mark seasonal specials, and takeaway stickers crop it into loose patterns. On social posts, a large type treatment makes the rotating dishes easy to read over close-up photographs from the kitchen.",
  },
  {
    title: "Stillform", client: "Stillform", year: 2024, resultUrl: "https://example.com",
    services: ["Packaging Design"],
    description: "Stillform is a concept for a daily skincare range with minimal typography, earthy colors, and sculptural packaging. The bottles share a simple silhouette, while subtle changes in tone distinguish the cleanser, moisturizer, and body wash. Product names and step numbers sit in the same position on every label.\n\nThe cartons carry that layout forward, with space for ingredients and directions on the back. In product photographs, soft side lighting picks out the curved shoulders of the bottles, and a warm, matte backdrop keeps the focus on the packaging.",
  },
  {
    title: "Fieldnote", client: "Fieldnote", year: 2022, resultUrl: "https://example.com",
    services: ["Web Design"],
    description: "Fieldnote is an editorial website concept for stories about the outdoors. A flexible grid gives photo essays, route notes, and interviews different amounts of space on the home page. Strong color blocks mark new sections, while a quieter palette carries through the longer articles.\n\nArticle pages make room for maps and practical notes alongside the main story. On mobile, captions stay close to their photographs, and compact topic labels make it easy to find related pieces about fieldcraft, local trails, and the people who spend time on them.",
  },
  {
    title: "Kinetic", client: "Kinetic", year: 2023, resultUrl: "https://example.com",
    services: ["Motion Design"],
    description: "Kinetic is a concept for a movement studio with an energetic wordmark and a bold digital identity. The lettering leans forward, and diagonal lines repeat at different intervals behind it. High-contrast colors keep the composition sharp in class announcements, timetable graphics, and short video clips.\n\nIn motion, the lines stretch and settle as the wordmark comes into focus. Short loops suit individual class announcements, while longer sequences leave enough time for schedules and instructor names to be read. The same frames can be used as stills for printed signs and posters.",
  },
  {
    title: "Goodday", client: "Goodday", year: 2024, resultUrl: "https://example.com",
    services: ["Art Direction"],
    description: "Goodday is a playful campaign concept for a morning coffee brand. Warm orange and cream set the tone, and the oversized wordmark sits alongside a sunburst that can expand to fill a poster. Short headlines and close-up photographs show familiar morning moments, from the first pour to coffee on the go.\n\nThe campaign applies the same palette and type to counter cards, cup sleeves, and social posts. Each format leaves a clear spot for the featured drink or offer, so the artwork can be updated as the menu changes.",
  },
  {
    title: "Tideway", client: "Tideway", year: 2025, resultUrl: "https://example.com",
    services: ["Web Design"],
    description: "Tideway is a coastal travel concept with a flowing visual identity and ocean-inspired colors. A wave motif guides the eye between destination photographs, town names, and short itinerary notes. The main browse page groups trips by coast and makes the key information easy to scan.\n\nEach destination page brings maps, photographs, and travel details into one place. On mobile, the shoreline imagery gives way to concise sections for getting there, choosing a route, and finding places to stop, making the guide useful while someone is already on the move.",
  },
];
const projectGalleryImages={
 Orbit:[
  {src:"/orbit-album.webp",alt:"Orbit vinyl record and album sleeve mockup"},
  {src:"/orbit-poster.webp",alt:"Orbit campaign poster mockups"},
  {src:"/orbit-digital.webp",alt:"Orbit music platform on a laptop and mobile phone"}
 ]
};
function formatVisitLabel(url) {
  if (url.length <= 32) return url;

  try {
    return new URL(url).hostname || url;
  } catch {
    return url;
  }
}
function Logo({href,onClick,interactive=false}) {
  return <a href={href} onClick={onClick} className={interactive?"logo logo-blocks":"logo"} aria-label="playon home">
    {interactive && <svg viewBox="155 120 2190 1452" aria-hidden="true">
      {Array.from({length:13},(_,index)=><use key={index} href={`/playon-logo-01.svg#block-${index + 1}`}/>)}
    </svg>}
  </a>;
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
    content=projects[id].title;
 }
 return <div className={"art art"+id} aria-hidden="true">{content}</div>;
}
function ServiceAccordion({title,description,index,open,onToggle}){
 const panelId=`service-panel-${index}`;

 return <div className="service-item" data-reveal={Math.min(index+2,4)}>
  <button type="button" className="service-trigger" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
   <span className="service-title">{title}</span>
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
export default function PlayonPage({allProjects=false}){
 const [menu,setMenu]=useState(false),[active,setActive]=useState(0);
 const [activeSection,setActiveSection]=useState(allProjects?"#work":"");
 const [selectedCategory,setSelectedCategory]=useState(null);
 const [openService,setOpenService]=useState(null);
 const [slidePosition,setSlidePosition]=useState(0);
 const [showScrollHint,setShowScrollHint]=useState(false);
 const dialog=useRef(null);
 const projectDetails=useRef(null);
 const detailScrollFrame=useRef(0);
 const sectionScrollFrame=useRef(0);
 const lightboxCloseTimer=useRef(null);
 const navRef=useRef(null);
 const clientTicker=useRef(null);
 const workGrid=useRef(null);
 const workTransition=useRef(null);
 const visibleProjects=allProjects?projects:projects.slice(0,6);
 const activeProject=projects[active];
 const galleryImages=projectGalleryImages[activeProject.title]??[];
 const slideCount=galleryImages.length+1;
 const activeSlide=(slidePosition+slideCount)%slideCount;
 useScrollReveal();
 useLayoutEffect(()=>{
   const ticker=clientTicker.current;
   if(!ticker) return;
   const [track,repeatTrack]=ticker.children;
   const balance=()=>balanceClientLogoGaps(track,repeatTrack);
   balance();
   const observer=new ResizeObserver(balance);
   observer.observe(ticker);
   track.querySelectorAll("img").forEach(logo=>observer.observe(logo));
   return ()=>observer.disconnect();
 },[allProjects]);
 useEffect(()=>{
   const stopScroll=()=>window.cancelAnimationFrame(sectionScrollFrame.current);
   const events=["wheel","touchstart","pointerdown","keydown","popstate","hashchange"];
   events.forEach(event=>window.addEventListener(event,stopScroll,{passive:true}));
   return ()=>{
     stopScroll();
     events.forEach(event=>window.removeEventListener(event,stopScroll));
   };
 },[]);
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
 useEffect(()=>()=>{
   window.clearTimeout(lightboxCloseTimer.current);
   window.cancelAnimationFrame(detailScrollFrame.current);
 },[]);
 useEffect(()=>{
   const modal=dialog.current;
   const details=projectDetails.current;
   const updateScrollHint=()=>{
     const scrollEnd=modal.scrollHeight-modal.clientHeight;
     const detailsStart=Math.min(details.offsetTop,scrollEnd);
     const scrollTop=modal.scrollTop;
     modal.toggleAttribute("data-details-view",scrollTop>2 && scrollTop>=detailsStart-2);
     setShowScrollHint(scrollEnd-scrollTop>2);
   };
   const observer=new ResizeObserver(updateScrollHint);
   observer.observe(modal);
   observer.observe(details);
   modal.addEventListener("scroll",updateScrollHint,{passive:true});
   updateScrollHint();
   return ()=>{
     observer.disconnect();
     modal.removeEventListener("scroll",updateScrollHint);
   };
 },[]);
 const openProject=(index)=>{
   const modal=dialog.current;
   if(modal.open) return;

   flushSync(()=>{
     setActive(index);
     setSlidePosition(0);
   });
   modal.removeAttribute("data-gallery-hover-ready");
   modal.removeAttribute("data-details-view");
   modal.showModal();
   modal.scrollTo({top:0,left:0,behavior:"instant"});
   modal.getBoundingClientRect();
   modal.dataset.visible="true";
 };
 const changeSlide=(direction)=>{
   const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   setSlidePosition(current=>{
     const next=current+direction;
     return reducedMotion?(next+slideCount)%slideCount:Math.max(-1,Math.min(slideCount,next));
   });
 };
 const settleWrappedSlide=(event)=>{
   const track=event.currentTarget;
   if(event.target!==track || event.propertyName!=="transform" || slidePosition===activeSlide) return;

   // The end clone matches the real slide, so repositioning is invisible.
   track.style.transition="none";
   flushSync(()=>setSlidePosition(activeSlide));
   track.getBoundingClientRect();
   track.style.removeProperty("transition");
 };
 const cancelDetailScroll=()=>{
   window.cancelAnimationFrame(detailScrollFrame.current);
   detailScrollFrame.current=0;
 };
 const scrollToProjectDetails=()=>{
   cancelDetailScroll();
   const modal=dialog.current;
   const details=projectDetails.current;
   const target=Math.min(details.offsetTop,modal.scrollHeight-modal.clientHeight);
   details.focus({preventScroll:true});
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
     modal.scrollTo({top:target,behavior:"instant"});
     return;
   }

   const start=modal.scrollTop;
   const startedAt=performance.now();
   const animateScroll=(time)=>{
     const progress=Math.min(Math.max((time-startedAt)/DETAIL_SCROLL_DURATION,0),1);
     const easedProgress=progress*progress*(3-2*progress);
     modal.scrollTo({top:start+(target-start)*easedProgress,behavior:"instant"});
     detailScrollFrame.current=progress<1?window.requestAnimationFrame(animateScroll):0;
   };
   detailScrollFrame.current=window.requestAnimationFrame(animateScroll);
 };
 const closeProject=()=>{
   const modal=dialog.current;
   if(!modal.open || lightboxCloseTimer.current!==null) return;

   cancelDetailScroll();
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
 const scrollToSection=event=>{
   if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   if(event.currentTarget.pathname!==window.location.pathname) return;
   const hash=event.currentTarget.hash;
   const section=document.getElementById(hash.slice(1));
   if(!section) return;

   event.preventDefault();
   window.cancelAnimationFrame(sectionScrollFrame.current);
   const root=document.documentElement;
   const start=window.scrollY;
   const scrollPadding=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
   const target=Math.max(0,Math.min(start+section.getBoundingClientRect().top-scrollPadding,root.scrollHeight-window.innerHeight));
   if(window.location.hash!==hash) window.history.pushState(null,"",hash);
   section.focus({preventScroll:true});
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || target===start){
     window.scrollTo({top:target,behavior:"instant"});
     return;
   }

   const startedAt=performance.now();
   const animateScroll=time=>{
     const progress=Math.min(Math.max((time-startedAt)/SECTION_SCROLL_DURATION,0),1);
     const easedProgress=progress*progress*(3-2*progress);
     window.scrollTo({top:start+(target-start)*easedProgress,behavior:"instant"});
     sectionScrollFrame.current=progress<1?window.requestAnimationFrame(animateScroll):0;
   };
   sectionScrollFrame.current=window.requestAnimationFrame(animateScroll);
 };
 const backToTop=<a className="btn btn-dark footer-back-top" href={allProjects?"#work":"#home"} onClick={scrollToSection} aria-label="Back to top">
  <ArrowUp size={19} strokeWidth={2.5} aria-hidden="true"/>
  <span className="footer-back-top-tooltip" aria-hidden="true">Back to top</span>
  <span className="footer-back-top-trails" aria-hidden="true">
   {[0, 800, 1600].map(offset=><span key={offset} style={{animationDelay:`-${offset}ms`}}><ArrowUp size={19} strokeWidth={2.5}/></span>)}
  </span>
 </a>;
 return <>
 <header onClick={e=>{if(e.target.closest("a"))setMenu(false)}}>
  <Logo href={allProjects?"/#home":"#home"} onClick={scrollToSection}/>
  <nav id="site-navigation" ref={navRef} className={menu?"open":""}>{["Work","Services","About","Contact"].map(t=>{
    const href="#"+t.toLowerCase();
    return <a key={t} href={allProjects?`/${href}`:href} onClick={scrollToSection} aria-current={activeSection===href?"location":undefined}>{t}</a>;
  })}</nav>
  <div className="nav-actions">
    <ThemeToggle/>
    <a className="btn btn-dark" href={allProjects?"/#contact":"#contact"} onClick={scrollToSection}>Let’s talk</a>
    <button type="button" className="md:hidden nav-menu" aria-label={menu?"Close menu":"Open menu"} aria-controls="site-navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={24} strokeWidth={1.9} aria-hidden="true"/>:<Menu size={24} strokeWidth={1.9} aria-hidden="true"/>}</button>
  </div>
 </header>
 <main className={allProjects?"projects-page":undefined}>
  {!allProjects && <>
  <section id="home" className="hero" tabIndex={-1}>
   <HeroParticles/>
   <a href="#about" className="badge label"><Telescope size={16} strokeWidth={1.9} aria-hidden="true"/>Creative Design Studio</a>
   <h1 aria-label="We love to play with creativity">
     <span className="hero-title-line">We love to play</span><br/>
     <span className="hero-highlight-line" aria-hidden="true">with <RotatingHighlight/></span>
   </h1>
   <p>Design isn't just about making something look beautiful. It's a process of turning ideas into visual experiences that grab attention, communicate messages clearly, and leave a strong impression.</p>
   <div className="hero-actions flex gap-3"><a className="btn btn-primary" href="#contact" onClick={scrollToSection}>Start a project <Unplug size={21} strokeWidth={1.9} aria-hidden="true"/></a><a className="btn outlineBtn" href="#work" onClick={scrollToSection}>See our work <Palette size={19} strokeWidth={1.9} aria-hidden="true"/></a></div>
  </section>
  <section className="client-section" aria-labelledby="client-heading">
   <div className="client-section-heading">
    <div className="label"><span className="section-number">01</span> / Various clients</div>
    <h2 id="client-heading">We work with</h2>
   </div>
   <div className="ticker project-ticker" ref={clientTicker} style={clientTickerStyle}>
    {[0,1].map(i=><div key={i} aria-hidden={i===1?true:undefined}>
     {clientLogos.map(([name,logo,scale])=>{
      const ratio=logo.width/logo.height;
      return <span key={name} style={{"--client-logo-scale":scale,"--client-logo-ratio":ratio,"--client-logo-mobile-scale":Math.sqrt(ratio*scale)}}><Image src={logo} alt={i===0?name:""} unoptimized/></span>;
     })}
    </div>)}
   </div>
  </section>
  </>}
  <section id="work" className="blockSection" tabIndex={-1}>
   {allProjects? <>
    <Link className="projects-back" href="/#work" data-reveal="0"><House size={19} strokeWidth={1.9} aria-hidden="true"/><span>Back</span></Link>
    <h1 data-reveal="1">What we've done</h1>
   </>: <>
    <div className="label" data-reveal="0"><span className="section-number">02</span> / Selected work</div><h2 data-reveal="1">Explore our work</h2>
   </>}
   <div className="work-filters" role="group" aria-label="Filter work by service" data-reveal="2">
    {[null,...services.map(([title])=>title)].map(category=><button
      key={category ?? "all"}
      type="button"
      aria-pressed={selectedCategory===category}
      onClick={()=>selectCategory(category)}
    >{category ?? (allProjects ? "All work" : "Selected")}</button>)}
   </div>
   <div ref={workGrid} className={`grid md:grid-cols-2 gap-4 work-gallery-grid${!allProjects && selectedCategory===null?" work-gallery-selected":""}`}>{visibleProjects.map(({title,services,description},i)=>
    <button key={title} className="work-project text-left" style={{"--project-transition-name":`work-project-${i}`}} aria-label={`${title} ${services.join(" · ")}`} hidden={selectedCategory!==null && !services.includes(selectedCategory)} data-reveal={i % 2 === 0 ? "2" : "3"} onClick={()=>openProject(i)}>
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
  <section id="services" className="blockSection bg-secondary" tabIndex={-1}>
   <div className="label" data-reveal="0"><span className="section-number">03</span> / Services</div><h2 data-reveal="1">What we do</h2>
   {services.map(([t,d],i)=><ServiceAccordion key={t} title={t} description={d} index={i} open={openService===i} onToggle={()=>setOpenService(current=>current===i?null:i)}/>)}
  </section>
  <section id="about" className="blockSection" tabIndex={-1}>
   <div className="label" data-reveal="0"><span className="section-number">04</span> / About Playon</div><h2 data-reveal="1">Play is our process</h2>
   <p className="max-w-3xl text-xl md:text-3xl lg:max-w-[52rem]" data-reveal="2">
    Established in 2020, we are a creative design studio<br className="hidden lg:block"/>{" "}
    dedicated to transforming ideas into meaningful<br className="hidden lg:block"/>{" "}
    visual experiences. From branding to visual identity<br className="hidden lg:block"/>{" "}
    and corporate reporting, we specialize in creating<br className="hidden lg:block"/>{" "}
    high-quality annual reports and sustainability reports<br className="hidden lg:block"/>{" "}
    that balance visual appeal, clarity, and purpose.<br className="hidden lg:block"/>{" "}
    We believe creativity thrives through exploration and<br className="hidden lg:block"/>{" "}
    experimentation, because <strong className="whitespace-nowrap text-[color:var(--palette-gold)]">we love to play</strong>.
   </p>
  </section>
  </>}
 </main>
 <footer className="blockSection" id="contact" tabIndex={-1}>
 <div className="label" data-reveal="0"><span className="section-number">05</span> / Contact</div>
 <div className="footer-heading" data-reveal="1">
  <h2>Get in touch</h2>
  {backToTop}
 </div>
 <div className="footer-contact">
  <div data-reveal="2"><Logo href={allProjects?"/#home":"#home"} onClick={scrollToSection} interactive/></div>
  <div className="footer-contact-details" data-reveal="3">
  <ul className="footer-contact-links" role="list">
   <li><a href="https://www.google.com/maps/search/?api=1&query=Jakarta%2C%20Indonesia"><MapPin size={20} aria-hidden="true"/>Jakarta, Indonesia</a></li>
   <li><a href="https://wa.me/6281807578063"><MessageCircle size={20} aria-hidden="true"/>+62 81807578063</a></li>
   <li><a href="mailto:playon.studio@gmail.com"><Mail size={20} aria-hidden="true"/>playon.studio@gmail.com</a></li>
  </ul>
  {backToTop}
  </div>
 </div>
 <div className="ticker footer-ticker" aria-hidden="true" data-reveal="0">{[0,1].map(i=><div key={i}>{services.map(([t])=><span key={t}>{t}<Asterisk /></span>)}</div>)}</div>
 <div className="footer-meta">
  <small>© 2026 Playon. All rights reserved.</small>
  <span>Creative Design Studio</span>
 </div>
 </footer>
 <dialog ref={dialog} style={{"--lightbox-duration":`${LIGHTBOX_DURATION}ms`}} aria-label={activeProject.title} onCancel={e=>{e.preventDefault();closeProject()}} onClick={e=>{if(e.target===dialog.current)closeProject()}} onWheel={cancelDetailScroll} onTouchStart={cancelDetailScroll} onKeyDown={e=>{
   cancelDetailScroll();
   if(slideCount>1 && (e.key==="ArrowLeft" || e.key==="ArrowRight")){
     e.preventDefault();
     changeSlide(e.key==="ArrowRight"?1:-1);
   }
 }}>
 <article>
  <div className="lightbox-close-anchor">
   <button className="lightbox-close absolute top-4 right-4 rounded-full grid place-items-center" aria-label="Close project" onClick={closeProject}><X size={18} strokeWidth={1.9} aria-hidden="true"/></button>
  </div>
  <div className="lightbox-gallery" role="group" aria-label="Project images" onPointerMove={event=>{
   if(event.pointerType!=="touch") dialog.current.toggleAttribute("data-gallery-hover-ready",true);
  }}>
   <div className="lightbox-track" style={{transform:`translateX(${-(slidePosition+(slideCount>1?1:0))*100}%)`}} onTransitionEnd={settleWrappedSlide}>
    {slideCount>1 && <div className="lightbox-slide" aria-hidden="true"><img src={galleryImages.at(-1).src} alt=""/></div>}
    <div className="lightbox-slide" aria-hidden={activeSlide!==0} role="img" aria-label={`${activeProject.title} project artwork`}><Artwork id={active}/></div>
    {galleryImages.map(({src,alt},i)=><div className="lightbox-slide" key={src} aria-hidden={activeSlide!==i+1}><img src={src} alt={alt}/></div>)}
    {slideCount>1 && <div className="lightbox-slide" aria-hidden="true"><Artwork id={active}/></div>}
   </div>
   {slideCount>1 && <>
    <button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous image" onClick={()=>changeSlide(-1)}><ChevronLeft size={18} strokeWidth={1.9} aria-hidden="true"/></button>
    <button type="button" className="lightbox-nav lightbox-next" aria-label="Next image" onClick={()=>changeSlide(1)}><ChevronRight size={18} strokeWidth={1.9} aria-hidden="true"/></button>
    <span className="lightbox-count" aria-live="polite">{activeSlide+1} / {slideCount}</span>
   </>}
   <button type="button" className="lightbox-scroll-hint" data-visible={showScrollHint} aria-hidden={!showScrollHint} tabIndex={showScrollHint?0:-1} onClick={scrollToProjectDetails}>Detail <ChevronDown size={16} strokeWidth={2} aria-hidden="true"/></button>
  </div>
  <div className="lightbox-details" ref={projectDetails} tabIndex={-1}>
   <h3 className="lightbox-title">{activeProject.title}</h3>
   <div className="lightbox-summary">
    {activeProject.description.split("\n\n").map(paragraph=><p key={paragraph}>{paragraph}</p>)}
   </div>
   <dl className="lightbox-metadata">
    <div><dt>Client</dt><dd>{activeProject.client || "—"}</dd></div>
    <div><dt>Service</dt><dd className="lightbox-service-list">{activeProject.services.map(service=><span key={service}>{service}</span>)}</dd></div>
    <div><dt>Year</dt><dd>{activeProject.year || "—"}</dd></div>
    <div><dt>Visit</dt><dd>{activeProject.resultUrl ? <a href={activeProject.resultUrl} target="_blank" rel="noopener noreferrer">{activeProject.resultLabel ?? formatVisitLabel(activeProject.resultUrl)}</a> : <span className="lightbox-placeholder">—</span>}</dd></div>
   </dl>
  </div>
 </article></dialog>
 </>
}
