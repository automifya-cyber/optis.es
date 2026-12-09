import{c as n}from"./createLucideIcon-Dl_QPGEg.js";import{j as a}from"./router-tm_d2F9_.js";import{a as t}from"./site--kyiRtrJ.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s=n("Facebook",[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=n("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=n("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=n("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]),i={instagram:o,facebook:s,linkedin:h};function k({variant:c="list",className:l=""}){return t.length?c==="card"?t.map(e=>{const r=i[e.id];return a.jsxs("a",{href:e.url,target:"_blank",rel:"noopener noreferrer","aria-label":e.ariaLabel,className:"flex items-center gap-3 card-hover rounded-2xl border border-line bg-card p-4",children:[r&&a.jsx(r,{className:"h-6 w-6 text-accent2","aria-hidden":"true"}),a.jsxs("span",{children:[a.jsx("span",{className:"block text-sm font-bold",children:e.name}),a.jsx("span",{className:"text-sm text-muted",children:e.handle})]})]},e.id)}):a.jsx("ul",{className:`flex flex-wrap gap-x-4 gap-y-2 ${l}`,"aria-label":"Redes sociales de OPTIS",children:t.map(e=>{const r=i[e.id];return a.jsx("li",{children:a.jsxs("a",{href:e.url,target:"_blank",rel:"noopener noreferrer","aria-label":e.ariaLabel,className:"inline-flex items-center gap-2 text-ink hover:text-accent2",children:[r&&a.jsx(r,{className:"h-4 w-4","aria-hidden":"true"})," ",e.name]})},e.id)})}):null}export{p as P,k as S};
