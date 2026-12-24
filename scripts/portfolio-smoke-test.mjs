import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), "utf8");
const exists = (path) => existsSync(new URL(path, ROOT));

const projectData = read("src/data/projects.js");
const projectUi = read("src/components/sections/Projects.jsx");
const assistant = read("src/utils/portfolioAssistant.js");
const app = read("src/App.jsx");
const nav = read("src/components/layout/Navbar.jsx");
const html = read("index.html");
const available = read("src/components/sections/AvailableFor.jsx");
const skills = read("src/components/sections/Skills.jsx");
const hero = read("src/components/sections/Hero.jsx");
const packageJson = JSON.parse(read("package.json"));

const expectedTitles = [
  "Egypt Air Quality Intelligence Platform",
  "Big Data Project — Distributed Kubernetes Cluster for NYC FHVHV Trip Duration Prediction",
  "IKEA Shopping Analytics Platform",
  "Smart City Real-Time Pipeline",
  "Road Collisions Prediction",
];

const titles = Array.from(projectData.matchAll(/title:\s*"([^"]+)"/g), (match) => match[1]);
assert.deepEqual(titles, expectedTitles, "Featured projects must remain in the approved order.");
const slugs = Array.from(projectData.matchAll(/slug:\s*"([^"]+)"/g), (match) => match[1]);
assert.equal(slugs.length, 5, "Exactly five featured project slugs are expected.");
assert.equal(new Set(slugs).size, 5, "Project slugs must be unique.");
for (const field of ["problem:", "solution:", "impact:", "architecture:", "flow:", "dataset:", "challenges:", "learned:", "highlights:", "stack:", "github:"]) {
  assert.equal((projectData.match(new RegExp(field.replace(":", "\\:") , "g")) || []).length, 5, "Each project must provide " + field);
}

assert.ok(projectUi.includes('import projects from "../../data/projects"'), "Project cards must use canonical project data.");
assert.ok(!projectUi.includes("const projects = ["), "Project descriptions must not be duplicated in the UI component.");
assert.ok(projectUi.includes("selectedProject.flow?.length"), "Project details must render pipeline flow.");
assert.ok(projectUi.includes("selectedProject.highlights?.length"), "Project details must render key highlights.");
assert.ok(projectUi.includes('aria-modal="true"'), "Project details must expose an accessible dialog.");
assert.ok(projectUi.includes("getFocusableElements"), "Project modal must trap keyboard focus.");
assert.ok(projectUi.includes('event.key === "Escape"'), "Project modal must close with Escape.");

assert.ok(assistant.includes('import projects from "../data/projects"'), "Portfolio assistant must use canonical project data.");
assert.ok(!assistant.includes("VITE_GEMINI_API_KEY"), "Private AI keys must never be placed in client-side code.");
assert.ok(!assistant.includes("generativelanguage.googleapis.com"), "No direct browser Gemini request is allowed.");
assert.ok(!("react-router-dom" in packageJson.dependencies), "Unused routing dependencies should not ship with the portfolio.");
assert.ok(!("@icons-pack/react-simple-icons" in packageJson.dependencies), "Unused icon packs should not ship with the portfolio.");

const orderedSections = ["<Hero />", "<About />", "<Skills />", "<Projects />", "<Experience />", "<Certifications />", "<Contact />"];
const sectionPositions = orderedSections.map((section) => app.indexOf(section));
assert.ok(sectionPositions.every((position) => position >= 0), "All required homepage sections must be present.");
assert.ok(sectionPositions.every((position, index) => index === 0 || position > sectionPositions[index - 1]), "Homepage sections must keep the approved order.");
assert.ok(nav.indexOf('{ name: "Projects", id: "projects" }') < nav.indexOf('{ name: "Experience", id: "experience" }'), "Navigation order must match homepage order.");
assert.ok(app.includes('href="#main-content"') && app.includes('id="main-content"'), "Keyboard users need a skip-to-content link.");

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLd, "Structured Person metadata must be present.");
const person = JSON.parse(jsonLd[1]);
assert.equal(person.jobTitle, "Data Engineering Student", "Structured job title must be accurate.");
assert.equal(new Set(person.knowsAbout).size, person.knowsAbout.length, "Structured skills must not contain duplicates.");
assert.ok(html.includes('rel="canonical"'), "Canonical URL must be declared.");
assert.ok(html.includes('property="og:image"'), "Open Graph image must be declared.");
assert.ok(html.includes('name="twitter:card"'), "Twitter card metadata must be declared.");

assert.ok(available.includes("Egypt · Hybrid · Remote"), "Availability should not imply a Cairo-based location.");
assert.ok(skills.includes('"CatBoost"') && skills.includes('"XGBoost"') && skills.includes('"SQL Server"'), "Skills should reflect the showcased project technologies.");

const floatingSkillsStart = hero.indexOf("/* FLOATING SKILLS");
assert.ok(floatingSkillsStart >= 0, "The Hero must define its floating skill labels.");
const floatingSkillsEnd = hero.indexOf("\n\n          </motion.div>", floatingSkillsStart);
assert.ok(floatingSkillsEnd > floatingSkillsStart, "The floating skill section must close before the scroll indicator.");
const floatingSkills = hero.slice(floatingSkillsStart, floatingSkillsEnd);
const expectedHeroSkills = [
  "Data Engineering",
  "Data Insights",
  "Data Orchestration",
  "Data Warehousing",
  "Azure Cloud",
  "ETL Pipelines",
];
assert.equal(floatingSkills.split("<motion.div").length - 1, 6, "The Hero must display exactly six floating skill labels.");
for (const skill of expectedHeroSkills) {
  assert.ok(floatingSkills.includes(skill), "Missing Hero skill label: " + skill);
}
assert.ok(floatingSkills.includes("top-[27%]") && floatingSkills.includes("bottom-[27%]"), "The side labels must be balanced around the portrait.");
assert.ok(hero.includes("w-[190px]") && hero.includes("xl:w-[260px]"), "The portrait sizing must preserve side clearance for the skill labels.");
assert.ok(hero.includes("Data Insights · Analytics") && !hero.includes("Big Data · Analytics"), "The mobile identity block must use the updated Data Insights label.");

const requiredAssets = [
  "public/cv.pdf",
  "public/favicon.svg",
  "public/og-image.webp",
  "public/robots.txt",
  "public/sitemap.xml",
  "src/assets/profile.webp",
  "src/assets/about.webp",
  "src/assets/certificates/depi-achievement.png",
  "src/assets/certificates/huawei-big-data-associate.png",
  "src/assets/certificates/NTI Certification.jpg",
  "src/assets/certificates/top-performer.png",
];
for (const path of requiredAssets) {
  assert.ok(exists(path), "Required public asset is missing: " + path);
}

console.log("Portfolio smoke checks passed: project order, case-study contracts, modal accessibility, assistant safety, section order, SEO, skills, and public assets.");
