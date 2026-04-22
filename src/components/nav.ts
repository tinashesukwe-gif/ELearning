import type { Session } from "../types.ts";
import { getSession, logout } from "../lib/auth.ts";

type NavActive =
  | "home"
  | "courses"
  | "create"
  | "student-dash"
  | "admin-dash"
  | "login"
  | "register";

export function mountSiteNav(
  el: HTMLElement,
  options: { active?: NavActive } = {},
): void {
  const session: Session | null = getSession();
  const { active } = options;

  const link = (href: string, label: string, key: NavActive) =>
    `<a class="nav-link${active === key ? " is-active" : ""}" href="${href}">${label}</a>`;

  const authBlock = session
    ? `
      <span class="nav-user">${escapeHtml(session.name)} <span class="nav-role">${session.role}</span></span>
      ${session.role === "admin" ? link("/dashboard/admin.html", "Admin", "admin-dash") : link("/dashboard/student.html", "Dashboard", "student-dash")}
      <button type="button" class="btn btn-ghost btn-sm" data-logout>Log out</button>
    `
    : `
      <div class="nav-auth-group" role="group" aria-label="Account">
        <a class="btn btn-secondary btn-sm${active === "login" ? " is-auth-active" : ""}" href="/login.html">Log in</a>
        <a class="btn btn-primary btn-sm${active === "register" ? " is-auth-active" : ""}" href="/register.html">Register</a>
      </div>
    `;

  const adminExtras = session?.role === "admin"
    ? link("/admin/course-new.html", "New course", "create")
    : "";

  el.innerHTML = `
    <header class="site-header">
      <div class="shell site-header__inner">
        <a class="brand" href="/index.html">
          <span class="brand__mark">&lt;/&gt;</span>
          <span class="brand__text">ProgLearn</span>
        </a>
        <nav class="site-nav" aria-label="Primary">
          ${link("/index.html", "Home", "home")}
          ${link("/courses.html", "Courses", "courses")}
          ${adminExtras}
        </nav>
        <div class="site-nav-actions">
          ${authBlock}
        </div>
      </div>
    </header>
  `;

  const btn = el.querySelector("[data-logout]");
  btn?.addEventListener("click", () => {
    logout();
    window.location.href = "/index.html";
  });
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
