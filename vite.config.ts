import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: ".",
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        login: path.resolve(__dirname, "login.html"),
        register: path.resolve(__dirname, "register.html"),
        courses: path.resolve(__dirname, "courses.html"),
        courseNew: path.resolve(__dirname, "admin/course-new.html"),
        courseEdit: path.resolve(__dirname, "admin/course-edit.html"),
        dashboardStudent: path.resolve(__dirname, "dashboard/student.html"),
        dashboardAdmin: path.resolve(__dirname, "dashboard/admin.html"),
      },
    },
  },
});
