import { mountSiteNav } from "../components/nav.ts";
import { ensureSeed } from "../lib/seed.ts";

ensureSeed();
const root = document.getElementById("nav-root");
if (root) mountSiteNav(root, { active: "home" });
