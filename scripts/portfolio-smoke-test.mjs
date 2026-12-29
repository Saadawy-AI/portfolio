import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import projectsForCategoryTests, { filterProjectsByCategory, projectFilters } from "../src/data/projects.js";
import { coreSkills as coreSkillAssessments, getSkillLevel, getSkillPercentage, getWeightedSkillScore, rankedCoreSkills, skillCriteria } from "../src/data/coreSkills.js";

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
const workflow = read(".github/workflows/ci.yml");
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

const titles = Array.from(projectData.matchAll(/^      title:\s*"([^"]+)"/gm), (match) => match[1]);
const seoDescriptions = Array.from(projectData.matchAll(/seoDescription:\s*"([^"]+)"/g), (match) => match[1]);
assert.equal(seoDescriptions.length, 5, "Every featured project must define a concise SEO description.");
assert.ok(seoDescriptions.every((description) => description.length <= 160), "Project SEO descriptions must stay within 160 characters.");
assert.deepEqual(titles, expectedTitles, "Featured projects must remain in the approved order.");
const slugs = Array.from(projectData.matchAll(/slug:\s*"([^"]+)"/g), (match) => match[1]);
const anchors = Array.from(projectData.matchAll(/anchor:\s*"([^"]+)"/g), (match) => match[1]);
assert.equal(slugs.length, 5, "Exactly five featured project slugs are expected.");
assert.equal(new Set(slugs).size, 5, "Project slugs must be unique.");
assert.equal(anchors.length, 5, "Each project needs a short deep-link anchor.");
assert.equal(new Set(anchors).size, 5, "Project anchors must be unique.");
assert.deepEqual(projectFilters, ["All", "Data Engineering", "Distributed Systems", "Streaming", "Big Data", "ETL", "Cloud", "Analytics", "Machine Learning"], "Project category filters must include all approved categories.");
assert.ok(projectsForCategoryTests.every((project) => Array.isArray(project.filters)), "Every project must support multiple category assignments.");
const categoryCount = (category) => filterProjectsByCategory(projectsForCategoryTests, category).length;
assert.equal(categoryCount("Data Engineering"), 4, "Data Engineering must return every relevant engineering project.");
assert.equal(categoryCount("Streaming"), 2, "Streaming must return every project with event/data streaming.");
assert.equal(categoryCount("Big Data"), 3, "Big Data must return every distributed / large-scale processing project.");
assert.equal(categoryCount("ETL"), 4, "ETL must return every project with an ingestion/transformation/loading workflow.");
assert.equal(categoryCount("Cloud"), 1, "Cloud must remain limited to the Azure cloud-target platform.");
assert.equal(categoryCount("All"), 5, "All must return every featured project.");
assert.ok(filterProjectsByCategory(projectsForCategoryTests, "Streaming").some((project) => project.slug === "egypt-air-quality-intelligence-platform"), "EAQI must be discoverable under Streaming through its Kafka-compatible Event Hubs ingestion path.");
assert.ok(filterProjectsByCategory(projectsForCategoryTests, "Streaming").some((project) => project.slug === "smart-city-real-time-pipeline"), "Smart City must remain discoverable under Streaming.");
assert.ok(!filterProjectsByCategory(projectsForCategoryTests, "Streaming").some((project) => project.slug === "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction"), "FHVHV Kafka pipeline-lifecycle events must not be mislabelled as trip-data streaming.");
for (const field of ["problem:", "solution:", "impact:", "architecture:", "flow:", "dataset:", "challenges:", "learned:", "highlights:", "stack:", "github:", "result:"]) {
  assert.equal((projectData.match(new RegExp(field.replace(":", "\\:"), "g")) || []).length, 5, "Each project must provide " + field);
}
assert.ok(!projectData.includes("92.6%"), "The invalid pre-leakage accuracy must not appear in project content.");
assert.ok(projectData.includes('demo: "https://road-collision-severity-app.streamlit.app/"') && projectData.includes('demoLabel: "Live Demo"'), "Road Collisions must expose the author-confirmed live Streamlit demo.");
assert.ok(assistant.includes('project.demo ? (project.demoLabel || "Live demo") + ": " + project.demo') && assistant.includes('project.demo ? "التجربة: " + project.demo : ""'), "The portfolio assistant must include official project demos in both English and Arabic project answers.");
assert.ok(projectData.includes("Kafka for pipeline events"), "FHVHV must not be described as trip-data Kafka streaming.");
assert.ok(projectData.includes("source-specific coverage qualifications") || projectData.includes("independently qualified data products"), "Governorate platform scope must retain source-specific coverage qualifications.");
assert.ok(projectData.includes("dataProducts: [") && projectData.includes("qualityGates: [") && projectData.includes("modelStatus:"), "EAQI must document its distinct data products, quality gates, and ML release boundary.");
assert.ok(projectData.includes("facts: [") && projectData.includes("architectureLayers: ["), "EAQI must expose scan-friendly project metrics and a structured architecture breakdown.");
assert.ok(projectData.includes("Monthly PM2.5 Gold rows") && projectData.includes("Historical EAC4 3-hourly rows"), "EAQI metric cards must name their product and unit.");
assert.ok(projectData.includes("Airflow coordinates the defined workflow sequence"), "EAQI orchestration must not imply that the cloud pipeline is currently running.");
assert.ok(projectData.includes("324 monthly fact rows") && projectData.includes("SUCCESS_RESEARCH_EMULATION_ONLY"), "EAQI product coverage and research-only forecast status must remain explicit.");
assert.ok(projectDetailsSource.includes("Data products & engineering controls"), "EAQI detail page must render its product and quality-control section.");
assert.ok(projectDetailsSource.includes("project.seoDescription || project.impact"), "Project metadata must prefer concise SEO copy while preserving full case-study content.");
assert.ok(projectDetailsSource.includes("Project metrics") && projectDetailsSource.includes("Architecture layers") && projectDetailsSource.includes("project.architectureLayers.map"), "EAQI detail page must render metric cards and architecture layers.");
assert.ok(projectUi.includes("selectedProject.dataProducts") && projectUi.includes("selectedProject.qualityGates") && projectUi.includes("selectedProject.architectureLayers"), "The project overview modal must expose EAQI architecture, product, and quality summaries.");
assert.ok(read("scripts/prerender-project-pages.mjs").includes("Project metrics") && read("scripts/prerender-project-pages.mjs").includes("Architecture layers"), "Static project HTML must prerender EAQI metrics and architecture layers.");
assert.ok(read("scripts/prerender-project-pages.mjs").includes("<h2>Data products</h2>"), "Static project HTML must prerender the new EAQI product section.");
assert.ok(read("scripts/prerender-project-pages.mjs").includes("project.seoDescription || project.impact.slice(0, 300)"), "Static project metadata must use the concise SEO description.");
assert.ok(read("scripts/prerender-project-pages.mjs").includes("description: project.seoDescription || project.impact"), "Static structured data must use the concise SEO description.");
assert.ok(projectDetailsSource.includes("description,") && projectDetailsSource.includes("const description = project.seoDescription || project.impact"), "Dynamic structured data must use the concise SEO description.");
assert.ok(projectData.includes("10 public tables") && projectData.includes("6 foreign-key relationships"), "EAQI OLTP must retain verified table and FK counts.");
assert.ok(projectData.includes("six-tab Operations dashboard"), "EAQI Operations scope must remain explicit.");
assert.ok(projectData.includes("optional-key, per-sensor station measurement records"), "EAQI must distinguish optional OpenAQ station measurements.");
assert.ok(projectData.includes("CAMS Global model output") && projectData.includes("provider-default Best Match selection"), "EAQI must distinguish the two Open-Meteo model-output products.");
assert.ok(!projectData.includes("Three active provider feeds") && !projectData.includes("3 provider feeds"), "EAQI must not describe all three adapters as active feeds on every cycle.");
assert.ok(projectData.includes("seven-day request does not guarantee seven complete forecast days"), "EAQI forecast horizon wording must remain evidence-based.");
assert.ok(projectData.includes("OLTP_OPERATIONS_ERD.png") && projectData.includes("OLTP_OPERATIONS_ERD.drawio"), "EAQI case study must link the ERD image and editable source.");

assert.ok(projectUi.includes('import projects, { filterProjectsByCategory, projectFilters } from "../../data/projects"'), "Project cards must use canonical project data and shared multi-category filters.");
assert.ok(projectUi.includes("filterProjectsByCategory(projects, activeFilter)") && projectUi.includes("project.filters || []"), "Category selection and text search must both include every project category.");
assert.ok(projectUi.includes("filterProjectsByCategory(projects, filter).length") && projectUi.includes("aria-label={filter +"), "Each category must show its live project count accessibly.");
assert.ok(!projectUi.includes("const projects = ["), "Project descriptions must not be duplicated in the UI component.");
assert.ok(projectUi.includes("selectedProject.flow?.length") && projectUi.includes("selectedProject.flow.map"), "Project details must render the selected project pipeline flow.");
assert.ok(projectUi.includes('aria-modal="true"'), "Project details must expose an accessible dialog.");
assert.ok(projectUi.includes("getFocusable"), "Project modal must trap keyboard focus.");
assert.ok(projectUi.includes("if (!triggerRef.current)") && projectUi.includes("querySelector(\"button[aria-haspopup='dialog']\")") && projectUi.includes("triggerRef.current?.isConnected"), "Direct project-hash modal opens must capture and safely restore focus to a connected project-card trigger.");
assert.ok(projectUi.includes('event.key === "Escape"'), "Project modal must close with Escape.");
assert.ok(projectUi.includes("project.github"), "GitHub links must appear on project cards.");
assert.ok(projectUi.includes("project.demo &&"), "Available demos must appear on project cards.");
assert.ok(projectDetailsSource.includes("project.demo && <a href={project.demo}") && read("scripts/prerender-project-pages.mjs").includes("escapeHtml(project.demo)") && readme.includes("[Live Streamlit Demo](https://road-collision-severity-app.streamlit.app/)"), "The Road Collisions demo must appear on full project pages, prerendered HTML, and the portfolio README.");
assert.ok(projectUi.includes('className="mt-auto flex flex-col items-center gap-2 pt-5"') && projectUi.includes('className="flex flex-wrap items-center justify-center gap-2"') && projectUi.indexOf("Case study") < projectUi.indexOf("Full page"), "Project cards must center Case study on its own row above the centered Full page, GitHub, and Demo actions.");
assert.ok(projectUi.includes("projectAnchor"), "Projects must support short direct anchors.");
assert.ok(projectUi.includes('import { createPortal } from "react-dom"') && projectUi.includes("document.body"), "Project dialogs must render in a document-level portal so transformed sections cannot offset fixed positioning.");
assert.ok(projectUi.includes("h-[76dvh]") && projectUi.includes("items-start justify-center") && projectUi.includes("safe-area-inset-top"), "The mobile project viewer must open from the top and occupy approximately three quarters of the viewport.");
assert.ok(projectUi.includes("project-modal-content") && projectUi.includes("overscroll-contain") && projectUi.includes("overflow-y-auto"), "The mobile project viewer must keep its content in a dedicated, touch-friendly scroll area.");
assert.ok(projectUi.includes("searchQuery") && projectUi.includes("categoryProjects") && projectUi.includes("No projects found"), "Projects must support interactive search, multi-category filtering, and a useful empty state.");
assert.ok(projectUi.includes('htmlFor="project-search"') && projectUi.includes('placeholder="Search by project, technology, or keyword..."') && projectUi.includes("projects-discovery-panel"), "Selected Work search must have a clearly labelled, visually distinct search panel.");
assert.ok(projectUi.includes("projects-filter-panel") && projectUi.includes("projects-filter-grid") && projectUi.includes("Explore by category"), "Selected Work categories must appear in a separate, clearly labelled and spaced filter panel.");
assert.ok(styles.includes(".projects-search-input:focus") && styles.includes(".projects-filter-chip.is-active") && styles.includes(":root[data-theme=\"light\"] .projects-discovery-panel") && styles.includes(":root[data-theme=\"light\"] .projects-filter-chip.is-active"), "Search and category controls must have clear focus/active states in both themes.");
assert.ok(projectUi.includes("onTouchStart") && projectUi.includes("onTouchEnd") && projectUi.includes("goToAdjacentProject") && projectUi.includes("ArrowRight") && projectUi.includes("ArrowLeft"), "Project details must support swipe and keyboard navigation between projects.");
assert.ok(projectUi.includes("modalScrollProgress") && projectUi.includes('role="progressbar"') && projectUi.includes('aria-label="Project reading progress"'), "The project viewer must show accessible reading progress.");
assert.ok(projectUi.includes("FiMaximize2") && projectUi.includes('aria-label={`Open full-size image: ${project.title}`}') && projectUi.includes("View full image"), "Project card images must open in a full-size image viewer.");
assert.ok(projectUi.includes('aria-label={`Open full-size image for ${selectedProject.title}`}') && projectUi.includes("openProjectImage(selectedProject"), "Images inside project details must also open in the full-size viewer.");
assert.ok(projectUi.includes('aria-label="Close enlarged project image"') && projectUi.includes("<span>Close</span>") && projectUi.includes("top-[calc(env(safe-area-inset-top)+5.25rem)]"), "The project image viewer must show a prominent, profile-style Close button.");
assert.ok(projectUi.includes("setLightboxProject(null)") && projectUi.includes("event.key === \"Escape\"") && projectUi.includes("event.key === \"Tab\"") && projectUi.includes("imageTrigger?.focus({ preventScroll: true })"), "The project image viewer must support Escape, focus trapping, and focus restoration.");
assert.ok(projectUi.includes("if (event.target === event.currentTarget) closeProjectImage()") && projectUi.includes("document.body.style.overflow = \"hidden\""), "The project image viewer must close on backdrop click and lock background scrolling.");
assert.ok(styles.includes(".project-image-trigger:hover") && styles.includes(".project-image-expand"), "Project image triggers must have a clear hover treatment and expand affordance.");

assert.ok(hero.includes("Building reliable batch and streaming data platforms."), "Hero headline must clearly position the data engineering focus.");
assert.ok(hero.includes("/images/profile-nti-560.webp") && hero.includes("/images/profile-nti-360.webp 360w") && hero.includes("/images/profile-nti-1120.webp 1120w") && hero.includes("fetchPriority=\"high\""), "Hero portrait must use the versioned local responsive image set and high fetch priority.");
assert.ok(hero.includes("aria-haspopup=\"dialog\"") && hero.includes("Open full-size profile photo"), "The Hero portrait must be an accessible button that opens the full-size image.");
assert.ok(hero.includes("createPortal(") && hero.includes("document.body"), "The enlarged portrait dialog must render at document level above the page layout.");
assert.ok(hero.includes("role=\"dialog\"") && hero.includes("aria-modal=\"true\"") && hero.includes("/images/profile-nti-1120.webp"), "The enlarged portrait must open in an accessible full-screen dialog using the high-resolution image.");
assert.ok(hero.includes("event.key === \"Escape\"") && hero.includes("portraitCloseRef.current?.focus()") && hero.includes("portraitTrigger?.focus()"), "The portrait dialog must support Escape and restore keyboard focus.");
assert.ok(hero.includes("window.history.pushState") && hero.includes("PORTRAIT_HISTORY_KEY"), "Opening the portrait must add a temporary same-page history entry.");
assert.ok(hero.includes("window.addEventListener(\"popstate\"") && hero.includes("event.state?.[PORTRAIT_HISTORY_KEY]"), "The browser Back and Forward buttons must synchronize the portrait dialog state.");
assert.ok(hero.includes("window.history.back()") && hero.includes("onClick={closePortrait}"), "Closing the portrait manually must consume its temporary history entry.");
assert.ok(hero.includes("event.target === event.currentTarget") && hero.includes("document.body.style.overflow = \"hidden\"") && hero.includes("document.documentElement.style.overflow = \"hidden\""), "The portrait dialog must close on backdrop click and prevent background scrolling on mobile and desktop.");
assert.ok(hero.includes("fixed right-[max(1rem,env(safe-area-inset-right))]") && hero.includes("top-[calc(env(safe-area-inset-top)+5.25rem)] lg:top-[calc(env(safe-area-inset-top)+5.75rem)]") && hero.includes("<span>Close</span>") && hero.includes("<FiX size={22}"), "The portrait dialog must show a prominent, safe-area-aware Close button at the top-right on mobile and desktop.");
assert.ok(!about.includes("<img") && about.includes("Looking for"), "About shows a facts panel instead of repeating the Hero portrait.");
assert.ok(hero.includes("Sources") && hero.includes("Kafka") && hero.includes("Spark") && hero.includes("Delta") && hero.includes("Dashboard"), "Hero must include the interactive data pipeline.");
assert.ok(hero.includes("setActiveStage"), "Each hero pipeline step must be interactive.");
assert.ok(hero.includes("href=\"#air-quality\""), "Hero project deep link must be valid.");
assert.ok(hero.includes("Minya") && hero.includes("Hybrid") && hero.includes("Remote"), "Availability must name Minya, hybrid, and remote.");
assert.ok(!/27\s+governorates/i.test(hero), "Unverified governorate coverage must not appear as a Hero metric.");
assert.ok(!hero.includes("10+") && !hero.includes("5+"), "Repeated training metrics must not be displayed in the Hero.");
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
assert.ok(nav.includes('aria-current={active === link.id ? "location" : undefined}'), "Desktop and mobile navigation must announce the active section.");
assert.ok(nav.includes("new ResizeObserver(handleScroll)") && nav.includes("resizeObserver?.disconnect()"), "Active navigation must recalculate when lazy-loaded sections change layout.");
assert.ok(!nav.includes("animate={{ opacity: [0.3, 1, 0.3]"), "Navbar must not use a pulsing logo dot.");
assert.ok(!nav.includes("framer-motion") && !hero.includes("framer-motion"), "The initial navigation and Hero must not pull the animation runtime into the entry bundle.");
assert.ok(!sectionWrapper.includes("framer-motion") && !customCursor.includes("framer-motion"), "Scroll reveals and the custom cursor must use lightweight native browser APIs.");
assert.ok(nav.includes("navbar-enter") && nav.includes("navbar-menu-enter") && hero.includes("hero-enter-left") && hero.includes("hero-enter-right"), "Native CSS motion must preserve the Hero and navigation entrance animations.");
assert.ok(sectionWrapper.includes("IntersectionObserver") && sectionWrapper.includes("section-reveal"), "Section reveal animations must remain viewport-triggered.");
assert.ok(sectionWrapper.includes('getBoundingClientRect().top < window.innerHeight') && sectionWrapper.includes('classList.add("will-reveal")') && styles.includes(".section-reveal.will-reveal"), "Only below-the-fold sections should receive scroll-reveal hiding and transitions.");
const firstProjectCard = projectUi.slice(
  projectUi.indexOf("visibleProjects.map((project, index) => ("),
  projectUi.indexOf("</article>")
);
assert.ok(firstProjectCard && !firstProjectCard.includes("whileInView") && !firstProjectCard.includes("initial="), "The initially visible first project card must not delay the page LCP with an entrance animation.");
assert.ok(!projectUi.includes("framer-motion") && !projectUi.includes("<motion.") && styles.includes(".project-modal-backdrop") && styles.includes(".project-modal-panel"), "Project cards and their details modal must use lightweight CSS transitions without pulling Framer Motion into the initial project chunk.");
assert.ok(customCursor.includes("matchMedia") && customCursor.includes("pointer: fine") && customCursor.includes("prefers-reduced-motion"), "The custom cursor must only activate for precise pointers when reduced motion is not requested.");
assert.ok(customCursor.includes("FaHandPointer") && customCursor.includes("custom-cursor-hand") && customCursor.includes('event.type === "pointerout" ? event.relatedTarget : event.target'), "Hovering a clickable control must replace the center dot with a hand-pointer icon without changing the normal cursor.");
assert.ok(customCursor.includes('window.addEventListener("scroll", handleScroll, true)') && customCursor.includes("document.elementFromPoint(pointerPosition.x, pointerPosition.y)"), "The stationary cursor must remain on screen while scrolling and re-check the element under the pointer.");
assert.ok(styles.includes(".custom-cursor-ring.is-interactive") && styles.includes("width: 48px") && styles.includes(".custom-cursor-dot.is-hidden") && styles.includes(".custom-cursor-hand.is-visible.is-hovering"), "Interactive hover must keep the enlarged 48px ring and show a hand instead of the center dot.");
assert.ok(html.includes('classList.add("motion-ready")') && styles.includes("html.motion-ready .section-reveal"), "Scroll animations must be enabled before first paint without hiding content for reduced-motion users.");
assert.ok(projectDetailsSource.includes('figcaption className="px-2 pb-1 pt-3 text-xs text-slate-400"') && projectDetailsSource.includes('Previous case study</span>') && projectDetailsSource.includes('Next case study</span>'), "Project case study captions and navigation labels must meet text contrast requirements.");
assert.ok(app.includes('href="#main-content"') && app.includes('id="main-content" tabIndex={-1}'), "Keyboard users need a skip-to-content link that moves focus to the main landmark.");
assert.ok(projectDetailsSource.includes('href="#project-content"') && projectDetailsSource.includes('id="project-content" tabIndex={-1}'), "Project pages must provide a working skip-to-details focus target.");
assert.ok(projectDetailsSource.includes('href="/#projects"') && projectDetailsSource.includes('aria-label="Close full-page case study and return to projects"') && projectDetailsSource.includes('<FiX size={19}') && projectDetailsSource.includes('className="project-page-close fixed right-[max(1rem,env(safe-area-inset-right))]') && projectDetailsSource.includes("top-[calc(env(safe-area-inset-top)+5.25rem)]"), "Full-page case studies must provide a fixed, accessible Close action that remains visible while scrolling and returns to the projects section.");
assert.ok(!app.includes("ScrollProgress"), "The fixed scroll indicator must not overlap mobile content.");
assert.ok(app.includes("ThemeProvider") && app.includes("ProjectDetails"), "Theme and project routes must be wired.");
assert.ok(app.includes("IntersectionObserver") && app.includes("rootMargin: \"480px 0px\""), "Below-the-fold sections must wait for viewport proximity before importing their chunks.");
assert.ok(app.includes("eagerProjectsOnDesktop") && app.includes("eagerProjectsModule") && app.includes("projectHashRequested") && app.includes("loadProjectsForHash") && app.includes("window.location.hash") && app.includes('key={eagerProjectsOnDesktop || projectHashRequested ? "eager-projects" : "deferred-projects"}') && app.includes('sectionId="projects" eager={eagerProjectsOnDesktop || projectHashRequested} reserveSpace={eagerProjectsOnDesktop}'), "Desktop viewports and direct project-hash links must preload projects without reserving a mobile spacer.");
assert.ok(entry.includes("desktopProjectsVisible") && entry.includes('await import("./components/sections/Projects")') && entry.includes("bootstrapPortfolio();"), "Desktop entry must wait for the first visible projects chunk before initial render, without delaying mobile startup.");
assert.ok(app.includes('className={reserveSpace ? "min-h-[1772px] xl:min-h-[1694px]" : undefined}'), "Only desktop eager project skeletons must reserve responsive measured section heights to prevent layout shifts.");
assert.ok(app.includes('role="status" aria-live="polite" aria-label="Loading section"'), "Loading skeletons must expose a valid accessible status landmark.");
assert.ok(app.includes("<NotFound />"), "Unknown routes must render a real not-found page.");
assert.ok(exists("src/components/common/CustomCursor.jsx") && exists("src/components/common/ThemeProvider.jsx") && exists("src/pages/ProjectDetails.jsx"), "Theme and project files must exist.");

const coreSkills = read("src/data/coreSkills.js");
const familiarSkills = skills.match(/const familiar = \[([\s\S]*?)\n\];/)?.[1] || "";
assert.equal(coreSkillAssessments.length, 15, "Show 15 focused core data-engineering skills.");
assert.equal((familiarSkills.match(/name:/g) || []).length, 18, "Keep all 18 additional skills available.");
assert.equal(skillCriteria.length, 5, "Every core skill must use the same five assessment criteria.");
assert.equal(skillCriteria.reduce((total, criterion) => total + criterion.weight, 0), 100, "Assessment weights must total 100 weight points.");
for (const skill of coreSkillAssessments) {
  assert.ok(skill.evidence && skill.href, skill.name + " must retain project or training evidence and its project link.");
  assert.deepEqual(Object.keys(skill.assessment).sort(), skillCriteria.map((criterion) => criterion.key).sort(), skill.name + " must be scored against all five criteria only.");
  assert.ok(skillCriteria.every((criterion) => Number.isInteger(skill.assessment[criterion.key]) && skill.assessment[criterion.key] >= 0 && skill.assessment[criterion.key] <= 4), skill.name + " criterion scores must be whole values from 0 to 4.");
  assert.ok(getWeightedSkillScore(skill.assessment) >= 0 && getWeightedSkillScore(skill.assessment) <= 4, skill.name + " weighted score must remain inside the 0–4 range.");
  assert.ok(getSkillPercentage(skill.assessment) >= 0 && getSkillPercentage(skill.assessment) <= 100, skill.name + " exact weighted percentage must remain inside the 0–100 range.");
  assert.ok(["Awareness", "Beginner", "Developing", "Intermediate", "Proficient", "Advanced", "Expert"].includes(getSkillLevel(skill.assessment)), skill.name + " must map to an approved skill level.");
}
assert.equal(getWeightedSkillScore(coreSkillAssessments.find((skill) => skill.name === "Python").assessment), 3.05, "Python must use the weighted five-criterion formula.");
assert.equal(getSkillLevel(coreSkillAssessments.find((skill) => skill.name === "Python").assessment), "Proficient", "Python must map to its evidence-based level.");
assert.equal(getSkillLevel(coreSkillAssessments.find((skill) => skill.name === "Data Ingestion").assessment), "Advanced", "Data Ingestion must map to its evidence-based level.");
assert.equal(getSkillLevel(coreSkillAssessments.find((skill) => skill.name === "Azure Databricks / ADLS").assessment), "Developing", "Limited verified cloud execution must be reflected conservatively.");
assert.equal(getSkillPercentage(coreSkillAssessments.find((skill) => skill.name === "Python").assessment), 76.25, "Python must show the exact weighted percentage without rounding.");
assert.equal(getSkillPercentage(coreSkillAssessments.find((skill) => skill.name === "Data Ingestion").assessment), 86.25, "Data Ingestion must show the exact weighted percentage without rounding.");
assert.equal(getSkillPercentage(coreSkillAssessments.find((skill) => skill.name === "Azure Databricks / ADLS").assessment), 43.75, "Azure Databricks / ADLS must show the exact weighted percentage without rounding.");
assert.equal(getSkillLevel(coreSkillAssessments.find((skill) => skill.name === "Python").assessment), "Proficient", "The exact 76.25 result must map to Proficient.");
assert.deepEqual(
  rankedCoreSkills.map((skill) => skill.name),
  ["Data Ingestion", "ETL / ELT", "Data Pipelines", "Data Warehousing", "Docker / Kubernetes", "Python", "Apache Airflow", "SQL", "Apache Spark", "Apache Kafka", "PostgreSQL", "Delta Lake / Lakehouse", "Azure Data Factory", "Azure Synapse", "Azure Databricks / ADLS"],
  "Core skills must be ranked from highest exact weighted percentage to lowest.",
);
assert.ok(rankedCoreSkills.every((skill, index) => index === 0 || getSkillPercentage(rankedCoreSkills[index - 1].assessment) >= getSkillPercentage(skill.assessment)), "Displayed skill ranking must be in non-increasing percentage order.");
assert.ok(skills.includes("rankedCoreSkills.map") && skills.includes("getSkillPercentage") && skills.includes("getSkillAssessmentLabel"), "Each core skill must use the ranked data and an accessible exact percentage meter.");
assert.ok(skills.includes("technical-skill-percent") && skills.includes("technical-skill-meter-fill") && skills.includes("percentage.toFixed(2)"), "Core skill cards must display exact two-decimal percentages with matching progress bars.");
assert.ok(!skills.includes("technical-skill-stars") && !skills.includes("technical-skill-star") && !skills.includes("getSkillStarRating"), "Core skill cards must no longer display star ratings.");
assert.ok(skills.includes("skill-rating-method") && skills.includes("skillCriteria.map") && skills.includes("skillScoreScale.map") && skills.includes("skillLevels.map"), "The page must expose the shared weighted criteria, 0–4 score guide, and skill-level scale.");
assert.ok(styles.includes(".technical-skill-meter-fill") && styles.includes(':root[data-theme="light"] .technical-skill-meter-fill') && styles.includes(".skill-rating-method"), "Percentage bars and their methodology panel must be styled for dark and light themes.");
assert.ok(skills.includes("Also familiar with") && skills.includes("Beyond the core stack"), "Secondary skills must have a distinct, descriptive panel.");
assert.ok(skills.includes("useState") && skills.includes("aria-pressed={isActive}") && skills.includes("setActiveFilter"), "Additional skills must provide accessible interactive category filters.");
assert.ok(skills.includes("familiar-skills-chip") && skills.includes("selectedDetails.detail") && skills.includes('aria-live="polite"'), "Selecting an additional skill must reveal an accessible description.");
assert.ok(skills.includes("technical-skills-panel") && skills.includes("technical-skill-card") && skills.includes("technical-skills-heading"), "Core technical skills must be grouped inside their own premium background panel.");
assert.ok(styles.includes(".technical-skills-panel::before") && styles.includes(".technical-skill-card:hover") && styles.includes(':root[data-theme="light"] .technical-skills-panel'), "The technical-skills panel must have a distinct layered background, interactive cards, and light-theme styling.");
assert.ok(skills.includes("Filter by category") && skills.includes("familiar-skills-filter-grid") && skills.includes("familiar-skills-filter-count") && skills.includes("familiar-skills-tools-panel"), "Category filters and their counts must be visually separated from the technology chips.");
assert.ok(skills.includes('{ label: "All tools", value: "All", tone: "all" }') && skills.includes('{ label: "Big Data", value: "Big Data", tone: "big-data" }') && skills.includes('{ label: "ML & Analytics", value: "ML & Analytics", tone: "ml" }') && skills.includes('{ label: "Platforms & Tools", value: "Platforms & Tools", tone: "platforms" }'), "All four skill categories must remain individually identified.");
const familiarCategories = Array.from(familiarSkills.matchAll(/category: "([^"]+)"/g), (match) => match[1]);
assert.equal(familiarCategories.filter((category) => category === "Big Data").length, 9, "Big Data must remain at nine tools.");
assert.equal(familiarCategories.filter((category) => category === "ML & Analytics").length, 5, "ML & Analytics must remain at five tools.");
assert.equal(familiarCategories.filter((category) => category === "Platforms & Tools").length, 4, "Platforms & Tools must remain at four tools.");
assert.ok(styles.includes(".familiar-skills-filter-grid") && styles.includes(".familiar-skills-filter-ml.is-active") && styles.includes(":root[data-theme=\"light\"] .familiar-skills-filter-big-data.is-active") && styles.includes(".familiar-skills-tools-panel"), "Category controls and the separate technology area must have distinct dark/light theme treatments.");
assert.ok(coreSkills.includes('name: "Data Pipelines"') && coreSkills.includes('name: "Data Warehousing"'), "Core skills must highlight data pipelines and data warehousing.");
assert.ok(coreSkills.includes('name: "Delta Lake / Lakehouse"') && coreSkills.includes('name: "Data Ingestion"'), "Core skills must include Delta Lake / Lakehouse and Data Ingestion.");
assert.ok(!coreSkills.includes('name: "SQL Server"') && !coreSkills.includes('name: "PySpark"'), "SQL Server and PySpark must stay out of the core skills list.");
const assistantSkills = assistant.match(/const skills =\s*"([^"]+)";/)?.[1] || "";
assert.ok(assistantSkills.includes("Delta Lake / Lakehouse") && assistantSkills.includes("Data Ingestion"), "The portfolio assistant must advertise the updated core skills.");
assert.ok(!assistantSkills.includes("SQL Server") && !assistantSkills.includes("PySpark"), "The portfolio assistant must not advertise removed core skills.");
assert.ok(!coreSkills.includes("Dimensional Modeling") && !coreSkills.includes("Data Quality & Validation"), "The two removed skills must stay out of the core skills list.");
assert.ok(!coreSkills.includes("MinIO / Parquet"), "MinIO / Parquet must not appear in the core skills list.");
assert.ok(coreSkills.includes("evidence:"), "Core skills must link to project or training evidence.");
assert.ok(nav.includes('cv.pdf') && nav.includes('href={resumeUrl}') && nav.includes('download'), "Desktop and mobile CV actions must download the current public/cv.pdf asset.");
assert.ok(experience.indexOf("Huawei Big Data Associate Trainee") < experience.indexOf("Data Engineer Trainee"), "Experience must be newest first.");
assert.ok(experience.includes("30–40% in training exercises"), "Query improvement must be contextualized as training only.");
assert.ok(experience.includes("4–30 August 2026") && experience.includes("95%"), "Huawei dates and score must match the certificate.");
assert.ok(experience.includes("training-journey-panel") && experience.includes("training-journey-eyebrow") && experience.includes("training-journey-card") && experience.includes("Training, practice and learning."), "The training and education section must be grouped in its own premium background panel.");
assert.ok(styles.includes(".training-journey-panel::before") && styles.includes(".training-journey-node") && styles.includes(".training-journey-card:hover") && styles.includes(':root[data-theme="light"] .training-journey-panel'), "The training journey panel must include its distinct layered background, timeline styling, card interactions, and light-theme treatment.");
assert.ok(styles.includes(".project-page-close:hover") && styles.includes(':root[data-theme="light"] .project-page-close'), "The persistent project Close control must retain legible hover and theme-aware styling.");
assert.ok(certifications.includes("Business English Track") && certifications.includes("Clean Code"), "Business English and Clean Code credentials must be included.");
assert.ok(!/badge:\s*"[^"]*[\u{1F300}-\u{1FAFF}]/u.test(certifications), "Certification cards must not use emoji badges.");
assert.ok(certifications.includes('className="familiar-skills-panel credentials-panel') && certifications.includes("Training backed by credentials."), "The training credentials section must use the same signature background panel as Also familiar with.");
assert.ok(certifications.includes("credentials-card") && certifications.includes("credentials-all-link"), "Credential cards and the all-certificates link must remain inside the shared panel.");
assert.ok(styles.includes(".familiar-skills-panel") && styles.includes(".credentials-card:hover") && styles.includes(':root[data-theme="light"] .credentials-card') && styles.includes(':root[data-theme="light"] .credentials-heading'), "The credentials panel must have coherent dark/light styling and card hover states.");
assert.equal((certifications.match(/title: "/g) || []).length, 6, "All six existing training credentials must remain visible.");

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
assert.ok(html.includes("/images/profile-nti-560.webp") && html.includes("/images/profile-nti-1120.webp") && html.includes("imagesrcset="), "The versioned responsive hero portrait must be discoverable through image preloads.");
assert.ok(html.includes("/images/projects/egypt-air-quality-640.webp") && html.includes('media="(min-width: 1024px) and (min-height: 900px)"'), "The first project image must be preloaded only when it can enter a tall desktop viewport.");
assert.ok(themeProvider.includes('meta[name="theme-color"]'), "The browser theme color must follow the selected theme.");
assert.ok(footer.includes("text-slate-400"), "Footer secondary text must use accessible contrast colors.");
assert.ok(footer.includes('window.location.pathname.startsWith("/projects/") ? "/" : "#top"'), "The footer brand link must return to the homepage from project detail routes.");
assert.ok(!assistant.includes("VITE_GEMINI_API_KEY"), "Private AI keys must never be placed in client-side code.");
assert.ok(!assistant.includes("generativelanguage.googleapis.com"), "No direct browser Gemini request is allowed.");
assert.ok(!("react-router-dom" in packageJson.dependencies), "Unused routing dependencies should not ship with the portfolio.");

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLd, "Structured Person metadata must be present.");
const person = JSON.parse(jsonLd[1]);
assert.equal(person.jobTitle, "Data Engineering Student", "Structured job title must be accurate.");
assert.equal(new Set(person.knowsAbout).size, person.knowsAbout.length, "Structured skills must not contain duplicates.");
assert.ok(person.knowsAbout.includes("Data Ingestion") && person.knowsAbout.includes("Delta Lake / Lakehouse"), "Structured metadata must include the new core skills.");
assert.ok(html.includes('rel="canonical"'), "Canonical URL must be declared.");
assert.equal(person.name, "Muhammad Mostafa Saadawy Amin", "Structured Person metadata must use the full current name.");
assert.ok(html.includes('"name": "Muhammad Mostafa Saadawy Amin Portfolio"'), "Structured website metadata must use the full current name.");
assert.ok(html.includes('"name": "Muhammad Mostafa Saadawy Amin"'), "Structured website publisher must use the full current name.");
assert.ok(html.includes("<title>Muhammad Mostafa Saadawy Amin | Data Engineering Portfolio</title>"), "Browser title must use the full current name.");
assert.ok(html.includes('property="og:title" content="Muhammad Mostafa Saadawy Amin | Data Engineering"'), "Open Graph title must use the full current name.");
assert.ok(html.includes('property="og:site_name" content="Muhammad Mostafa Saadawy Amin Portfolio"'), "Open Graph site name must use the full current name.");
assert.ok(html.includes('name="twitter:title" content="Muhammad Mostafa Saadawy Amin | Data Engineering"'), "Twitter title must use the full current name.");
assert.ok(html.includes('property="og:image"') && html.includes("https://saadawy-portfolio.vercel.app/og-image-v3.jpg"), "Open Graph image must point to the latest cache-busted social preview asset.");
assert.ok(html.includes('name="twitter:image"') && html.includes("og-image-v3.jpg"), "Twitter and social previews must use the same latest image.");
assert.ok(exists("public/og-image-v3.jpg"), "The latest refreshed Open Graph image asset must exist in the public directory.");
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

assert.ok(contact.includes('fetch("/api/contact/"'), "Contact form must call the canonical trailing-slash API endpoint without a redirect.");
for (const source of [about, experience, skills, certifications, contact]) {
  assert.ok(!source.includes("framer-motion"), "Sections rely on the shared CSS reveal, not a motion runtime.");
}
assert.ok(contact.includes("Prefer email? Send a direct message.") && contact.includes('href="mailto:elsameenm@gmail.com"'), "Contact form must expose a visible direct-email fallback.");
assert.ok(contactApi.includes("RESEND_API_KEY") && contactApi.includes("CONTACT_TO_EMAIL") && contactApi.includes("CONTACT_FROM_EMAIL"), "Resend must use server-side environment variables.");
assert.ok(workflow.includes("meta.total > 0") && workflow.includes("Number.isInteger(meta.total)") && workflow.includes("npm audit did not return a valid vulnerability summary"), "CI must fail closed for every dependency vulnerability and invalid audit reports.");
assert.ok(!workflow.includes("(meta.high || 0) + (meta.critical || 0)"), "CI must not ignore low or moderate dependency vulnerabilities.");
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
