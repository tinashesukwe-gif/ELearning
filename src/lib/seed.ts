import type { Course, User } from "../types.ts";
import { listUsers, saveUsers } from "./auth.ts";
import { saveCourses } from "./courses.ts";
import { readJson, storageKeys, writeJson } from "./storage.ts";

const SAMPLE_COURSES: Omit<Course, "id" | "updatedAt" | "createdBy">[] = [
  {
    title: "Rust Systems Programming",
    description:
      "Ownership, borrowing, and building safe CLI tools. Projects include a file indexer and async TCP chat.",
    language: "Rust",
    level: "Intermediate",
    durationHours: 28,
  },
  {
    title: "TypeScript for Application Developers",
    description:
      "Typed APIs, generics, and structural typing. Ship a small SPA with strict compiler settings.",
    language: "TypeScript",
    level: "Beginner",
    durationHours: 18,
  },
  {
    title: "Go Microservices",
    description:
      "HTTP servers, context cancellation, and observability. Deploy services with Docker Compose.",
    language: "Go",
    level: "Advanced",
    durationHours: 36,
  },
  {
    title: "Python Data Structures & Algorithms",
    description:
      "Big-O intuition, heaps, graphs, and interview-style problem sets with clear explanations.",
    language: "Python",
    level: "Intermediate",
    durationHours: 22,
  },
];

function defaultAdminAndStudent(): [User, User] {
  const now = new Date().toISOString();
  const admin: User = {
    id: crypto.randomUUID(),
    email: "tapiwamaoro@gmail.com",
    password: "123456",
    name: "Tapiwa Maoro",
    role: "admin",
    createdAt: now,
  };
  const demoStudent: User = {
    id: crypto.randomUUID(),
    email: "student@proglearn.dev",
    password: "student123",
    name: "Alex Chen",
    role: "student",
    createdAt: now,
  };
  return [admin, demoStudent];
}

/**
 * Seeds demo users/courses when missing.
 * If `pl_seeded` was set but `pl_users` was cleared (partial localStorage wipe),
 * we still recreate users so login keeps working.
 */
export function ensureSeed(): void {
  const users = listUsers();
  const coursesJson = readJson<Course[]>(storageKeys.courses, []);
  const seededFlag = readJson<boolean>(storageKeys.seeded, false);

  if (users.length > 0) {
    if (!seededFlag) writeJson(storageKeys.seeded, true);
    return;
  }

  const [admin, demoStudent] = defaultAdminAndStudent();
  saveUsers([admin, demoStudent]);

  if (coursesJson.length === 0) {
    const now = new Date().toISOString();
    const courses: Course[] = SAMPLE_COURSES.map((c) => ({
      ...c,
      id: crypto.randomUUID(),
      createdBy: admin.id,
      updatedAt: now,
    }));
    saveCourses(courses);
  }

  writeJson(storageKeys.seeded, true);
}
