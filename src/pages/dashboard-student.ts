import { mountSiteNav } from "../components/nav.ts";
import { getSession } from "../lib/auth.ts";
import { listCourses } from "../lib/courses.ts";
import { ensureSeed } from "../lib/seed.ts";

ensureSeed();

const session = getSession();
if (!session) {
  window.location.href = "/login.html";
} else if (session.role !== "student") {
  window.location.href = "/dashboard/admin.html";
} else {
  const navRoot = document.getElementById("nav-root");
  if (navRoot) mountSiteNav(navRoot, { active: "student-dash" });

  const welcome = document.getElementById("welcome-line");
  if (welcome) welcome.textContent = `Hi, ${session.name} — keep building.`;
  const emailEl = document.getElementById("profile-email");
  if (emailEl) emailEl.textContent = session.email;

  const courses = listCourses();
  const totalHours = courses.reduce((acc, c) => acc + c.durationHours, 0);
  const statCourses = document.getElementById("stat-courses");
  const statHours = document.getElementById("stat-hours");
  if (statCourses) statCourses.textContent = String(courses.length);
  if (statHours) statHours.textContent = String(totalHours);
}
