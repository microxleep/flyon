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
import inkaCover from "../client_design/inka/01-cover-mockup.webp";
import inkaOpenBook from "../client_design/inka/02-open-book-mockup.webp";
import inkaVisualShowcase from "../client_design/inka/03-visual-showcase.webp";
import inkaEditorialShowcase from "../client_design/inka/04-editorial-showcase.webp";
import valeCover from "../client_design/vale/01-cover-mockup.webp";
import valeOpenBook from "../client_design/vale/02-open-book-mockup.webp";
import valeVisualShowcase from "../client_design/vale/03-visual-showcase.webp";
import valeEditorialShowcase from "../client_design/vale/04-editorial-showcase.webp";
import pertaminaCover from "../client_design/pertamina-patra-niaga/01-cover-mockup.webp";
import pertaminaOpenBook from "../client_design/pertamina-patra-niaga/02-open-book-mockup.webp";
import pertaminaVisualShowcase from "../client_design/pertamina-patra-niaga/03-visual-showcase.webp";
import pertaminaEditorialShowcase from "../client_design/pertamina-patra-niaga/04-editorial-showcase.webp";
import pertamina2020Cover from "../client_design/pertamina/sr_2020/01-cover-mockup.webp";
import pertamina2020OpenBook from "../client_design/pertamina/sr_2020/02-open-book-mockup.webp";
import pertamina2020VisualShowcase from "../client_design/pertamina/sr_2020/03-visual-showcase.webp";
import pertamina2020EditorialShowcase from "../client_design/pertamina/sr_2020/04-editorial-showcase.webp";
import mrtAnnualReportCover from "../client_design/mrt-jakarta/ar_2021/01-cover-mockup.webp";
import mrtAnnualReportOpenBook from "../client_design/mrt-jakarta/ar_2021/02-open-book-mockup.webp";
import mrtAnnualReportVisualShowcase from "../client_design/mrt-jakarta/ar_2021/03-visual-showcase.webp";
import mrtAnnualReportEditorialShowcase from "../client_design/mrt-jakarta/ar_2021/04-editorial-showcase.webp";
import mrt2022Cover from "../client_design/mrt-jakarta/ar_2022/01-cover-mockup.webp";
import mrt2022OpenBook from "../client_design/mrt-jakarta/ar_2022/02-open-book-mockup.webp";
import mrt2022VisualShowcase from "../client_design/mrt-jakarta/ar_2022/03-visual-showcase.webp";
import mrt2022EditorialShowcase from "../client_design/mrt-jakarta/ar_2022/04-editorial-showcase.webp";
import bniReportCover from "../client_design/bni/sr_2023/01-cover-mockup.webp";
import bniReportOpenBook from "../client_design/bni/sr_2023/02-open-book-mockup.webp";
import bniReportVisualShowcase from "../client_design/bni/sr_2023/03-visual-showcase.webp";
import bniReportEditorialShowcase from "../client_design/bni/sr_2023/04-editorial-showcase.webp";
import bni2024Cover from "../client_design/bni/sr_2024/01-cover-mockup.webp";
import bni2024OpenBook from "../client_design/bni/sr_2024/02-open-book-mockup.webp";
import bni2024VisualShowcase from "../client_design/bni/sr_2024/03-visual-showcase.webp";
import bni2024EditorialShowcase from "../client_design/bni/sr_2024/04-editorial-showcase.webp";
import bni2025Cover from "../client_design/bni/sr_2025/01-cover-mockup.webp";
import bni2025OpenBook from "../client_design/bni/sr_2025/02-open-book-mockup.webp";
import bni2025VisualShowcase from "../client_design/bni/sr_2025/03-visual-showcase.webp";
import bni2025EditorialShowcase from "../client_design/bni/sr_2025/04-editorial-showcase.webp";
import telkomsel2024Cover from "../client_design/telkomsel/sr_2024/01-cover-mockup.webp";
import telkomsel2024OpenBook from "../client_design/telkomsel/sr_2024/02-open-book-mockup.webp";
import telkomsel2024VisualShowcase from "../client_design/telkomsel/sr_2024/03-visual-showcase.webp";
import telkomsel2024EditorialShowcase from "../client_design/telkomsel/sr_2024/04-editorial-showcase.webp";
import pegadaian2025Cover from "../client_design/pegadaian/sr_2025/01-cover-mockup.webp";
import pegadaian2025OpenBook from "../client_design/pegadaian/sr_2025/02-open-book-mockup.webp";
import pegadaian2025VisualShowcase from "../client_design/pegadaian/sr_2025/03-visual-showcase.webp";
import pegadaian2025EditorialShowcase from "../client_design/pegadaian/sr_2025/04-editorial-showcase.webp";
import impack2024Cover from "../client_design/impack-pratama/sr_2024/01-cover-mockup.webp";
import impack2024OpenBook from "../client_design/impack-pratama/sr_2024/02-open-book-mockup.webp";
import impack2024VisualShowcase from "../client_design/impack-pratama/sr_2024/03-visual-showcase.webp";
import impack2024EditorialShowcase from "../client_design/impack-pratama/sr_2024/04-editorial-showcase.webp";
import saratoga2025Cover from "../client_design/saratoga/sr_2025/01-cover-tablet.webp";
import saratoga2025PdfReader from "../client_design/saratoga/sr_2025/02-pdf-reader.webp";
import saratoga2025TabletShowcase from "../client_design/saratoga/sr_2025/03-tablet-showcase.webp";
import saratoga2025EditorialShowcase from "../client_design/saratoga/sr_2025/04-editorial-showcase.webp";
import vale2023Cover from "../client_design/vale/sr_2023/01-cover-tablet.webp";
import vale2023PdfReader from "../client_design/vale/sr_2023/02-pdf-reader.webp";
import vale2023TabletShowcase from "../client_design/vale/sr_2023/03-tablet-showcase.webp";
import vale2023EditorialShowcase from "../client_design/vale/sr_2023/04-editorial-showcase.webp";
import performanceDialogueCover from "../client_design/kementerian-pu/dialog-kinerja-2023/01-cover-mockup.webp";
import performanceDialogueOpenBook from "../client_design/kementerian-pu/dialog-kinerja-2023/02-open-book-mockup.webp";
import performanceDialogueShowcase from "../client_design/kementerian-pu/dialog-kinerja-2023/03-visual-showcase.webp";
import performanceDialogueEditorial from "../client_design/kementerian-pu/dialog-kinerja-2023/04-editorial-showcase.webp";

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
  ["Brand Concept","Developing creative concepts that define a brand's vision, personality, and direction. Building a strong foundation that communicates the brand's values and creates a meaningful connection with its audience."],
  ["Visual Identity","Creating distinctive visual elements that establish a consistent and recognizable brand presence. From logos to color systems and typography, every detail is carefully crafted to reflect the brand's character."],
  ["Documentation","Capturing important moments, activities, and events through compelling visual documentation. Delivering high-quality photographs and videos that preserve meaningful stories and communicate them effectively."],
  ["Motion Graphic","Bringing ideas to life through engaging animations and dynamic visual storytelling. Combining movement, typography, and visual elements to create impactful content that captures attention."],
  ["Material Publication","Designing informative and visually appealing materials for print and digital publications. Ensuring every layout communicates information clearly while maintaining visual consistency and professional aesthetics."],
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
  {
    title: "Stepping Forward with Integrity and Excellence",
    lightboxTitle: <>Stepping Forward with<br/>Integrity and Excellence</>,
    client: "PT Inka Indonesia",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: inkaCover,
    resultUrl: "https://ppid-cms.inka.co.id/uploads/AR_INKA_2025_OK_d23fe1b584.pdf",
    resultLabel: "Annual Report 2025 (PDF)",
    description: "The visual concept for INKA's 2025 Annual Report is designed to capture the spirit of INKA: progressive, reliable, and future-oriented. Through a refined visual approach, this annual report reflects the company's commitment to continuous growth, operational excellence, and sustainable development. More than a medium for presenting achievements and milestones, it is crafted as a compelling visual narrative that is not just read, but also leaves a lasting impression.\n\nStepping Forward with Integrity and Excellence represents INKA's spirit of moving forward with integrity, delivering excellent performance, and driving Indonesia's future. It embodies the company's dedication to upholding strong values, embracing innovation, and strengthening its role in advancing the nation's railway industry. Every element of the visual concept reflects INKA's commitment to progress and its determination to take confident steps toward a more connected, resilient, and prosperous future.",
    italicPhrase: "Stepping Forward with Integrity and Excellence",
    gallery: [
      {src:inkaOpenBook.src,alt:"INKA annual report open to the company performance overview"},
      {src:inkaVisualShowcase.src,alt:"Open INKA annual report spreads arranged on an oak table"},
      {src:inkaEditorialShowcase.src,alt:"Editorial grid of INKA annual report spreads"},
    ],
  },
  {
    title: "Strengthening Foundation for Sustainable Growth",
    lightboxTitle: <>Strengthening Foundation<br/>for Sustainable Growth</>,
    client: "PT Vale Indonesia",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: valeCover,
    resultUrl: "https://minedocs.com/32/PT-Vale-Indonesia-AR-12312025.pdf",
    resultLabel: "Annual Report 2025 (PDF)",
    description: "The visual concept for Vale Indonesia's 2025 Annual Report is built on the idea that design goes beyond aesthetics. It is a thoughtful process of transforming ideas and information into meaningful visual experiences that capture attention, deliver clear messages, and create a lasting impression. Through carefully structured layouts, well-defined information hierarchy, and relevant visual elements, every aspect of the report is designed to communicate Vale Indonesia's journey, achievements, and commitment to sustainable growth throughout 2025.\n\nStrengthening Foundation for Sustainable Growth reflects Vale Indonesia's dedication to building a stronger foundation for long-term progress. The visual approach translates this vision into a cohesive narrative, highlighting the importance of solid fundamentals, continuous improvement, and strategic development. Each visual element works together to present a clear picture of the company's performance while reinforcing its commitment to creating sustainable value for the future.",
    italicPhrase: "Strengthening Foundation for Sustainable Growth",
    gallery: [
      {src:valeOpenBook.src,alt:"Vale annual report open to the Access to the Company spread"},
      {src:valeVisualShowcase.src,alt:"Open Vale annual report spreads arranged on limestone"},
      {src:valeEditorialShowcase.src,alt:"Editorial grid of Vale annual report spreads"},
    ],
  },
  {
    title: "Sustaining Energy through Resilience",
    lightboxTitle: <>Sustaining Energy<br/>through Resilience</>,
    client: "PT Pertamina Patra Niaga",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: pertaminaCover,
    resultUrl: "https://pertaminapatraniaga.com/file/files/2026/09/laporan-sustainability-2025.pdf",
    resultLabel: "Sustainability Report 2025 (PDF)",
    description: "The visual concept for Pertamina Patra Niaga's 2025 Sustainability Report, titled Sustaining Energy Through Resilience, is developed through a combination of operational illustrations and modular infographic elements. This visual approach aims to present ESG achievements, sustainability initiatives, and operational performance in a clear, structured, and professional manner. By transforming complex data into accessible visual narratives, the design helps communicate the company's sustainability progress while highlighting its role in maintaining reliable and responsible energy distribution.\n\nThrough carefully structured layouts, relevant industrial illustrations, and informative data visualizations, every element is designed to strengthen the clarity and consistency of the report. The visual language reflects Pertamina Patra Niaga's commitment to environmental responsibility, social development, and sound corporate governance. Together, these elements illustrate how operational resilience and sustainable practices contribute to securing energy continuity and creating long-term value for the future.",
    italicPhrase: "Sustaining Energy Through Resilience",
    gallery: [
      {src:pertaminaOpenBook.src,alt:"Pertamina Patra Niaga sustainability report open to a coastal panorama"},
      {src:pertaminaVisualShowcase.src,alt:"Four open Pertamina Patra Niaga sustainability report spreads on slate-gray concrete"},
      {src:pertaminaEditorialShowcase.src,alt:"Editorial grid of Pertamina Patra Niaga sustainability report spreads"},
    ],
  },
  {
    title: "Synergy and Innovation to Develop the Nation",
    client: "PT MRT Jakarta",
    year: 2021,
    services: ["Material Publication"],
    featured: true,
    cover: mrtAnnualReportCover,
    resultUrl: "https://beweb-dev.jakartamrt.co.id/middleware/media/uploads/202973486ba06ac225d11f610a365b2c_42d3585897.pdf",
    resultLabel: "Annual Report 2021 (PDF)",
    description: "The visual concept for MRT Jakarta's 2021 Annual Report, titled Synergy and Innovation to Develop the Nation, reflects the company's commitment to advancing urban mobility through collaboration, innovation, and continuous development. The design represents MRT Jakarta's journey in strengthening public transportation infrastructure while creating a more integrated, efficient, and sustainable urban transportation system. Through a modern and structured visual approach, the report presents the company's achievements, operational progress, and strategic initiatives throughout 2021.\n\nThe visual direction emphasizes the importance of synergy and innovation in shaping the future of Indonesia's transportation landscape. By incorporating contemporary graphic elements, well-organized layouts, and relevant visual representations, the report transforms corporate information into an engaging and accessible visual narrative. Each element reflects MRT Jakarta's dedication to connecting communities, supporting urban development, and contributing to the nation's progress through reliable and sustainable public transportation.",
    italicPhrase: "Synergy and Innovation to Develop the Nation",
    gallery: [
      {src:mrtAnnualReportOpenBook.src,alt:"MRT Jakarta annual report open to a management report spread with two trains"},
      {src:mrtAnnualReportVisualShowcase.src,alt:"Four open MRT Jakarta annual report spreads on a silver studio surface"},
      {src:mrtAnnualReportEditorialShowcase.src,alt:"Editorial grid of MRT Jakarta annual report spreads"},
    ],
  },
  {
    title: "Thriving Through Transformation",
    lightboxTitle: <>Thriving Through<br/>Transformation</>,
    client: "PT MRT Jakarta",
    year: 2022,
    services: ["Material Publication"],
    featured: true,
    cover: mrt2022Cover,
    resultUrl: "https://beweb-dev.jakartamrt.co.id/middleware/media/uploads/b6e9d263116b95b579f35b732af90ca7_ee787d45c1.pdf",
    resultLabel: "Annual Report 2022 (PDF)",
    description: "Transformation is more than adapting to change; it is about creating new opportunities for growth and progress. This philosophy shapes MRT Jakarta's 2022 Annual Report, Thriving Through Transformation, which documents the company's achievements, strategic developments, and ongoing efforts to strengthen urban mobility throughout 2022. It reflects MRT Jakarta's commitment to enhancing public transportation services, expanding connectivity, and building a more integrated transportation network for the people of Jakarta.\n\nTo bring this story to life, the report adopts a dynamic visual direction that combines modern aesthetics, clear information hierarchy, and engaging graphic compositions. Each element is carefully arranged to communicate information effectively while maintaining a consistent and professional visual identity. The result is a visual representation of MRT Jakarta's evolving journey, highlighting its resilience, forward-thinking mindset, and dedication to shaping a better transportation future.",
    italicPhrase: "Thriving Through Transformation",
    gallery: [
      {src:mrt2022OpenBook.src,alt:"MRT Jakarta 2022 annual report open to a certification spread with a train photograph"},
      {src:mrt2022VisualShowcase.src,alt:"Open MRT Jakarta 2022 annual report spreads arranged diagonally on a sage background"},
      {src:mrt2022EditorialShowcase.src,alt:"Grid of eight pages from the MRT Jakarta 2022 annual report"},
    ],
  },
  {
    title: "Moving Towards a Sustainable Future",
    lightboxTitle: <>Moving Towards<br/>a Sustainable Future</>,
    client: "PT Bank Negara Indonesia",
    year: 2023,
    services: ["Material Publication"],
    featured: true,
    cover: bniReportCover,
    resultUrl: "https://www.bni.co.id/Portals/1/BNI/Perusahaan/HubunganInvestor/Docs/SR-BNI-2023-INA-final_highres.pdf",
    resultLabel: "Sustainability Report 2023 (PDF)",
    description: "Moving towards a sustainable future requires a strong commitment to responsible growth, continuous innovation, and meaningful impact. This philosophy is reflected in BNI's 2023 Sustainability Report, Moving Towards a Sustainable Future, which highlights the company's efforts in integrating sustainability into its business strategy and operations. Through various initiatives and responsible banking practices, the report showcases BNI's progress in creating long-term value while contributing to economic development, social well-being, and environmental preservation throughout 2023.\n\nA clean and contemporary design approach brings these sustainability commitments into a cohesive visual narrative. By combining structured layouts, relevant imagery, and informative data visualizations, complex ESG information is presented in a clear, engaging, and accessible manner. Every visual element is carefully developed to communicate BNI's sustainability achievements while reinforcing its commitment to responsible business practices, inclusive growth, and a more sustainable future.",
    italicPhrase: "Moving Towards a Sustainable Future",
    gallery: [
      {src:bniReportOpenBook.src,alt:"BNI 2023 sustainability report open to the teal company profile spread"},
      {src:bniReportVisualShowcase.src,alt:"Four open BNI sustainability report chapter spreads on terracotta"},
      {src:bniReportEditorialShowcase.src,alt:"Grid of eight pages from the BNI 2023 sustainability report"},
    ],
  },
  {
    title: "Strong Bonds, Great Impact",
    cardTitle: <>Strong Bonds,<br/>Great Impact</>,
    client: "PT Bank Negara Indonesia",
    year: 2024,
    services: ["Material Publication"],
    featured: true,
    cover: bni2024Cover,
    resultUrl: "https://www.bni.co.id/Portals/1/BNI/Perusahaan/HubunganInvestor/Docs/SR-BNI-2024-ENG.pdf",
    resultLabel: "Sustainability Report 2024 (PDF)",
    description: "BNI’s 2024 Sustainability Report, titled Strong Bonds, Great Impact, highlights the importance of building strong relationships and meaningful collaborations in creating a sustainable future. As one of Indonesia’s leading financial institutions, BNI continues to strengthen its commitment to responsible banking by fostering connections with customers, communities, business partners, and other stakeholders.\n\nThroughout 2024, BNI’s sustainability initiatives focused on creating positive and lasting impacts across economic, social, and environmental dimensions. Through responsible business practices, community empowerment, and sustainable financial solutions, BNI strives to turn strong partnerships into meaningful progress, reinforcing its role in supporting inclusive growth and a more sustainable Indonesia.",
    italicPhrase: "Strong Bonds, Great Impact",
    gallery: [
      {src:bni2024OpenBook.src,alt:"BNI 2024 sustainability report open to the customer satisfaction survey"},
      {src:bni2024VisualShowcase.src,alt:"Four open BNI 2024 sustainability report chapter spreads arranged in a grid"},
      {src:bni2024EditorialShowcase.src,alt:"Editorial grid of pages from the BNI 2024 sustainability report"},
    ],
  },
  {
    title: "Value Creation for Greater Impacts",
    cardTitle: <>Value Creation<br/>for Greater Impacts</>,
    client: "PT Bank Negara Indonesia",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: bni2025Cover,
    resultUrl: "https://www.bni.co.id/Portals/1/BNI/Perusahaan/HubunganInvestor/Docs/SR-BNI-2025-ENG.pdf",
    resultLabel: "Sustainability Report 2025 (PDF)",
    description: "BNI’s 2025 Sustainability Report, titled Value Creation for Greater Impacts, reflects the bank’s commitment to creating meaningful value that goes beyond today’s achievements. Through responsible business practices and sustainable financial initiatives, BNI continues to transform opportunities into lasting contributions for people, businesses, and the environment. Because the best value isn't just made today, but keeps growing through every opportunity that opens up the future for the next generation.\n\nBehind every smile, there is hope. Behind every creation, a more meaningful future is made. Guided by this spirit, BNI strives to strengthen its positive impact through inclusive growth, community empowerment, environmental responsibility, and meaningful partnerships. By bringing people and opportunities together, BNI believes that every step taken today can create greater value and shape a more sustainable future for generations to come.",
    italicPhrase: "Value Creation for Greater Impacts",
    gallery: [
      {src:bni2025OpenBook.src,alt:"BNI 2025 sustainability report open to the performance highlights spread"},
      {src:bni2025VisualShowcase.src,alt:"BNI 2025 sustainability report chapter spreads arranged diagonally on a slate-blue surface"},
      {src:bni2025EditorialShowcase.src,alt:"Editorial grid of eight pages from the BNI 2025 sustainability report"},
    ],
  },
  {
    title: "Adapt",
    client: "PT Pertamina (Persero)",
    year: 2020,
    services: ["Material Publication"],
    featured: true,
    cover: pertamina2020Cover,
    resultUrl: "https://www.pertamina.com/file/files/2025/03/pertamina-sustainability-report-2020.pdf",
    resultLabel: "Sustainability Report 2020 (PDF)",
    description: "Pertamina’s 2020 Sustainability Report, titled Adapt., reflects the company’s commitment to navigating change and responding to evolving challenges while maintaining its focus on sustainable growth. Through continuous adaptation, innovation, and responsible business practices, Pertamina strives to strengthen its resilience and ensure that sustainability remains an integral part of its business journey.\n\nThe report embraces the concept of Adaptive Typography and Layered Illustration, combining cut-out visual techniques within the main typography with dynamic ecosystem illustrations. This approach brings Pertamina’s sustainability narrative to life in an artistic yet informative manner, visually representing the interconnected relationship between business, society, and the environment. Together, these elements communicate how the ability to adapt can create opportunities, inspire progress, and shape a more sustainable future.",
    italicPhrase: "Adapt.",
    gallery: [
      {src:pertamina2020OpenBook.src,alt:"Pertamina 2020 sustainability report open to the pandemic response highlights"},
      {src:pertamina2020VisualShowcase.src,alt:"Five open Pertamina 2020 sustainability report spreads arranged diagonally"},
      {src:pertamina2020EditorialShowcase.src,alt:"Editorial grid of six pages from the Pertamina 2020 sustainability report"},
    ],
  },
  {
    title: "Building Sustainable Business, Winning the Hearts of Indonesians",
    client: "PT Telkomsel Indonesia",
    year: 2024,
    services: ["Material Publication"],
    featured: true,
    cover: telkomsel2024Cover,
    resultUrl: "https://www.telkomsel.com/sites/default/files/upload/Telkomsel-Sustainability-Report--2024-EN.pdf",
    resultLabel: "Sustainability Report 2024 (PDF)",
    description: "Telkomsel’s 2024 Sustainability Report, titled Building Sustainable Business, Winning the Hearts of Indonesians, highlights the company’s commitment to building a resilient and sustainable business while creating meaningful connections with people across Indonesia. By integrating sustainability into its business strategy, Telkomsel continues to strengthen its role in accelerating digital transformation, expanding connectivity, and delivering innovative solutions that create lasting value for society.\n\nCombining a sustainable business vision with a commitment to staying connected and winning the hearts of Indonesians through digital transformation, Telkomsel strives to create a positive impact that extends beyond technology. Through responsible business practices, digital inclusion, environmental initiatives, and community empowerment, the company aims to make connectivity more meaningful and accessible, bringing people closer to opportunities and shaping a more inclusive, connected, and sustainable future for Indonesia.",
    italicPhrase: "Building Sustainable Business, Winning the Hearts of Indonesians",
    gallery: [
      {src:telkomsel2024OpenBook.src,alt:"Telkomsel 2024 sustainability report open to the Vision and Mission spread"},
      {src:telkomsel2024VisualShowcase.src,alt:"Four open Telkomsel 2024 sustainability report chapter spreads arranged in a grid"},
      {src:telkomsel2024EditorialShowcase.src,alt:"Editorial grid of eight pages from the Telkomsel 2024 sustainability report"},
    ],
  },
  {
    title: "Inclusive Innovation, Sustainable Impact",
    client: "PT Pegadaian (Persero)",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: pegadaian2025Cover,
    resultUrl: "https://storage.googleapis.com/sahabat-pegadaian-asset-prd/media-page/6c74ca4e-430d-4368-9983-3536e8ebc8cf.pdf.pdf",
    resultLabel: "Sustainability Report 2025 (PDF)",
    description: "Pegadaian’s 2025 Sustainability Report, titled Inclusive Innovation, Sustainable Impact, highlights the company’s commitment to driving inclusive growth through innovation and responsible business practices. By integrating sustainability into its financial services, Pegadaian continues to expand access to financial solutions, empower communities, and create opportunities that contribute to a more equitable and resilient economy. Through continuous innovation, the company strives to ensure that progress delivers meaningful value not only for today but also for future generations.\n\nApplying the Eco-Digital Harmony design concept, the report blends eco-friendly visual elements with representations of modern financial technology to convey Pegadaian’s sustainability story with real impact. This visual approach reflects the harmony between environmental responsibility and digital transformation, illustrating how innovation can support sustainable financial inclusion. Together, these elements represent Pegadaian’s efforts to build a future where technological advancement, social empowerment, and environmental awareness grow hand in hand.",
    italicPhrase: "Inclusive Innovation, Sustainable Impact",
    gallery: [
      {src:pegadaian2025OpenBook.src,alt:"Pegadaian 2025 sustainability report open to the Growing Together with the Community spread"},
      {src:pegadaian2025VisualShowcase.src,alt:"Pegadaian 2025 sustainability report spreads arranged diagonally around the awards spread"},
      {src:pegadaian2025EditorialShowcase.src,alt:"Six Pegadaian 2025 sustainability report spreads arranged in two rows"},
    ],
  },
  {
    title: "Impack is Impacting Life",
    client: "PT Impact Pratama Industri",
    year: 2024,
    services: ["Material Publication"],
    featured: true,
    cover: impack2024Cover,
    resultUrl: "https://img.impack-pratama.com/IMPACK-Layout_SR-2024-Layout-Design-Fulldraft-2904.pdf",
    resultLabel: "Sustainability Report 2024 (PDF)",
    description: "Impact Pratama Industri’s 2024 Sustainability Report, titled Impack is Impacting Life, highlights the company’s commitment to creating meaningful contributions that extend beyond its business operations. Through responsible practices and a strong focus on environmental and social responsibility, the company continues to demonstrate how sustainable business growth can generate positive impacts on communities, the environment, and the lives of future generations.\n\nApplying the concept of Impactful Storytelling, the report combines warm illustrations of social and environmental activities with strong typography to communicate sustainability messages in an emotional yet professional way. This visual approach brings the company’s sustainability journey closer to its audience, illustrating how every initiative and responsible action can contribute to meaningful change. It reflects the belief that true impact is not only measured through business achievements but also through the positive difference made in people's lives.",
    italicPhrase: "Impack is Impacting Life",
    gallery: [
      {src:impack2024OpenBook.src,alt:"Impack 2024 sustainability report open to the Building Right spread"},
      {src:impack2024VisualShowcase.src,alt:"Five Impack 2024 sustainability report mockups around the Building Good spread"},
      {src:impack2024EditorialShowcase.src,alt:"Six Impack 2024 sustainability report spreads arranged in two rows"},
    ],
  },
  {
    title: "Driving Impact, Growing Together",
    cardTitle: <>Driving Impact,<br/>Growing Together</>,
    client: "PT Saratoga Investama Sedaya",
    year: 2025,
    services: ["Material Publication"],
    featured: true,
    cover: saratoga2025Cover,
    resultUrl: "https://saratoga-investama.com/download-pdf?pdf=aHR0cHM6Ly9zYXJhdG9nYS13ZWJzaXRlLnMzLmFwLXNvdXRoZWFzdC0zLmFtYXpvbmF3cy5jb20vZmlsZV9yZXBvcnQvMTc3NTg1OTY1NV9TdXN0YWluYWJpbGl0eV9SZXBvcnRfMjAyNS5wZGY=",
    resultLabel: "Sustainability Report 2025 (PDF)",
    description: "Saratoga Investama Sedaya’s 2025 Sustainability Report, titled Driving Impact, Growing Together, reflects the company’s commitment to creating long-term value through responsible investment and sustainable business practices. As an active investment company, Saratoga continues to support the growth and development of its portfolio companies while fostering opportunities that contribute to economic progress, social well-being, and environmental responsibility.\n\nThrough strategic partnerships, disciplined investment decisions, and a long-term growth perspective, Saratoga believes that meaningful progress is achieved through collective efforts. By encouraging responsible business practices and strengthening collaboration with its stakeholders, the company strives to generate positive and lasting impacts that extend beyond financial performance, building a more resilient and sustainable future together.",
    italicPhrase: "Driving Impact, Growing Together",
    gallery: [
      {src:saratoga2025PdfReader.src,alt:"Saratoga’s Climate Resilience Investment page open in a tablet PDF reader"},
      {src:saratoga2025TabletShowcase.src,alt:"Six tablets displaying pages from Saratoga’s 2025 Sustainability Report"},
      {src:saratoga2025EditorialShowcase.src,alt:"Six pages from Saratoga’s report arranged in two rows on a wooden table"},
    ],
  },
  {
    title: "Mining for Tomorrow: Sustaining Operations with Responsibility",
    client: "PT Vale Indonesia",
    year: 2023,
    services: ["Material Publication"],
    featured: true,
    cover: vale2023Cover,
    resultUrl: "/pdfs/Mining%20for%20Tomorrow%20Sustaining%20Operations%20with%20Responsibility.pdf",
    resultLabel: "Sustainability Report 2023 (PDF)",
    description: "Vale Indonesia’s 2023 Sustainability Report, titled Mining for Tomorrow: Sustaining Operations with Responsibility, highlights the company’s commitment to responsible mining practices and long-term sustainable development. As a key player in Indonesia’s mining industry, Vale Indonesia continues to balance operational excellence with environmental stewardship, social responsibility, and strong corporate governance. Through continuous improvement and responsible resource management, the company strives to ensure that its mining activities contribute positively to Indonesia’s economic growth.\n\nLooking ahead, Vale Indonesia remains focused on creating lasting value by integrating sustainability into every aspect of its operations. From environmental conservation and community development to operational innovation and responsible resource utilization, the company seeks to minimize its environmental footprint while maximizing positive contributions to society. This commitment reflects a broader vision of mining that goes beyond extracting natural resources, embracing responsibility today to build a more sustainable future for generations to come.",
    italicPhrase: "Mining for Tomorrow: Sustaining Operations with Responsibility",
    gallery: [
      {src:vale2023PdfReader.src,alt:"Vale’s mine reclamation and biodiversity conservation page open on a tablet"},
      {src:vale2023TabletShowcase.src,alt:"Twelve tablets displaying different pages from Vale’s 2023 Sustainability Report"},
      {src:vale2023EditorialShowcase.src,alt:"Six pages from Vale’s sustainability report arranged on a dark slate surface"},
    ],
  },
  {
    title: "Performance Dialogue",
    client: "Ministry of Public Works",
    year: 2023,
    services: ["Material Publication"],
    featured: true,
    cover: performanceDialogueCover,
    resultUrl: "/pdfs/Performance%20Dialogue.pdf",
    resultLabel: "Performance Dialogue (PDF)",
    description: "The Ministry of Public Works and Housing’s (Kementerian PUPR) 2023 Performance Dialogue highlights the importance of fostering meaningful and continuous communication between leaders and employees. More than just a formal meeting, a Performance Dialogue is designed to encourage active engagement, strengthen working relationships, and empower employees to contribute their full potential to the organization. Through consistent and constructive conversations, leaders and employees can build a shared understanding of expectations, responsibilities, and organizational goals.\n\nThrough this process, leaders are expected to provide constructive feedback on employee achievements, address challenges, and determine the most appropriate development approach for each individual, whether through coaching or mentoring. By creating an environment that supports open communication, continuous learning, and personal growth, the Performance Dialogue aims to help every employee achieve their best performance while contributing to the organization's overall success.",
    italicPhrase: "Performance Dialogue",
    gallery: [
      {src:performanceDialogueOpenBook.src,alt:"Dialog Kinerja 2023 open to the coaching and mentoring workshop chapter"},
      {src:performanceDialogueShowcase.src,alt:"Five open Dialog Kinerja books arranged on a brown surface"},
      {src:performanceDialogueEditorial.src,alt:"Six Dialog Kinerja pages arranged in an editorial grid"},
    ],
  },
];
const projectOrder = [...projects.keys()].sort((a,b)=>Number(Boolean(projects[b].featured))-Number(Boolean(projects[a].featured)));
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
 const {cover,title}=projects[id];
 if(cover) return <div className="art art-photo" aria-hidden="true"><Image src={cover} alt="" unoptimized/></div>;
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
    content=title;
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
   <div className="service-panel-inner"><p className="max-w-[calc(min(100%,48rem)-20px)] lg:max-w-[min(calc(100%-20px),790px)]">{description}</p></div>
  </div>
 </div>;
}
export default function PlayonPage({allProjects=false}){
 const [menu,setMenu]=useState(false),[active,setActive]=useState(0);
 const [activeSection,setActiveSection]=useState(allProjects?"#work":"");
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
 const visibleProjects=allProjects?projectOrder:projectOrder.slice(0,6);
 const activeProject=projects[active];
 const galleryImages=activeProject.gallery??projectGalleryImages[activeProject.title]??[];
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
 const allProjectsLink=<Link className="btn" href="/projects">See all projects <LayoutGrid size={19} strokeWidth={1.9} aria-hidden="true"/></Link>;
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
    <div className="label" data-reveal="0"><span className="section-number">02</span> / Selected work</div>
    <div className="work-heading" data-reveal="1">
     <h2>Explore our work</h2>
     <div className="work-more">{allProjectsLink}</div>
    </div>
   </>}
   <div className={`grid md:grid-cols-2 gap-4 work-gallery-grid${!allProjects?" work-gallery-selected":""}`}>{visibleProjects.map((i,position)=>{
    const {title,cardTitle,services,description}=projects[i];
    return <button key={title} className="work-project text-left" aria-label={`${title} ${services.join(" · ")}`} data-reveal={position % 2 === 0 ? "2" : "3"} onClick={()=>openProject(i)}>
     <Artwork id={i}/>
     <div className="project-card-overlay">
      <span className="project-card-icon"><Plus size={24} strokeWidth={1.9} aria-hidden="true"/></span>
      <div className="project-card-content">
       <span className="project-card-title">{cardTitle??title}</span>
       <div className="project-card-description" aria-hidden="true"><div><p>{description}</p></div></div>
      </div>
     </div>
    </button>;
   })}</div>
   {!allProjects && <div className="work-more work-more-mobile" data-reveal="2">{allProjectsLink}</div>}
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
   <h3 className="lightbox-title">{activeProject.lightboxTitle??activeProject.title}</h3>
   <div className="lightbox-summary">
    {activeProject.description.split("\n\n").map(paragraph=>{
     const phrase=activeProject.italicPhrase;
     const start=phrase?paragraph.indexOf(phrase):-1;
     if(start===-1) return <p key={paragraph}>{paragraph}</p>;
     return <p key={paragraph}>{paragraph.slice(0,start)}<em>{phrase}</em>{paragraph.slice(start+phrase.length)}</p>;
    })}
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
