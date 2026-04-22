import{e as d,m as u,g as m,a as p,d as f}from"./seed-CwQG05E8.js";d();const r=document.getElementById("nav-root");r&&u(r,{active:"courses"});const t=m(),i=document.getElementById("btn-new-course");i&&(i.hidden=(t==null?void 0:t.role)!=="admin");const l=document.getElementById("course-list");function n(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function o(){if(!l)return;const s=p();if(s.length===0){l.innerHTML='<p class="muted">No courses yet. Admins can create the first one.</p>';return}const c=(t==null?void 0:t.role)==="admin";l.innerHTML=s.map(e=>{const a=c?`
        <div class="course-card__actions">
          <a class="btn btn-sm btn-secondary" href="/admin/course-edit.html?id=${encodeURIComponent(e.id)}">Edit</a>
          <button type="button" class="btn btn-sm btn-danger" data-delete="${n(e.id)}">Delete</button>
        </div>`:"";return`
      <article class="card course-card">
        <div class="course-card__meta">
          <span class="pill">${n(e.language)}</span>
          <span class="pill pill--accent">${n(e.level)}</span>
          <span class="pill">${e.durationHours}h</span>
        </div>
        <h3 style="margin:0;font-size:1.1rem">${n(e.title)}</h3>
        <p class="muted" style="margin:0;font-size:0.92rem;line-height:1.5">${n(e.description)}</p>
        ${a}
      </article>`}).join(""),l.querySelectorAll("[data-delete]").forEach(e=>{e.addEventListener("click",()=>{const a=e.getAttribute("data-delete");!a||!confirm("Delete this course? This cannot be undone.")||(f(a),o())})})}o();
