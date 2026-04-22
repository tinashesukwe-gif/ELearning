import type { Course } from "../types.ts";
import { readJson, storageKeys, writeJson } from "./storage.ts";

export function listCourses(): Course[] {
  return readJson<Course[]>(storageKeys.courses, []);
}

export function saveCourses(courses: Course[]): void {
  writeJson(storageKeys.courses, courses);
}

export function getCourse(id: string): Course | undefined {
  return listCourses().find((c) => c.id === id);
}

export function createCourse(
  input: Omit<Course, "id" | "updatedAt">,
): Course {
  const course: Course = {
    ...input,
    id: crypto.randomUUID(),
    updatedAt: new Date().toISOString(),
  };
  const all = listCourses();
  all.unshift(course);
  saveCourses(all);
  return course;
}

export function updateCourse(
  id: string,
  patch: Partial<Pick<Course, "title" | "description" | "language" | "level" | "durationHours">>,
): Course | null {
  const all = listCourses();
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const next: Course = {
    ...all[idx]!,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  all[idx] = next;
  saveCourses(all);
  return next;
}

export function deleteCourse(id: string): boolean {
  const all = listCourses();
  const next = all.filter((c) => c.id !== id);
  if (next.length === all.length) return false;
  saveCourses(next);
  return true;
}
