import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), "utf8");
const exists = (path) => existsSync(new URL(path, ROOT));

const projectData = read("src/data/projects.js");
const projectUi = read("src/components/sections/Projects.jsx");
const assistant = read("src/utils/portfolioAssistant.js");
const chatBot = read("src/components/chatbot/ChatBot.jsx");
const chatWindow = read("src/components/chatbot/ChatWindow.jsx");
const imageUtils = read("src/utils/responsiveImages.js");
const styles = read("src/index.css");
const themeProvider = read("src/components/common/ThemeProvider.jsx");
const footer = read("src/components/layout/Footer.jsx");
const sectionWrapper = read("src/components/common/SectionWrapper.jsx");
const customCursor = read("src/components/common/CustomCursor.jsx");
const projectDetailsSource = read("src/pages/ProjectDetails.jsx");
const app = read("src/App.jsx");
const entry = read("src/main.jsx");
const nav = read("src/components/layout/Navbar.jsx");
const html = read("index.html");
const skills = read("src/components/sections/Skills.jsx");
const hero = read("src/components/sections/Hero.jsx");
const about = read("src/components/sections/About.jsx");
const experience = read("src/components/sections/Experience.jsx");
const certifications = read("src/components/sections/Certifications.jsx");
const contact = read("src/components/sections/Contact.jsx");
const contactApi = read("api/contact.js");
const readme = read("README.md");
const queryExample = read("docs/query-optimization-example.md");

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
const anchors = Array.from(projectData.matchAll(/anchor:\s*"([^"]+)"/g), (match) => match[1]);
assert.equal(slugs.length, 5, "Exactly five featured project slugs are expected.");
assert.equal(new Set(slugs).size, 5, "Project slugs must be unique.");
assert.equal(anchors.length, 5, "Each project needs a short deep-link anchor.");
assert.equal(new Set(anchors).size, 5, "Project anchors must be unique.");
for (const field of ["problem:", "solution:", "impact:", "architecture:", "flow:", "dataset:", "challenges:", "learned:", "highlights:", "stack:", "github:", "result:"]) {
  assert.equal((projectData.match(new RegExp(field.replace(":", "\\:"), "g")) || []).length, 5, "Each project must provide " + field);
}
assert.ok(!projectData.includes("92.6%"), "The invalid pre-leakage accuracy must not appear in project content.");
assert.ok(!projectData.includes("road-collision-severity-app.streamlit.app"), "The unverified old Road demo must not be linked.");
assert.ok(projectData.includes("Kafka for pipeline events"), "FHVHV must not be described as trip-data Kafka streaming.");
assert.ok(projectData.includes("source-specific coverage qualifications"), "Governorate platform scope must be qualified by source-specific evidence.");
assert.ok(projectData.includes("10 public tables") && projectData.includes("6 foreign-key relationships"), "EAQI OLTP must retain verified table and FK counts.");
assert.ok(projectData.includes("six-tab Operations dashboard"), "EAQI Operations scope must remain explicit.");
assert.ok(projectData.includes("optional-key, per-sensor station measurement records"), "EAQI must distinguish optional OpenAQ station measurements.");
assert.ok(projectData.includes("CAMS Global model output") && projectData.includes("provider-default Best Match selection"), "EAQI must distinguish the two Open-Meteo model-output products.");
assert.ok(!projectData.includes("Three active provider feeds") && !projectData.includes("3 provider feeds"), "EAQI must not describe all three adapters as active feeds on every cycle.");
assert.ok(projectData.includes("seven-day request does not guarantee seven complete forecast days"), "EAQI forecast horizon wording must remain evidence-based.");
assert.ok(projectData.includes("OLTP_OPERATIONS_ERD.png") && projectData.includes("OLTP_OPERATIONS_ERD.drawio"), "EAQI case study must link the ERD image and editable source.");

assert.ok(projectUi.includes('import projects from "../../data/projects"'), "Project cards must use canonical project data.");
assert.ok(!projectUi.includes("const projects = ["), "Project descriptions must not be duplicated in the UI component.");
assert.ok(projectUi.includes("selectedProject.flow?.length") && projectUi.includes("selectedProject.flow.map"), "Project details must render the selected project pipeline flow.");
assert.ok(projectUi.includes('aria-modal="true"'), "Project details must expose an accessible dialog.");
assert.ok(projectUi.includes("getFocusable"), "Project modal must trap keyboard focus.");
assert.ok(projectUi.includes('event.key === "Escape"'), "Project modal must close with Escape.");
assert.ok(projectUi.includes("project.github"), "GitHub links must appear on project cards.");
assert.ok(projectUi.includes("project.demo &&"), "Available demos must appear on project cards.");
assert.ok(projectUi.includes("projectAnchor"), "Projects must support short direct anchors.");

assert.ok(hero.includes("Building reliable batch and streaming data platforms."), "Hero headline must clearly position the data engineering focus.");
assert.ok(hero.includes("/images/profile-560.webp") && hero.includes("fetchPriority=\"high\""), "Hero portrait must use the local responsive image and high fetch priority.");
assert.ok(about.includes("/images/profile-360.webp") && about.includes("sizes=\"280px\""), "About portrait must use responsive local image variants.");
assert.ok(hero.includes("Sources") && hero.includes("Kafka") && hero.includes("Spark") && hero.includes("Delta") && hero.includes("Dashboard"), "Hero must include the interactive data pipeline.");
assert.ok(hero.includes("setActiveStage"), "Each hero pipeline step must be interactive.");
assert.ok(hero.includes("href=\"#air-quality\""), "Hero project deep link must be valid.");
assert.ok(hero.includes("Cairo") && hero.includes("Hybrid") && hero.includes("Remote"), "Availability must name Cairo, hybrid, and remote.");
assert.ok(!/27\s+governorates/i.test(hero), "Unverified governorate coverage must not appear as a Hero metric.");
assert.ok(!hero.includes("10+") && !hero.includes("5+"), "Repeated training metrics must not be displayed in the Hero.");
assert.ok(about.includes("/images/profile-360.webp"), "Hero and About must use the same optimized public portrait family.");
assert.ok(!about.includes("10+") && !about.includes("5+"), "Repeated training metrics must not appear in About.");

const orderedSections = ["<Hero />", "<Projects />", "<Experience />", "<Skills />", "<About />", "<Certifications />", "<Contact />"];
const sectionPositions = orderedSections.map((section) => app.indexOf(section));
assert.ok(sectionPositions.every((position) => position >= 0), "All required homepage sections must be present.");
assert.ok(sectionPositions.every((position, index) => index === 0 || position > sectionPositions[index - 1]), "Homepage sections must keep the approved order.");
for (const id of ["projects", "experience", "skills", "about", "certifications", "contact"]) {
  assert.ok(app.includes(`sectionId="${id}"`), `The ${id} navigation anchor must exist before its lazy section loads.`);
  assert.ok(!read(`src/components/sections/${{projects:"Projects",experience:"Experience",skills:"Skills",about:"About",certifications:"Certifications",contact:"Contact"}[id]}.jsx`).includes(`id="${id}"`), `The ${id} section must not duplicate its persistent wrapper anchor.`);
}
assert.ok(sectionWrapper.includes("<div id={id}"), "Lazy section wrappers must expose stable anchor IDs before content is loaded.");
assert.ok(nav.indexOf('{ name: "Projects", id: "projects" }') < nav.indexOf('{ name: "Experience", id: "experience" }'), "Navigation order must match homepage order.");
assert.ok(nav.includes('"#top"') && nav.includes('startsWith("/projects/")') && !nav.includes('{ name: "Home", id: "top" }'), "Logo must return home from case studies and represent the homepage.");
assert.ok(nav.includes('event.key === "Escape"') && nav.includes("menuButtonRef.current?.focus()"), "Mobile navigation must close with Escape and restore focus.");
assert.ok(!nav.includes("animate={{ opacity: [0.3, 1, 0.3]"), "Navbar must not use a pulsing logo dot.");
assert.ok(!nav.includes("framer-motion") && !hero.includes("framer-motion"), "The initial navigation and Hero must not pull the animation runtime into the entry bundle.");
assert.ok(!sectionWrapper.includes("framer-motion") && !customCursor.includes("framer-motion"), "Scroll reveals and the custom cursor must use lightweight native browser APIs.");
assert.ok(nav.includes("navbar-enter") && nav.includes("navbar-menu-enter") && hero.includes("hero-enter-left") && hero.includes("hero-enter-right"), "Native CSS motion must preserve the Hero and navigation entrance animations.");
assert.ok(sectionWrapper.includes("IntersectionObserver") && sectionWrapper.includes("section-reveal"), "Section reveal animations must remain viewport-triggered.");
assert.ok(sectionWrapper.includes('getBoundingClientRect().top < window.innerHeight') && sectionWrapper.includes('classList.add("will-reveal")') && styles.includes(".section-reveal.will-reveal"), "Only below-the-fold sections should receive scroll-reveal hiding and transitions.");
const firstProjectCard = projectUi.slice(
  projectUi.indexOf("projects.map((project, index) => ("),
  projectUi.indexOf("</article>")
);
assert.ok(firstProjectCard && !firstProjectCard.includes("whileInView") && !firstProjectCard.includes("initial="), "The initially visible first project card must not delay the page LCP with an entrance animation.");
assert.ok(!projectUi.includes("framer-motion") && !projectUi.includes("<motion.") && styles.includes(".project-modal-backdrop") && styles.includes(".project-modal-panel"), "Project cards and their details modal must use lightweight CSS transitions without pulling Framer Motion into the initial project chunk.");
assert.ok(customCursor.includes("matchMedia") && customCursor.includes("pointer: fine") && customCursor.includes("prefers-reduced-motion"), "The custom cursor must only activate for precise pointers when reduced motion is not requested.");
assert.ok(html.includes('classList.add("motion-ready")') && styles.includes("html.motion-ready .section-reveal"), "Scroll animations must be enabled before first paint without hiding content for reduced-motion users.");
assert.ok(projectDetailsSource.includes('figcaption className="px-2 pb-1 pt-3 text-xs text-slate-400"') && projectDetailsSource.includes('Previous case study</span>') && projectDetailsSource.includes('Next case study</span>'), "Project case study captions and navigation labels must meet text contrast requirements.");
assert.ok(app.includes('href="#main-content"') && app.includes('id="main-content"'), "Keyboard users need a skip-to-content link.");
assert.ok(!app.includes("ScrollProgress"), "The fixed scroll indicator must not overlap mobile content.");
assert.ok(app.includes("ThemeProvider") && app.includes("ProjectDetails"), "Theme and project routes must be wired.");
assert.ok(app.includes("IntersectionObserver") && app.includes("rootMargin: \"480px 0px\""), "Below-the-fold sections must wait for viewport proximity before importing their chunks.");
assert.ok(app.includes("eagerProjectsOnDesktop") && app.includes("eagerProjectsModule") && app.includes('sectionId="projects" eager={eagerProjectsOnDesktop}'), "Desktop viewports must preload the above-the-fold projects section while mobile keeps it deferred.");
assert.ok(entry.includes("desktopProjectsVisible") && entry.includes('await import("./components/sections/Projects")') && entry.includes("bootstrapPortfolio();"), "Desktop entry must wait for the first visible projects chunk before initial render, without delaying mobile startup.");
assert.ok(app.includes('className={eager ? "min-h-[1772px] xl:min-h-[1694px]" : undefined}'), "Desktop project skeletons must reserve responsive measured section heights to prevent layout shifts.");
assert.ok(app.includes('role="status" aria-live="polite" aria-label="Loading section"'), "Loading skeletons must expose a valid accessible status landmark.");
assert.ok(app.includes("<NotFound />"), "Unknown routes must render a real not-found page.");
assert.ok(exists("src/components/common/CustomCursor.jsx") && exists("src/components/common/ThemeProvider.jsx") && exists("src/pages/ProjectDetails.jsx"), "Theme and project files must exist.");

const coreSkills = skills.match(/const coreSkills = \[([\s\S]*?)\n\];/)?.[1] || "";
assert.equal((coreSkills.match(/name:/g) || []).length, 15, "Show approximately 15 core skills.");
assert.ok(skills.includes("Also familiar with"), "Secondary skills must remain available without dominating the page.");
assert.ok(skills.includes("evidence:"), "Core skills must link to project or training evidence.");
assert.ok(experience.indexOf("Huawei Big Data Associate Trainee") < experience.indexOf("Data Engineer Trainee"), "Experience must be newest first.");
assert.ok(experience.includes("30–40% in training exercises"), "Query improvement must be contextualized as training only.");
assert.ok(experience.includes("4–30 August 2026") && experience.includes("95%"), "Huawei dates and score must match the certificate.");
assert.ok(certifications.includes("Business English Track") && certifications.includes("Clean Code"), "Business English and Clean Code credentials must be included.");
assert.ok(!/badge:\s*"[^"]*[\u{1F300}-\u{1FAFF}]/u.test(certifications), "Certification cards must not use emoji badges.");

assert.ok(assistant.includes('import projects from "../data/projects"'), "Portfolio assistant must use canonical project data.");
assert.ok(assistant.includes("arabicGreeting") && assistant.includes("السلام عليكم"), "Arabic greetings must be recognized without relying on JavaScript word boundaries.");
assert.ok(assistant.includes("arabicProjectSummaries") && assistant.includes("منصة ذكاء جودة الهواء"), "Arabic project questions must return localized project explanations.");
assert.ok(chatBot.includes('lazy(() => import("./ChatWindow"))'), "The assistant conversation window must load only when opened.");
assert.ok(!chatBot.includes("framer-motion") && chatBot.includes("assistant-trigger"), "The floating assistant must not pull the animation runtime into the entry bundle.");
assert.ok(chatWindow.includes("assistant-window-enter"), "The assistant window must keep a lightweight native entrance animation.");
assert.ok(chatWindow.includes("voiceLanguage") && chatWindow.includes("ar-EG") && chatWindow.includes('dir="auto"'), "The assistant must support Arabic voice input and bidirectional message text.");
assert.ok(imageUtils.includes("getResponsiveImageSrcSet") && imageUtils.includes("400, 640, 960, 1280"), "Project images must expose responsive WebP variants.");
assert.ok(projectUi.includes("getResponsiveImageSrcSet(project.image)") && projectUi.includes("sizes="), "Project cards must request image sizes appropriate to their display area.");
assert.ok(projectUi.includes('loading={index === 0 ? "eager" : "lazy"}') && projectUi.includes('fetchPriority={index === 0 ? "high" : "auto"}') && projectUi.includes('decoding={index === 0 ? "sync" : "async"}'), "The first visible project image must receive eager high-priority decoding while lower cards remain lazy.");
assert.ok(styles.includes("/fonts/ibm-plex-sans.woff2") && styles.includes("/fonts/ibm-plex-mono.woff2"), "Typography must use locally hosted IBM Plex fonts.");
assert.ok(styles.includes(".text-amber-100") && styles.includes(".text-slate-200"), "Light theme must retain readable project result labels and secondary actions.");
assert.ok(read("public/images/projects/smart-city-streaming-architecture.svg").includes("Replay &amp; recovery"), "Smart City architecture SVG must be XML-safe.");
assert.ok(!html.includes("fonts.googleapis.com") && !html.includes("fonts.gstatic.com"), "Google Fonts must not block the initial render.");
assert.ok(html.includes("/images/profile-560.webp") && html.includes("imagesrcset="), "The hero portrait must be discoverable through an image preload.");
assert.ok(html.includes("/images/projects/egypt-air-quality-640.webp") && html.includes('media="(min-width: 1024px) and (min-height: 900px)"'), "The first project image must be preloaded only when it can enter a tall desktop viewport.");
assert.ok(themeProvider.includes('meta[name="theme-color"]'), "The browser theme color must follow the selected theme.");
assert.ok(footer.includes("text-slate-400"), "Footer secondary text must use accessible contrast colors.");
assert.ok(!assistant.includes("VITE_GEMINI_API_KEY"), "Private AI keys must never be placed in client-side code.");
assert.ok(!assistant.includes("generativelanguage.googleapis.com"), "No direct browser Gemini request is allowed.");
assert.ok(!("react-router-dom" in packageJson.dependencies), "Unused routing dependencies should not ship with the portfolio.");

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLd, "Structured Person metadata must be present.");
const person = JSON.parse(jsonLd[1]);
assert.equal(person.jobTitle, "Data Engineering Student", "Structured job title must be accurate.");
assert.equal(new Set(person.knowsAbout).size, person.knowsAbout.length, "Structured skills must not contain duplicates.");
assert.ok(html.includes('rel="canonical"'), "Canonical URL must be declared.");
assert.ok(html.includes('property="og:image"') && html.includes("og-image.jpg"), "Open Graph image must use a PNG/JPG-compatible asset.");
assert.ok(html.includes('name="twitter:card"'), "Twitter card metadata must be declared.");
assert.ok(html.includes("window.vaq") && html.includes("/_vercel/insights/script.js"), "Vercel Analytics must queue events and load the tracking script.");
assert.ok(html.includes("saadawy-theme"), "Theme pre-hydration must exist.");
assert.ok(read("package.json").includes("prerender-project-pages.mjs"), "Production build must prerender project pages for search and social crawlers.");
assert.ok(exists("scripts/prerender-project-pages.mjs"), "Project prerender script must exist.");
assert.ok(read("vercel.json").includes('"trailingSlash": true'), "Project routes must resolve to generated static directories without SPA rewrites.");
assert.ok(!read("vercel.json").includes("\"rewrites\""), "Static project HTML must not be shadowed by a root SPA rewrite.");
for (const header of ["X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy"]) {
  assert.ok(read("vercel.json").includes(header), "Missing security response header: " + header);
}
const projectDetails = read("src/pages/ProjectDetails.jsx");
assert.ok(projectDetails.includes("twitter:description") && projectDetails.includes("project-structured-data"), "Project details must keep social metadata and structured data in sync.");
assert.ok(projectDetails.includes("Skip to project details"), "Project details need a keyboard skip link.");
assert.ok(projectDetails.includes("text-slate-400") && !projectDetails.includes("text-slate-500"), "Project case-study secondary labels must meet dark-theme contrast.");
assert.ok(projectDetails.includes("project.erdImage") && projectDetails.includes("project.erdSource") && projectDetails.includes("project.sourceAudit"), "Case studies must render ERD and source-audit links.");
assert.ok(read("scripts/prerender-project-pages.mjs").includes("editable OLTP ERD source") && read("scripts/prerender-project-pages.mjs").includes("EAQI data-source audit"), "Static project HTML must expose ERD and source-audit links to crawlers.");
assert.ok(read("public/sitemap.xml").includes("/projects/egypt-air-quality-intelligence-platform/"), "Project page URLs must be in sitemap.");
for (const name of ["egypt-air-quality","fhvhv-distributed-cluster","ikea-analytics","smart-city-streaming","road-collisions"]) {
  assert.ok(exists("public/images/projects/"+name+".webp"), "Missing optimized project asset "+name);
}
for (const slug of ["egypt-air-quality-intelligence-platform","distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction","ikea-shopping-analytics-platform","smart-city-real-time-pipeline","road-collisions-prediction"]) {
  assert.ok(exists("public/images/social/"+slug+".jpg"), "Missing social preview image "+slug);
}
assert.ok(exists("scripts/generate-social-images.py"), "Social preview image generation must be reproducible.");
assert.ok(exists("scripts/optimize-portfolio-assets.py"), "Responsive image and social banner generation must be reproducible.");
assert.ok(exists("public/fonts/ibm-plex-sans.woff2") && exists("public/fonts/ibm-plex-mono.woff2"), "Local IBM Plex font files must ship with the site.");
assert.ok(exists("public/images/profile-360.webp") && exists("public/images/profile-560.webp"), "Responsive profile image variants must ship with the site.");
assert.ok(exists("public/images/projects/smart-city-streaming-architecture.svg"), "Smart City must use the readable custom architecture visual.");
assert.ok(exists("public/images/projects/egypt-air-quality-640.webp") && exists("public/images/projects/road-collisions-1280.webp"), "Project responsive image sizes must be generated.");
assert.ok(!html.includes("muhammad-saadawy-b52b01226"), "Portfolio metadata must use one LinkedIn URL.");
assert.ok(about.includes("Minia National University"), "Education name must be consistent in the About section.");

assert.ok(contact.includes('fetch("/api/contact"'), "Contact form must send to a server-side endpoint.");
assert.ok(contactApi.includes("RESEND_API_KEY") && contactApi.includes("CONTACT_TO_EMAIL") && contactApi.includes("CONTACT_FROM_EMAIL"), "Resend must use server-side environment variables.");
assert.ok(!contact.includes("mailto:elsameenm@gmail.com?subject"), "Contact form must not fall back to composing an email as its primary submit action.");
assert.ok(readme.includes("RESEND_API_KEY") && readme.includes("Web Analytics"), "Deployment configuration for email and analytics must be documented.");
assert.ok(queryExample.includes("SARGable") && queryExample.includes("STATISTICS IO"), "Interview query example must include a measurable optimization pattern.");

const requiredAssets = [
  "public/cv.pdf",
  "public/favicon.svg",
  "public/og-image.jpg",
  "public/robots.txt",
  "public/sitemap.xml",
  "src/assets/profile.webp",
];
for (const path of requiredAssets) {
  assert.ok(exists(path), "Required asset is missing: " + path);
}

console.log("Portfolio smoke checks passed: verified project content, navigation and accessibility, viewport-based loading, contact API, analytics, static SEO prerender configuration, and assets.");
