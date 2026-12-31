import{r as m}from"./index.DiEladB3.js";var d={exports:{}},i={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f;function x(){if(f)return i;f=1;var c=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function o(l,e,r){var s=null;if(r!==void 0&&(s=""+r),e.key!==void 0&&(s=""+e.key),"key"in e){r={};for(var t in e)t!=="key"&&(r[t]=e[t])}else r=e;return e=r.ref,{$$typeof:c,type:l,key:s,ref:e!==void 0?e:null,props:r}}return i.Fragment=u,i.jsx=o,i.jsxs=o,i}var p;function h(){return p||(p=1,d.exports=x()),d.exports}var k=h();const R=({actions:c})=>{const[u,o]=m.useState("light");m.useEffect(()=>{const n=localStorage.getItem("theme")||"light";o(n),l(n)},[]);const l=t=>{const n=document.documentElement,a=document.body;t==="dark"?(n.classList.add("dark"),a.style.color="#c9d1d9",a.style.backgroundColor="#0d1117"):(n.classList.remove("dark"),a.style.color="#24292f",a.style.backgroundColor="#ffffff"),a.setAttribute("data-mode",t),localStorage.setItem("theme",t)},e=u==="dark"?"light":"dark",r=c[e],s=()=>{o(e),l(e)};return k.jsx("button",{onClick:s,style:{position:"fixed",right:"1.5rem",top:"1.5rem",zIndex:50,background:"none",border:"none",cursor:"pointer",padding:"0.25rem",fontSize:"0.75rem",color:u==="dark"?"#8b949e":"#57606a",fontFamily:"'Poppins', 'Noto Sans JP', ui-sans-serif, system-ui, sans-serif",opacity:.6,transition:"opacity 0.2s"},onMouseEnter:t=>{t.currentTarget.style.opacity="1"},onMouseLeave:t=>{t.currentTarget.style.opacity="0.6"},"aria-label":r.label,children:r.text})};export{R as default};
