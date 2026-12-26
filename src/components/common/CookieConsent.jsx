import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import NotificationPrompt from './NotificationPrompt';
import { hasMetricoolConsent, storeMetricoolConsent, startMetricoolConsentTracking } from '@/lib/metricoolConsent';

const STORAGE_KEY = 'cookie_consent';
const COPY = {
 cs: {title:'Vaše soukromí',text:'Nezbytné cookies zajišťují fungování webu. Analytiku a marketing zapneme pouze s vaším souhlasem.',details:'Nastavení a zásady cookies',essential:'Pouze nezbytné',accept:'Přijmout vše',more:'Podrobnosti',extra:'Analytika: Google Analytics a Metricool. Marketing: Google Ads a Meta. Volbu kdykoli změníte na stránce GDPR.'},
 en: {title:'Your privacy',text:'Essential cookies keep the website working. Analytics and marketing run only with your consent.',details:'Cookie and privacy policy',essential:'Essential only',accept:'Accept all',more:'Details',extra:'Analytics: Google Analytics and Metricool. Marketing: Google Ads and Meta. Change your choice on the privacy page.'},
 de: {title:'Ihre Privatsphäre',text:'Notwendige Cookies sichern den Betrieb. Analyse und Marketing werden nur mit Ihrer Einwilligung aktiviert.',details:'Datenschutz und Cookies',essential:'Nur notwendige',accept:'Alle akzeptieren',more:'Details',extra:'Analyse: Google Analytics und Metricool. Marketing: Google Ads und Meta. Ihre Auswahl können Sie auf der Datenschutzseite ändern.'},
 pl: {title:'Twoja prywatność',text:'Niezbędne pliki cookie umożliwiają działanie strony. Analitykę i marketing włączamy tylko za zgodą.',details:'Polityka prywatności i cookies',essential:'Tylko niezbędne',accept:'Akceptuj wszystkie',more:'Szczegóły',extra:'Analityka: Google Analytics i Metricool. Marketing: Google Ads i Meta. Zmień wybór na stronie prywatności.'},
 sk: {title:'Vaše súkromie',text:'Nevyhnutné cookies zabezpečujú fungovanie webu. Analytiku a marketing zapneme len s vaším súhlasom.',details:'Ochrana súkromia a cookies',essential:'Len nevyhnutné',accept:'Prijať všetko',more:'Podrobnosti',extra:'Analytika: Google Analytics a Metricool. Marketing: Google Ads a Meta. Voľbu zmeníte na stránke GDPR.'},
 it: {title:'La tua privacy',text:'I cookie essenziali fanno funzionare il sito. Analisi e marketing si attivano solo con il tuo consenso.',details:'Informativa privacy e cookie',essential:'Solo essenziali',accept:'Accetta tutti',more:'Dettagli',extra:'Analisi: Google Analytics e Metricool. Marketing: Google Ads e Meta. Modifica la scelta nella pagina privacy.'}
};
let documentDecision = '';
function storedDecision(){try{return localStorage.getItem(STORAGE_KEY)||'';}catch{return '';}}
export default function CookieConsent({ locale='cs', pathname='/' }) {
 const [visible,setVisible]=useState(false),[preferences,setPreferences]=useState(false),[slot,setSlot]=useState(null);
 const region=useRef(null),reopenRequested=useRef(false);
 const reducedMotion=useReducedMotion();
 useEffect(()=>{
   const stored=storedDecision();
   setVisible(!documentDecision && (!['accepted','essential'].includes(stored) || (stored==='accepted'&&!hasMetricoolConsent())));
   const stopMetricool=startMetricoolConsentTracking();
   const reopen=()=>{reopenRequested.current=true;setPreferences(true);setVisible(true);};
   window.addEventListener('mlzidla:open-cookie-settings',reopen);
   return()=>{window.removeEventListener('mlzidla:open-cookie-settings',reopen);stopMetricool();};
 },[]);
 useEffect(()=>{setSlot(pathname==='/'?document.getElementById('mlz-cookie-hero-slot'):null);},[pathname]);
 useEffect(()=>{
   if(!visible||!reopenRequested.current)return;
   reopenRequested.current=false;
   requestAnimationFrame(()=>{region.current?.scrollIntoView({block:'start',behavior:reducedMotion?'instant':'smooth'});region.current?.focus({preventScroll:true});});
 },[visible,preferences,slot,reducedMotion]);
 const choose=(value)=>{
   let stored=false;
   try{localStorage.setItem(STORAGE_KEY,value);stored=localStorage.getItem(STORAGE_KEY)===value;}catch{}
   documentDecision=stored?value:'essential';
   storeMetricoolConsent(documentDecision);
   window.dispatchEvent(new CustomEvent('mlzidla:cookie-consent',{detail:{value:documentDecision}}));
   setVisible(false);setPreferences(false);
 };
 const copy=COPY[locale]||COPY.cs;
 const panel=<AnimatePresence initial={false}>
   {visible&&<motion.section ref={region} tabIndex={-1} role="region" aria-labelledby="mlz-cookie-title" data-no-scroll-motion
     initial={reducedMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reducedMotion?0:-6}} transition={{duration:reducedMotion?0:0.18}}
     className={`mlz-cookie-notice mlz-cookie-inline ${slot?'mlz-cookie-in-hero':'mlz-cookie-in-layout'}`}>
     <div className="mlz-cookie-inner rounded-2xl border border-[#d7e4ea] bg-[#f7fafb] text-[#0D2F4F] shadow-sm p-4 sm:p-5">
       <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
         <div className="min-w-0 max-w-2xl">
           <p id="mlz-cookie-title" className="font-heading text-base font-semibold leading-tight">{copy.title}</p>
           <p className="mt-1 text-[13px] leading-relaxed text-[#334c5a]">{copy.text}</p>
           <div className="mt-1.5 flex flex-wrap items-center gap-x-4">
             <button type="button" onClick={()=>setPreferences(v=>!v)} aria-expanded={preferences} aria-controls="mlz-cookie-preferences" className="min-h-11 text-xs font-semibold text-[#006C82] underline underline-offset-4">{copy.more}</button>
             <Link to="/gdpr" className="inline-flex min-h-11 items-center text-xs text-[#006C82] underline underline-offset-4">{copy.details}</Link>
           </div>
         </div>
         <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2" role="group" aria-labelledby="mlz-cookie-title">
           <button onClick={()=>choose('essential')} type="button" className="min-h-11 rounded-xl border border-[#99b1be] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D2F4F] hover:border-[#006C82] hover:bg-[#eaf5f7]">{copy.essential}</button>
           <button onClick={()=>choose('accepted')} type="button" className="min-h-11 rounded-xl border border-[#99b1be] bg-white px-5 py-2.5 text-sm font-semibold text-[#0D2F4F] hover:border-[#006C82] hover:bg-[#eaf5f7]">{copy.accept}</button>
         </div>
       </div>
       {preferences&&<div id="mlz-cookie-preferences" className="mt-3 border-t border-[#d7e4ea] pt-3 text-xs leading-relaxed text-[#334c5a]"><p>{copy.extra}</p>{locale==='cs'&&<div className="mt-3 rounded-xl bg-slate-800 p-2 text-white"><NotificationPrompt showPreviouslyDismissed /></div>}</div>}
     </div>
   </motion.section>}
 </AnimatePresence>;
 return slot?createPortal(panel,slot):panel;
}
