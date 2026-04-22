import { mountSiteNav } from "../components/nav.ts";
import { getSession, listUsers } from "../lib/auth.ts";
import { listCourses } from "../lib/courses.ts";
import { ensureSeed } from "../lib/seed.ts";

ensureSeed();

const session = getSession();
if (!session) {
  window.location.href = "/login.html";
} else if (session.role !== "admin") {
  window.location.href = "/dashboard/student.html";
} else {
  const navRoot = document.getElementById("nav-root");
  if (navRoot) mountSiteNav(navRoot, { active: "admin-dash" });

  const welcome = document.getElementById("welcome-line");
  if (welcome) welcome.textContent = `Signed in as ${session.name}.`;
  const emailEl = document.getElementById("profile-email");
  if (emailEl) emailEl.textContent = session.email;

  const users = listUsers();
  const students = users.filter((u) => u.role === "student").length;
  const admins = users.filter((u) => u.role === "admin").length;
  const courses = listCourses();

  const elCourses = document.getElementById("stat-courses");
  const elStudents = document.getElementById("stat-students");
  const elAdmins = document.getElementById("stat-admins");
  if (elCourses) elCourses.textContent = String(courses.length);
  if (elStudents) elStudents.textContent = String(students);
  if (elAdmins) elAdmins.textContent = String(admins);
}
