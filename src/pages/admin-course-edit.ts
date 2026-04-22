import { mountSiteNav } from "../components/nav.ts";
import { getSession } from "../lib/auth.ts";
import { deleteCourse, getCourse, updateCourse } from "../lib/courses.ts";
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

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get("id");
  const form = document.getElementById("course-form") as HTMLFormElement | null;
  const alertEl = document.getElementById("alert");

  function showError(msg: string): void {
    if (!alertEl) return;
    alertEl.innerHTML = `<div class="alert alert-error">${msg}</div>`;
  }

  if (!courseId) {
    showError("Missing course id.");
  } else {
    const course = getCourse(courseId);
    if (!course) {
      showError("Course not found.");
    } else {
      (document.getElementById("title") as HTMLInputElement).value = course.title;
      (document.getElementById("language") as HTMLInputElement).value = course.language;
      (document.getElementById("level") as HTMLSelectElement).value = course.level;
      (document.getElementById("durationHours") as HTMLInputElement).value = String(
        course.durationHours,
      );
      (document.getElementById("description") as HTMLTextAreaElement).value = course.description;
      form?.removeAttribute("hidden");
    }
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = getSession();
    if (!s || s.role !== "admin" || !courseId) {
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
    const updated = updateCourse(courseId, {
      title,
      language,
      level,
      durationHours: Math.round(durationRaw),
      description,
    });
    if (!updated) {
      showError("Could not update course.");
      return;
    }
    window.location.href = "/courses.html";
  });

  document.getElementById("btn-delete")?.addEventListener("click", () => {
    const s = getSession();
    if (!s || s.role !== "admin" || !courseId) return;
    if (!confirm("Permanently delete this course?")) return;
    deleteCourse(courseId);
    window.location.href = "/courses.html";
  });
}
