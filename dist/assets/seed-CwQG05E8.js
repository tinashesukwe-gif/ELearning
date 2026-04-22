(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const w={users:"pl_users",courses:"pl_courses",seeded:"pl_seeded",session:"pl_session"};function d(t,s){try{const e=localStorage.getItem(t);return e?JSON.parse(e):s}catch{return s}}function m(t,s){localStorage.setItem(t,JSON.stringify(s))}const a=w;function p(){return a.session}function I(){try{const t=sessionStorage.getItem(p());return t?JSON.parse(t):null}catch{return null}}function f(t){sessionStorage.setItem(p(),JSON.stringify(t))}function A(){sessionStorage.removeItem(p())}function O(){A()}function g(){return d(a.users,[])}function h(t){m(a.users,t)}function S(t){const s=t.trim().toLowerCase();return g().find(e=>e.email.toLowerCase()===s)}function x(t,s){const e=S(t);if(!e||e.password!==s)return null;const r={userId:e.id,role:e.role,email:e.email,name:e.name};return f(r),r}function C(t,s,e){if(S(s))return"An account with this email already exists.";if(e.length<6)return"Password must be at least 6 characters.";const r=g(),n={id:crypto.randomUUID(),email:s.trim().toLowerCase(),password:e,name:t.trim(),role:"student",createdAt:new Date().toISOString()};r.push(n),h(r);const o={userId:n.id,role:n.role,email:n.email,name:n.name};return f(o),null}function L(t,s={}){const e=I(),{active:r}=s,n=(y,v,b)=>`<a class="nav-link${r===b?" is-active":""}" href="${y}">${v}</a>`,o=e?`
      <span class="nav-user">${P(e.name)} <span class="nav-role">${e.role}</span></span>
      ${e.role==="admin"?n("/dashboard/admin.html","Admin","admin-dash"):n("/dashboard/student.html","Dashboard","student-dash")}
      <button type="button" class="btn btn-ghost btn-sm" data-logout>Log out</button>
    `:`
      <div class="nav-auth-group" role="group" aria-label="Account">
        <a class="btn btn-secondary btn-sm${r==="login"?" is-auth-active":""}" href="/login.html">Log in</a>
        <a class="btn btn-primary btn-sm${r==="register"?" is-auth-active":""}" href="/register.html">Register</a>
      </div>
    `,i=(e==null?void 0:e.role)==="admin"?n("/admin/course-new.html","New course","create"):"";t.innerHTML=`
    <header class="site-header">
      <div class="shell site-header__inner">
        <a class="brand" href="/index.html">
          <span class="brand__mark">&lt;/&gt;</span>
          <span class="brand__text">ProgLearn</span>
        </a>
        <nav class="site-nav" aria-label="Primary">
          ${n("/index.html","Home","home")}
          ${n("/courses.html","Courses","courses")}
          ${i}
        </nav>
        <div class="site-nav-actions">
          ${o}
        </div>
      </div>
    </header>
  `;const u=t.querySelector("[data-logout]");u==null||u.addEventListener("click",()=>{O(),window.location.href="/index.html"})}function P(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function l(){return d(a.courses,[])}function c(t){m(a.courses,t)}function U(t){return l().find(s=>s.id===t)}function $(t){const s={...t,id:crypto.randomUUID(),updatedAt:new Date().toISOString()},e=l();return e.unshift(s),c(e),s}function _(t,s){const e=l(),r=e.findIndex(o=>o.id===t);if(r===-1)return null;const n={...e[r],...s,updatedAt:new Date().toISOString()};return e[r]=n,c(e),n}function N(t){const s=l(),e=s.filter(r=>r.id!==t);return e.length===s.length?!1:(c(e),!0)}const D=[{title:"Rust Systems Programming",description:"Ownership, borrowing, and building safe CLI tools. Projects include a file indexer and async TCP chat.",language:"Rust",level:"Intermediate",durationHours:28},{title:"TypeScript for Application Developers",description:"Typed APIs, generics, and structural typing. Ship a small SPA with strict compiler settings.",language:"TypeScript",level:"Beginner",durationHours:18},{title:"Go Microservices",description:"HTTP servers, context cancellation, and observability. Deploy services with Docker Compose.",language:"Go",level:"Advanced",durationHours:36},{title:"Python Data Structures & Algorithms",description:"Big-O intuition, heaps, graphs, and interview-style problem sets with clear explanations.",language:"Python",level:"Intermediate",durationHours:22}];function H(){if(d(a.seeded,!1))return;const t={id:crypto.randomUUID(),email:"admin@proglearn.dev",password:"admin123",name:"Platform Admin",role:"admin",createdAt:new Date().toISOString()},s={id:crypto.randomUUID(),email:"student@proglearn.dev",password:"student123",name:"Alex Chen",role:"student",createdAt:new Date().toISOString()};h([t,s]);const e=new Date().toISOString(),r=D.map(n=>({...n,id:crypto.randomUUID(),createdBy:t.id,updatedAt:e}));c(r),m(a.seeded,!0)}export{l as a,U as b,$ as c,N as d,H as e,g as f,I as g,x as l,L as m,C as r,_ as u};
