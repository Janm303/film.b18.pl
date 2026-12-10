const B18Lang = (() => {
const dictionary = {
  "eyebrow": [
    "Nadchodzi premiera",
    "Premiere coming soon",
    "Die Premiere steht bevor"
  ],
  "headline": [
    "Do premiery zostało:",
    "Time until the premiere:",
    "Zeit bis zur Premiere:"
  ],
  "finished": [
    "Premiera B18 już teraz!",
    "B18 premieres now!",
    "B18 feiert jetzt Premiere!"
  ],
  "now": [
    "NADSZEDŁ CZAS",
    "THE TIME HAS COME",
    "ES IST SO WEIT"
  ],
  "date": [
    "PREMIERA",
    "PREMIERE",
    "PREMIERE"
  ],
  "days": [
    "DNI",
    "DAYS",
    "TAGE"
  ],
  "hours": [
    "GODZIN",
    "HOURS",
    "STUNDEN"
  ],
  "minutes": [
    "MINUT",
    "MINUTES",
    "MINUTEN"
  ],
  "seconds": [
    "SEKUND",
    "SECONDS",
    "SEKUNDEN"
  ],
  "about": [
    "O NAS",
    "ABOUT US",
    "ÜBER UNS"
  ],
  "back": [
    "← STRONA GŁÓWNA",
    "← HOME",
    "← STARTSEITE"
  ],
  "footer": [
    "© 2026 Studio Trybunalska. Logo B18 i pozostałe materiały udostępniane na licencji Creative Commons Uznanie autorstwa (CC BY).",
    "© 2026 Studio Trybunalska. The B18 logo and other materials are licensed under Creative Commons Attribution (CC BY).",
    "© 2026 Studio Trybunalska. Das B18-Logo und weitere Materialien stehen unter der Creative-Commons-Lizenz Namensnennung (CC BY)."
  ],
  "studio": [
    "Studio Trybunalska to projekt uczniów i nauczycieli ze Szkoły Podstawowej nr 74 w Poznaniu. Do uruchomienia pracowni wykorzystano sprzęt, który trafił do szkoły w ramach wsparcia projektu Cyfrowa Szkoła Wielkopolsk@ 2030. B18 jest jednym z projektów, które chcemy pokazać widzom.",
    "Studio Trybunalska is a project by pupils and teachers at Primary School No. 74 in Poznań. The studio was set up using equipment provided to the school through the Cyfrowa Szkoła Wielkopolsk@ 2030 project. B18 is one of the projects we want to share with our audience.",
    "Studio Trybunalska ist ein Projekt von Schülerinnen und Schülern sowie Lehrkräften der Grundschule Nr. 74 in Poznań. Für den Aufbau des Studios wurde Ausstattung verwendet, die der Schule im Rahmen des Projekts Cyfrowa Szkoła Wielkopolsk@ 2030 zur Verfügung gestellt wurde. B18 ist eines der Projekte, die wir unserem Publikum präsentieren möchten."
  ],
  "more": [
    "Więcej o nas i naszej pracy już wkrótce.",
    "More about us and our work coming soon.",
    "Mehr über uns und unsere Arbeit in Kürze."
  ],
  "soon": [
    "COMING SOON",
    "COMING SOON",
    "DEMNÄCHST"
  ],
  "soonK": [
    "02 / COMING SOON",
    "02 / COMING SOON",
    "02 / DEMNÄCHST"
  ],
  "placeholder": [
    "PLACEHOLDER",
    "PLACEHOLDER",
    "PLATZHALTER"
  ],
  "photo": [
    "Miejsce na zdjęcie Studio Trybunalska",
    "Studio Trybunalska photo placeholder",
    "Platzhalter für ein Foto von Studio Trybunalska"
  ],
  "homeLabel": [
    "B18 — strona główna",
    "B18 — home",
    "B18 — Startseite"
  ],
  "social": [
    "Media społecznościowe Studio Trybunalska",
    "Studio Trybunalska social media",
    "Studio Trybunalska in sozialen Medien"
  ],
  "yt": [
    "Studio Trybunalska na YouTube",
    "Studio Trybunalska on YouTube",
    "Studio Trybunalska auf YouTube"
  ],
  "ig": [
    "Studio Trybunalska na Instagramie",
    "Studio Trybunalska on Instagram",
    "Studio Trybunalska auf Instagram"
  ],
  "timer": [
    "Czas do premiery",
    "Time until the premiere",
    "Zeit bis zur Premiere"
  ],
  "language": [
    "Wybierz język",
    "Choose language",
    "Sprache auswählen"
  ],
  "titleHome": [
    "B18 — Odliczanie do premiery",
    "B18 — Premiere countdown",
    "B18 — Countdown zur Premiere"
  ],
  "titleAbout": [
    "O nas — B18 | Studio Trybunalska",
    "About us — B18 | Studio Trybunalska",
    "Über uns — B18 | Studio Trybunalska"
  ]
};
const codes=['pl','en','de'];
let saved;try{saved=localStorage.getItem('b18-language')}catch(e){}
const detected=(navigator.language||'pl').slice(0,2).toLowerCase();
let current=codes.includes(saved)?saved:codes.includes(detected)?detected:'pl';
const t=k=>dictionary[k]?.[codes.indexOf(current)]??k;
const locale=()=>({pl:'pl-PL',en:'en-GB',de:'de-DE'}[current]);
function apply(){
 document.documentElement.lang=current;
 document.title=t(document.getElementById('timer')?'titleHome':'titleAbout');
 document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
 const trigger=document.getElementById('b18-lang-trigger');
 if(trigger){trigger.querySelector('span').textContent=current.toUpperCase();trigger.setAttribute('aria-label',t('language'));document.querySelectorAll('#b18-lang-menu button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===current)));}
 document.dispatchEvent(new Event('b18-language-change'));
}
function set(lang){if(!codes.includes(lang))return;current=lang;try{localStorage.setItem('b18-language',lang)}catch(e){}apply();}
document.addEventListener('DOMContentLoaded',()=>{
 const style=document.createElement('style');style.textContent=`
 #b18-lang{position:fixed;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));z-index:1000;font-family:Arial,sans-serif;font-size:12px;}
 #b18-lang button{font:inherit;color:#ddd;cursor:pointer;}
 #b18-lang-trigger{display:flex;align-items:center;gap:7px;padding:8px 11px;background:#111b;border:1px solid #ffffff25;border-radius:22px;backdrop-filter:blur(16px);transition:box-shadow .25s;}
 #b18-lang-trigger:hover,#b18-lang-trigger:focus-visible{box-shadow:0 0 16px #0500ff88;color:white;}
 #b18-lang-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:132px;padding:5px;border-radius:12px;background:#121212ed;border:1px solid #ffffff25;backdrop-filter:blur(18px);box-shadow:0 0 20px #0500ff33;}
 #b18-lang-menu[hidden]{display:none;}
 #b18-lang-menu button{display:block;width:100%;text-align:left;background:none;border:0;border-radius:7px;padding:10px;}
 #b18-lang-menu button:hover,#b18-lang-menu button[aria-pressed=true]{background:#0500ff40;color:white;}
 #b18-lang button:focus-visible{outline:2px solid #8886ff;outline-offset:2px;}
 @media(max-width:540px){#b18-lang-trigger{padding:6px 9px;}body:has(#timer) #root{padding-top:max(48px,4dvh);}}
 `;document.head.append(style);
 const wrapper=document.createElement('div');wrapper.id='b18-lang';wrapper.innerHTML=`<button type="button" id="b18-lang-trigger" aria-expanded="false" aria-controls="b18-lang-menu"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg><span>PL</span><svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor"/></svg></button><div id="b18-lang-menu" hidden><button type="button" data-lang="pl" lang="pl">Polski</button><button type="button" data-lang="en" lang="en">English</button><button type="button" data-lang="de" lang="de">Deutsch</button></div>`;document.body.append(wrapper);
 const trigger=wrapper.querySelector('#b18-lang-trigger'),menu=wrapper.querySelector('#b18-lang-menu');
 function close(focus=false){menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(focus)trigger.focus();}
 trigger.addEventListener('click',()=>{if(!menu.hidden){close();return;}menu.hidden=false;trigger.setAttribute('aria-expanded','true');});
 menu.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{set(b.dataset.lang);close(true);}));
 document.addEventListener('click',e=>{if(!wrapper.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)close(true);});
 window.addEventListener('storage',e=>{if(e.key==='b18-language'&&codes.includes(e.newValue)){current=e.newValue;apply();}});
 apply();
});
return {t,locale,set};
})();
