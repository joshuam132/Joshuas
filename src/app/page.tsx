'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Moon, Sun } from 'lucide-react';
import LiveStatusWidget from '@/components/LiveStatusWidget';
import content from './content.json';
import highlights from './highlights.json';

type Lang = keyof typeof content;
// Ready-made styles, so the page never depends on a separate CSS file












const CSS = "*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/*! tailwindcss v3.4.19 | MIT License | https://tailwindcss.com*/*,:after,:before{box-sizing:border-box;border:0 solid #e5e7eb}:after,:before{--tw-content:\"\"}:host,html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:var(--font-inter),system-ui,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.bottom-4{bottom:1rem}.left-0{left:0}.right-4{right:1rem}.top-0{top:0}.z-40{z-index:40}.z-50{z-index:50}.mx-auto{margin-left:auto;margin-right:auto}.mb-1{margin-bottom:.25rem}.mb-3{margin-bottom:.75rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-3{margin-top:.75rem}.block{display:block}.inline-block{display:inline-block}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-11{height:2.75rem}.h-2{height:.5rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-40{height:10rem}.h-full{height:100%}.min-h-screen{min-height:100vh}.w-11{width:2.75rem}.w-2{width:.5rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-40{width:10rem}.w-64{width:16rem}.w-full{width:100%}.min-w-0{min-width:0}.max-w-2xl{max-width:42rem}.max-w-5xl{max-width:64rem}.max-w-\\[40\\%\\]{max-width:40%}.shrink-0{flex-shrink:0}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}.scroll-mt-28{scroll-margin-top:7rem}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.flex-nowrap{flex-wrap:nowrap}.items-center{align-items:center}.items-baseline{align-items:baseline}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.space-y-14>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-top:calc(3.5rem*(1 - var(--tw-space-y-reverse)));margin-bottom:calc(3.5rem*var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem*var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-top:calc(1rem*(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem*var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-top:calc(1.25rem*(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem*var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-top:calc(1.5rem*(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem*var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse:0;border-top-width:calc(1px*(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px*var(--tw-divide-y-reverse))}.divide-slate-200>:not([hidden])~:not([hidden]){--tw-divide-opacity:1;border-color:rgb(226 232 240/var(--tw-divide-opacity,1))}.self-start{align-self:flex-start}.overflow-x-auto{overflow-x:auto}.whitespace-nowrap{white-space:nowrap}.break-words{overflow-wrap:break-word}.\\!rounded-lg{border-radius:.5rem!important}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-b-2{border-bottom-width:2px}.border-l{border-left-width:1px}.border-l-4{border-left-width:4px}.border-t{border-top-width:1px}.border-\\[\\#B45309\\]\\/40{border-color:rgba(180,83,9,.4)}.border-\\[\\#BFFE3E\\]{--tw-border-opacity:1;border-color:rgb(191 254 62/var(--tw-border-opacity,1))}.border-\\[\\#BFFE3E\\]\\/40{border-color:rgba(191,254,62,.4)}.border-\\[\\#D4AF37\\]{--tw-border-opacity:1;border-color:rgb(212 175 55/var(--tw-border-opacity,1))}.border-\\[\\#D4AF37\\]\\/40{border-color:rgba(212,175,55,.4)}.border-slate-100{--tw-border-opacity:1;border-color:rgb(241 245 249/var(--tw-border-opacity,1))}.border-slate-200{--tw-border-opacity:1;border-color:rgb(226 232 240/var(--tw-border-opacity,1))}.border-transparent{border-color:transparent}.bg-\\[\\#BFFE3E\\]{--tw-bg-opacity:1;background-color:rgb(191 254 62/var(--tw-bg-opacity,1))}.bg-\\[\\#BFFE3E\\]\\/10{background-color:rgba(191,254,62,.1)}.bg-\\[\\#D4AF37\\]{--tw-bg-opacity:1;background-color:rgb(212 175 55/var(--tw-bg-opacity,1))}.bg-\\[\\#F8FAFC\\]{--tw-bg-opacity:1;background-color:rgb(248 250 252/var(--tw-bg-opacity,1))}.bg-\\[\\#FAF7F2\\]{--tw-bg-opacity:1;background-color:rgb(250 247 242/var(--tw-bg-opacity,1))}.bg-\\[\\#FAF7F2\\]\\/90{background-color:hsla(38,44%,96%,.9)}.bg-amber-500\\/10{background-color:rgba(245,158,11,.1)}.bg-emerald-400{--tw-bg-opacity:1;background-color:rgb(52 211 153/var(--tw-bg-opacity,1))}.bg-emerald-500{--tw-bg-opacity:1;background-color:rgb(16 185 129/var(--tw-bg-opacity,1))}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity,1))}.bg-white\\/70{background-color:hsla(0,0%,100%,.7)}.bg-white\\/90{background-color:hsla(0,0%,100%,.9)}.object-cover{-o-object-fit:cover;object-fit:cover}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.\\!px-2\\.5{padding-left:.625rem!important;padding-right:.625rem!important}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-10{padding-top:2.5rem;padding-bottom:2.5rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pl-3{padding-left:.75rem}.pl-4{padding-left:1rem}.pt-10{padding-top:2.5rem}.pt-4{padding-top:1rem}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.\\!text-xs{font-size:.75rem!important;line-height:1rem!important}.text-2xl{font-size:1.5rem;line-height:2rem}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal) var(--tw-slashed-zero) var(--tw-numeric-figure) var(--tw-numeric-spacing) var(--tw-numeric-fraction)}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-\\[\\#0A211D\\]{--tw-text-opacity:1;color:rgb(10 33 29/var(--tw-text-opacity,1))}.text-\\[\\#0B1120\\]{--tw-text-opacity:1;color:rgb(11 17 32/var(--tw-text-opacity,1))}.text-\\[\\#0C2A25\\]{--tw-text-opacity:1;color:rgb(12 42 37/var(--tw-text-opacity,1))}.text-\\[\\#0F172A\\]{--tw-text-opacity:1;color:rgb(15 23 42/var(--tw-text-opacity,1))}.text-\\[\\#334155\\]{--tw-text-opacity:1;color:rgb(51 65 85/var(--tw-text-opacity,1))}.text-\\[\\#33514A\\]{--tw-text-opacity:1;color:rgb(51 81 74/var(--tw-text-opacity,1))}.text-\\[\\#B45309\\]{--tw-text-opacity:1;color:rgb(180 83 9/var(--tw-text-opacity,1))}.text-slate-300{--tw-text-opacity:1;color:rgb(203 213 225/var(--tw-text-opacity,1))}.text-slate-400{--tw-text-opacity:1;color:rgb(148 163 184/var(--tw-text-opacity,1))}.text-slate-500{--tw-text-opacity:1;color:rgb(100 116 139/var(--tw-text-opacity,1))}.text-slate-600{--tw-text-opacity:1;color:rgb(71 85 105/var(--tw-text-opacity,1))}.text-slate-700{--tw-text-opacity:1;color:rgb(51 65 85/var(--tw-text-opacity,1))}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-75{opacity:.75}.shadow-2xl{--tw-shadow:0 25px 50px -12px rgba(0,0,0,.25);--tw-shadow-colored:0 25px 50px -12px var(--tw-shadow-color)}.shadow-2xl,.shadow-lg{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1);--tw-shadow-colored:0 10px 15px -3px var(--tw-shadow-color),0 4px 6px -4px var(--tw-shadow-color)}.shadow-sm{--tw-shadow:0 1px 2px 0 rgba(0,0,0,.05);--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur:blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}html{scroll-behavior:smooth}body{font-feature-settings:\"cv02\",\"cv03\",\"cv04\",\"cv11\"}.hover\\:border-\\[\\#B45309\\]:hover{--tw-border-opacity:1;border-color:rgb(180 83 9/var(--tw-border-opacity,1))}.hover\\:bg-\\[\\#BFFE3E\\]\\/10:hover{background-color:rgba(191,254,62,.1)}.hover\\:bg-slate-100:hover{--tw-bg-opacity:1;background-color:rgb(241 245 249/var(--tw-bg-opacity,1))}.group:hover .group-hover\\:text-\\[\\#B45309\\]{--tw-text-opacity:1;color:rgb(180 83 9/var(--tw-text-opacity,1))}.dark\\:divide-\\[\\#1F4A40\\]:is(.dark *)>:not([hidden])~:not([hidden]){--tw-divide-opacity:1;border-color:rgb(31 74 64/var(--tw-divide-opacity,1))}.dark\\:border-\\[\\#1F4A40\\]:is(.dark *){--tw-border-opacity:1;border-color:rgb(31 74 64/var(--tw-border-opacity,1))}.dark\\:border-\\[\\#D4AF37\\]\\/40:is(.dark *){border-color:rgba(212,175,55,.4)}.dark\\:border-slate-800:is(.dark *){--tw-border-opacity:1;border-color:rgb(30 41 59/var(--tw-border-opacity,1))}.dark\\:\\!bg-\\[\\#103029\\]:is(.dark *){--tw-bg-opacity:1!important;background-color:rgb(16 48 41/var(--tw-bg-opacity,1))!important}.dark\\:bg-\\[\\#0A211D\\]:is(.dark *){--tw-bg-opacity:1;background-color:rgb(10 33 29/var(--tw-bg-opacity,1))}.dark\\:bg-\\[\\#0A211D\\]\\/90:is(.dark *){background-color:rgba(10,33,29,.9)}.dark\\:bg-\\[\\#0B1120\\]:is(.dark *){--tw-bg-opacity:1;background-color:rgb(11 17 32/var(--tw-bg-opacity,1))}.dark\\:bg-\\[\\#103029\\]\\/60:is(.dark *){background-color:rgba(16,48,41,.6)}.dark\\:bg-\\[\\#111827\\]:is(.dark *){--tw-bg-opacity:1;background-color:rgb(17 24 39/var(--tw-bg-opacity,1))}.dark\\:bg-\\[\\#111827\\]\\/70:is(.dark *){background-color:rgba(17,24,39,.7)}.dark\\:bg-\\[\\#111827\\]\\/90:is(.dark *){background-color:rgba(17,24,39,.9)}.dark\\:text-\\[\\#94A3B8\\]:is(.dark *){--tw-text-opacity:1;color:rgb(148 163 184/var(--tw-text-opacity,1))}.dark\\:text-\\[\\#B9CEC7\\]:is(.dark *){--tw-text-opacity:1;color:rgb(185 206 199/var(--tw-text-opacity,1))}.dark\\:text-\\[\\#D4AF37\\]:is(.dark *){--tw-text-opacity:1;color:rgb(212 175 55/var(--tw-text-opacity,1))}.dark\\:text-slate-200:is(.dark *){--tw-text-opacity:1;color:rgb(226 232 240/var(--tw-text-opacity,1))}.dark\\:text-slate-300:is(.dark *){--tw-text-opacity:1;color:rgb(203 213 225/var(--tw-text-opacity,1))}.dark\\:text-slate-700:is(.dark *){--tw-text-opacity:1;color:rgb(51 65 85/var(--tw-text-opacity,1))}.dark\\:text-white:is(.dark *){--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity,1))}.dark\\:hover\\:border-\\[\\#D4AF37\\]:hover:is(.dark *){--tw-border-opacity:1;border-color:rgb(212 175 55/var(--tw-border-opacity,1))}.dark\\:hover\\:bg-slate-800:hover:is(.dark *){--tw-bg-opacity:1;background-color:rgb(30 41 59/var(--tw-bg-opacity,1))}.group:hover .dark\\:group-hover\\:text-\\[\\#D4AF37\\]:is(.dark *){--tw-text-opacity:1;color:rgb(212 175 55/var(--tw-text-opacity,1))}@media (min-width:640px){.sm\\:left-auto{left:auto}.sm\\:right-0{right:0}.sm\\:h-56{height:14rem}.sm\\:w-56{width:14rem}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:flex-row-reverse{flex-direction:row-reverse}.sm\\:justify-start{justify-content:flex-start}.sm\\:justify-between{justify-content:space-between}.sm\\:gap-3{gap:.75rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:py-2{padding-top:.5rem;padding-bottom:.5rem}.sm\\:text-left{text-align:left}.sm\\:text-5xl{font-size:3rem;line-height:1}}@media (min-width:768px){.md\\:inline{display:inline}.md\\:inline-flex{display:inline-flex}.md\\:grid-cols-\\[12rem_1fr\\]{grid-template-columns:12rem 1fr}}body{margin:0;font-family:system-ui,-apple-system,Roboto,sans-serif}html{scroll-behavior:smooth}.dark body{background:#0A211D}.dark main{background:radial-gradient(60rem 26rem at 50% 0,rgba(191,254,62,.09),transparent 70%)}.dark .status button,.dark .status>div>div:not(.relative){background:#103029;border-color:#1F4A40}.dark .status button~div{background:#103029;border-color:#1F4A40}";

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const CV_FORM = 'https://forms.gle/YQrrv3wk8sGDPxKU9';
const MEETING = 'https://calendly.com/mjoshuaofficial/30min';
const LABELS = {
  en: ['Request Résumé', 'Book a Meeting'],
  sw: ['Omba CV', 'Panga Mkutano'],
  es: ['Pedir CV', 'Agendar Reunión'],
  de: ['CV Anfragen', 'Termin Buchen'],
};
const IDS = ['about', 'experience', 'skills', 'awards', 'education', 'contact'];

const HEADINGS = {
  en: ['Featured', 'Certifications'],
  sw: ['Zilizoangaziwa', 'Vyeti'],
  es: ['Destacado', 'Certificaciones'],
  de: ['Im Fokus', 'Zertifikate'],
};
const ORDER = [1, 0, 2, 3, 4, 5]; // Experience comes first
const KEY_POINT = [[0, 1], [0, 0, 0], [0]]; // achievement shown without tapping

const card = 'rounded-2xl border border-slate-200 dark:border-[#1F4A40] bg-white dark:bg-[#103029]/60';
const gold = 'text-[#B45309] dark:text-[#D4AF37]';
const ink = 'text-[#0C2A25] dark:text-white';
const btn = `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#B45309]/40 dark:border-[#D4AF37]/40 ${ink} hover:bg-[#BFFE3E]/10`;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 grid gap-6 md:grid-cols-[12rem_1fr] border-t border-slate-200 dark:border-[#1F4A40] pt-10">
      <h2 className={`text-2xl font-bold tracking-tight self-start border-l-4 border-[#BFFE3E] pl-3 leading-snug ${ink}`}>{title}</h2>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}

// Counts from 0 up to the figure (e.g. "20+") when it first comes into view
function CountUp({ value }: { value: string }) {
  const target = parseInt(value.replace(/,/g, ''), 10);
  const suffix = value.replace(/^[\d,]+/, '');
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current || Number.isNaN(target)) return;
    let frame = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / 2000, 0), 1);
        setN(Math.round(progress * target));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return <span ref={ref}>{Number.isNaN(target) ? value : `${n.toLocaleString('en-US')}${suffix}`}</span>;
}

// A short paragraph: the key achievement, plus one more line if both are brief
const brief = (points: string[], key: number) => {
  const first = points[key] ?? points[0] ?? '';
  const second = points.find((q) => q !== first);
  const both = second && first.length + second.length < 170 ? [first, second] : [first];
  return both.map((q) => `${q.replace(/\.$/, '')}.`).join(' ');
};

// CV order: newest first, judged by the end date in the English entry
const endOf = (date = '') => {
  if (/present/i.test(date)) return Infinity;
  const found = date.match(/[A-Z][a-z]{2} \d{4}/g);
  return found ? Date.parse(`1 ${found[found.length - 1]}`) : 0;
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(true);
  const t = content[lang];
  const [active, setActive] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const end = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = ORDER.map((i) => IDS[i]).filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 999) < 160);
      setActive(end ? 'contact' : passed[passed.length - 1] ?? '');
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.lang = lang;
  }, [dark, lang]);

  const social = 'p-2 rounded-xl border border-[#D4AF37]/40';
  const links = (
    <div className="flex flex-nowrap items-center justify-center sm:justify-start gap-1.5 whitespace-nowrap">
      <a className="px-2.5 py-2.5 rounded-xl text-xs font-bold bg-[#BFFE3E] text-[#0A211D]" href={CV_FORM} target="_blank" rel="noopener noreferrer">{LABELS[lang][0]}</a>
      <a className={`${btn} !px-2.5 !text-xs`} href={MEETING} target="_blank" rel="noopener noreferrer">{LABELS[lang][1]}</a>
      <a className={`${social} ${gold}`} aria-label="LinkedIn" href="https://www.linkedin.com/in/joshua-mutinda-215a92262/" target="_blank" rel="noopener noreferrer"><Linkedin className="w-4 h-4" /></a>
      <a className={`${social} ${gold}`} aria-label="Instagram" href="https://www.instagram.com/joshua_.mutinda/" target="_blank" rel="noopener noreferrer"><Instagram className="w-4 h-4" /></a>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#0A211D] text-[#33514A] dark:text-[#B9CEC7]">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-[#1F4A40] bg-[#FAF7F2]/90 dark:bg-[#0A211D]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <a href="#" className={`font-bold ${ink}`}>Joshua Mutinda</a>
          <div className="flex items-center gap-2">
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as Lang)} className={`${card} !rounded-lg text-xs px-2 py-2 dark:!bg-[#103029]`}>
              <option value="en">English</option>
              <option value="sw">Kiswahili</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
            </select>
            <button type="button" aria-label="Toggle theme" onClick={() => setDark(!dark)} className={`${card} !rounded-lg p-2 ${gold}`}>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <nav className="max-w-5xl mx-auto px-5 pb-2 flex gap-5 overflow-x-auto whitespace-nowrap text-xs">
          <Link href="/publications" className={`pb-1 border-b-2 border-transparent font-semibold ${gold}`}>Publications</Link>
          {ORDER.map((i) => (
            <a key={IDS[i]} href={`#${IDS[i]}`} aria-current={active === IDS[i] ? 'true' : undefined} className={`pb-1 border-b-2 ${active === IDS[i] ? `border-[#BFFE3E] font-semibold ${ink}` : 'border-transparent'}`}>{t.nav[i]}</a>
          ))}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-10 space-y-14">
        <section className="space-y-6">
          <div className="status"><LiveStatusWidget /></div>
          <div className="flex flex-col items-center text-center gap-6 sm:flex-row-reverse sm:justify-between sm:text-left">
            <img src={`${base}/photo.jpg`} alt="Joshua Mutinda" className="w-40 h-40 sm:w-56 sm:h-56 rounded-full object-cover border-2 border-[#D4AF37]" />
            <div className="space-y-3 max-w-2xl">
              <h1 className={`text-3xl sm:text-5xl font-bold tracking-tight ${ink}`}>Joshua Mutinda</h1>
              <p className={`text-sm font-semibold ${gold}`}>{t.role} · CPA Post Advanced</p>
              <p className={`text-xl font-semibold leading-snug ${ink}`}>{t.headline}</p>
              <p className="leading-relaxed">{t.lead}</p>
            </div>
          </div>
          {links}
          <div className="grid grid-cols-3 gap-3">
            {t.stats.map(([value, label]) => (
              <div key={label} className={`${card} p-3`}>
                <div className={`text-2xl font-bold ${gold}`}><CountUp value={value} /></div>
                <div className="text-[11px] leading-snug mt-1 break-words">{label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <h2 className={`font-bold ${ink}`}>{HEADINGS[lang][0]}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.featured.map((f) => (
                <a key={f.link} href={`${base}${f.link}`} className={`${card} p-4 block`}>
                  <span className={`text-xs ${gold}`}>{f.label}</span>
                  <span className={`block font-semibold ${ink}`}>{f.title} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Section id="experience" title={t.titles[1]}>
          {t.groups.map((g, gi) => (
            <div key={g.name} className="space-y-4">
              <h3 className={`font-semibold ${gold}`}>{g.name}</h3>
              <ol className="border-l border-[#D4AF37]/40 space-y-5">
                {g.items.map((x, xi) => ({ x, xi, end: endOf(content.en.groups[gi]?.items[xi]?.date) })).sort((a, b) => b.end - a.end).map(({ x, xi }) => (
                  <li key={x.title + x.date} className="pl-4">
                    <p className="text-xs">{x.date}</p>
                    <h4 className={`font-semibold ${ink}`}>{x.title}</h4>
                    <p className="text-sm">{x.text}</p>
                    <p className="text-sm mt-2 leading-relaxed">{brief(x.points, KEY_POINT[gi]?.[xi] ?? 0)}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <p><a className={`text-sm font-semibold underline underline-offset-4 ${gold}`} href="https://www.linkedin.com/in/joshua-mutinda-215a92262/" target="_blank" rel="noopener noreferrer">LinkedIn →</a></p>
        </Section>

        <Section id="about" title={t.titles[0]}>
          <p className={`text-lg font-medium ${gold}`}>{t.tagline}</p>
          {t.bio.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
          <dl className={`${card} p-5 space-y-3 text-sm`}>
            {t.facts.slice(0, -1).map(([k, v]) => (
              <div key={k}><dt className={`font-semibold ${ink}`}>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Section>

        <Section id="skills" title={t.titles[2]}>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.skills.map((s) => (
              <div key={s.title} className={`${card} p-4`}>
                <h3 className={`font-semibold text-sm ${ink}`}>{s.title}</h3>
                <ul className="flex flex-wrap gap-2 mt-3">
                  {s.desc.split(' · ').map((x) => <li key={x} className="text-xs rounded-full border border-[#D4AF37]/40 bg-[#BFFE3E]/10 px-3 py-1.5">{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <h3 className={`font-semibold pt-4 ${gold}`}>{t.facts[t.facts.length - 1][0]}</h3>
          <ul className="flex flex-wrap gap-2">
            {t.tags.map((x) => <li key={x} className="text-xs rounded-full border border-[#BFFE3E]/40 bg-[#BFFE3E]/10 px-3 py-1.5">{x}</li>)}
          </ul>
        </Section>

        <Section id="awards" title={t.titles[3]}>
          <ul className="divide-y divide-slate-200 dark:divide-[#1F4A40]">
            {t.awards.map((x) => (
              <li key={x.title} className="py-2.5">
                <div className="flex justify-between items-baseline gap-4">
                <span className={`text-sm font-semibold ${ink}`}>{x.title}</span>
                <span className={`text-xs text-right shrink-0 max-w-[40%] ${gold}`}>{x.date}</span>
                </div>
                <p className="text-sm mt-1">{x.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title={t.titles[4]}>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.education.map((x) => (
              <div key={x.title} className={`${card} p-4`}>
                <p className={`text-xs ${gold}`}>{x.date}</p>
                <h3 className={`font-semibold ${ink}`}>{x.title}</h3>
                <p className="text-sm mt-1">{x.text}</p>
              </div>
            ))}
          </div>
          <h3 className={`font-semibold pt-4 ${gold}`}>{HEADINGS[lang][1]}</h3>
          <ul className="divide-y divide-slate-200 dark:divide-[#1F4A40]">
            {highlights.certifications.map((c) => (
              <li key={c.name} className="py-2.5">
                <p className={`text-sm font-semibold ${ink}`}>{c.name}</p>
                <p className="text-xs">{c.issuer} · {c.date}{c.link ? <> · <a className={`underline ${gold}`} href={c.link} target="_blank" rel="noopener noreferrer">Verify</a></> : null}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title={t.titles[5]}>
          <p>{t.contactSub}</p>
          {links}
        </Section>
      </main>
      {showTop && (
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed right-4 bottom-4 z-50 w-11 h-11 rounded-full bg-[#BFFE3E] text-[#0A211D] text-lg font-bold shadow-lg">↑</button>
      )}
      <footer className="text-center text-xs py-8">© {new Date().getFullYear()} Joshua Mutinda · Nairobi, Kenya</footer>
    </div>
  );
}
