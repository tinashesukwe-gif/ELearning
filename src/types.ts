export type UserRole = "admin" | "student";

export type User = {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  language: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  durationHours: number;
  createdBy: string;
  updatedAt: string;
};

export type Session = {
  userId: string;
  role: UserRole;
  email: string;
  name: string;
};
