import type { Session, User, UserRole } from "../types.ts";
import { readJson, storageKeys, writeJson } from "./storage.ts";

/** sessionStorage only — kept separate from localStorage keys in `storageKeys`. */
const AUTH_SESSION_KEY = "pl_auth_session";

function sessionStorageKey(): string {
  return AUTH_SESSION_KEY;
}

export function getSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(sessionStorageKey());
    if (!raw) return null;
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function setSession(session: Session): void {
  sessionStorage.setItem(sessionStorageKey(), JSON.stringify(session));
}

export function clearSession(): void {
  sessionStorage.removeItem(sessionStorageKey());
}

export function logout(): void {
  clearSession();
}

export function listUsers(): User[] {
  return readJson<User[]>(storageKeys.users, []);
}

export function saveUsers(users: User[]): void {
  writeJson(storageKeys.users, users);
}

export function findUserByEmail(email: string): User | undefined {
  const normalized = email.trim().toLowerCase();
  return listUsers().find((u) => u.email.toLowerCase() === normalized);
}

export function login(email: string, password: string): Session | null {
  const user = findUserByEmail(email);
  const pwd = password.trim();
  if (!user || user.password !== pwd) return null;
  const session: Session = {
    userId: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  };
  setSession(session);
  return session;
}

export function registerStudent(name: string, email: string, password: string): string | null {
  if (findUserByEmail(email)) return "An account with this email already exists.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  const users = listUsers();
  const user: User = {
    id: crypto.randomUUID(),
    email: email.trim().toLowerCase(),
    password,
    name: name.trim(),
    role: "student",
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  const session: Session = {
    userId: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  };
  setSession(session);
  return null;
}

export function requireAuth(): Session {
  const s = getSession();
  if (!s) {
    window.location.href = "/login.html";
    throw new Error("unauthorized");
  }
  return s;
}

export function requireRole(role: UserRole): Session {
  const s = requireAuth();
  if (s.role !== role) {
    window.location.href = s.role === "admin" ? "/dashboard/admin.html" : "/dashboard/student.html";
    throw new Error("forbidden");
  }
  return s;
}
