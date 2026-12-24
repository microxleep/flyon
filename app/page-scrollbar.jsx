"use client";

import {useEffect,useRef} from "react";

const SCROLL_STEPS=1000;

export default function PageScrollbar(){
 const scrollbarRef=useRef(null);

 useEffect(()=>{
   const scrollbar=scrollbarRef.current;
   const page=document.scrollingElement;

   const syncPosition=()=>{
     const scrollRange=page.scrollHeight-page.clientHeight;
     const fraction=scrollRange>0?Math.max(0,Math.min(1,page.scrollTop/scrollRange)):0;
     scrollbar.value=Math.round(fraction*SCROLL_STEPS);
     scrollbar.setAttribute("aria-valuetext",`${Math.round(fraction*100)}%`);
   };
   const syncSize=()=>{
     const viewport=page.clientHeight;
     scrollbar.hidden=page.scrollHeight<=viewport;
     scrollbar.style.setProperty("--scroll-thumb-size",`${Math.max(24,viewport*viewport/page.scrollHeight)}px`);
     syncPosition();
   };

   const observer=new ResizeObserver(syncSize);
   observer.observe(document.body);
   window.addEventListener("resize",syncSize);
   window.addEventListener("scroll",syncPosition,{passive:true});
   syncSize();

   return ()=>{
     observer.disconnect();
     window.removeEventListener("resize",syncSize);
     window.removeEventListener("scroll",syncPosition);
   };
 },[]);

 const scrollPage=event=>{
   const page=document.scrollingElement;
   const fraction=event.currentTarget.valueAsNumber/SCROLL_STEPS;
   page.scrollTo({top:(page.scrollHeight-page.clientHeight)*fraction,behavior:"instant"});
 };

 return <input ref={scrollbarRef} className="page-scrollbar" type="range" min={0} max={SCROLL_STEPS} defaultValue={0} aria-label="Page scroll" aria-orientation="vertical" onInput={scrollPage} hidden/>;
}
