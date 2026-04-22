import { mountSiteNav } from "../components/nav.ts";
import { getSession } from "../lib/auth.ts";
import { createCourse } from "../lib/courses.ts";
import { ensureSeed } from "../lib/seed.ts";

ensureSeed();

const session = getSession();
if (!session) {
  window.location.href = "/login.html";
} else if (session.role !== "admin") {
  window.location.href = "/dashboard/student.html";
} else {
  const navRoot = document.getElementById("nav-root");
  if (navRoot) mountSiteNav(navRoot, { active: "create" });

  const form = document.getElementById("course-form") as HTMLFormElement | null;
  const alertEl = document.getElementById("alert");

  function showError(msg: string): void {
    if (!alertEl) return;
    alertEl.innerHTML = `<div class="alert alert-error">${msg}</div>`;
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = getSession();
    if (!s || s.role !== "admin") {
      window.location.href = "/login.html";
      return;
    }
    const fd = new FormData(form);
    const title = String(fd.get("title") ?? "").trim();
    const language = String(fd.get("language") ?? "").trim();
    const level = String(fd.get("level") ?? "") as "Beginner" | "Intermediate" | "Advanced";
    const durationRaw = Number(fd.get("durationHours"));
    const description = String(fd.get("description") ?? "").trim();
    if (!title || !language || !description || !Number.isFinite(durationRaw) || durationRaw < 1) {
      showError("Please fill all fields with valid values.");
      return;
    }
    createCourse({
      title,
      language,
      level,
      durationHours: Math.round(durationRaw),
      description,
      createdBy: s.userId,
    });
    window.location.href = "/courses.html";
  });
}
