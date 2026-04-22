import { mountSiteNav } from "../components/nav.ts";
import { getSession } from "../lib/auth.ts";
import { deleteCourse, listCourses } from "../lib/courses.ts";
import { ensureSeed } from "../lib/seed.ts";
import type { Course } from "../types.ts";

ensureSeed();

const navRoot = document.getElementById("nav-root");
if (navRoot) mountSiteNav(navRoot, { active: "courses" });

const session = getSession();
const btnNew = document.getElementById("btn-new-course") as HTMLAnchorElement | null;
if (btnNew) btnNew.hidden = session?.role !== "admin";

const listEl = document.getElementById("course-list");

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render(): void {
  if (!listEl) return;
  const courses = listCourses();
  if (courses.length === 0) {
    listEl.innerHTML = `<p class="muted">No courses yet. Admins can create the first one.</p>`;
    return;
  }
  const isAdmin = session?.role === "admin";
  listEl.innerHTML = courses
    .map((c: Course) => {
      const actions = isAdmin
        ? `
        <div class="course-card__actions">
          <a class="btn btn-sm btn-secondary" href="/admin/course-edit.html?id=${encodeURIComponent(c.id)}">Edit</a>
          <button type="button" class="btn btn-sm btn-danger" data-delete="${escapeHtml(c.id)}">Delete</button>
        </div>`
        : "";
      return `
      <article class="card course-card">
        <div class="course-card__meta">
          <span class="pill">${escapeHtml(c.language)}</span>
          <span class="pill pill--accent">${escapeHtml(c.level)}</span>
          <span class="pill">${c.durationHours}h</span>
        </div>
        <h3 style="margin:0;font-size:1.1rem">${escapeHtml(c.title)}</h3>
        <p class="muted" style="margin:0;font-size:0.92rem;line-height:1.5">${escapeHtml(c.description)}</p>
        ${actions}
      </article>`;
    })
    .join("");

  listEl.querySelectorAll<HTMLButtonElement>("[data-delete]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-delete");
      if (!id || !confirm("Delete this course? This cannot be undone.")) return;
      deleteCourse(id);
      render();
    });
  });
}

render();
