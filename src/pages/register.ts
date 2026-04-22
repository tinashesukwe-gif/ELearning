import { mountSiteNav } from "../components/nav.ts";
import { getSession, registerStudent } from "../lib/auth.ts";
import { ensureSeed } from "../lib/seed.ts";

ensureSeed();

const existing = getSession();
if (existing) {
  window.location.href =
    existing.role === "admin" ? "/dashboard/admin.html" : "/dashboard/student.html";
}

const navRoot = document.getElementById("nav-root");
if (navRoot) mountSiteNav(navRoot, { active: "register" });

const form = document.getElementById("register-form") as HTMLFormElement | null;
const alertEl = document.getElementById("alert");

function showError(msg: string): void {
  if (!alertEl) return;
  alertEl.innerHTML = `<div class="alert alert-error" role="alert">${msg}</div>`;
}

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const name = String(fd.get("name") ?? "");
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  const err = registerStudent(name, email, password);
  if (err) {
    showError(err);
    return;
  }
  window.location.href = "/dashboard/student.html";
});
