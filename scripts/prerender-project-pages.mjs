import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import projects from "../src/data/projects.js";
import { getImageDimensions, getResponsiveImageSrcSet } from "../src/utils/responsiveImages.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const SITE_URL = "https://saadawy-portfolio.vercel.app";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setMeta(html, attribute, key, content) {
  const pattern = new RegExp("<meta\\s+[^>]*\\b" + attribute + "=['\"]" + key + "['\"][^>]*>", "i");
  const tag = '<meta ' + attribute + '="' + escapeHtml(key) + '" content="' + escapeHtml(content) + '" />';
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", "  " + tag + "\n</head>");
}

function setCanonical(html, url) {
  const tag = '<link rel="canonical" href="' + escapeHtml(url) + '" />';
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", "  " + tag + "\n</head>");
}

function projectStructuredData(project, url) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    headline: project.title,
    description: project.seoDescription || project.impact,
    url,
    image: SITE_URL + "/images/social/" + project.slug + ".jpg",
    author: {
      "@type": "Person",
      name: "Muhammad Mostafa Saadawy",
      url: SITE_URL,
    },
    keywords: project.stack.join(", "),
    programmingLanguage: project.stack,
    isAccessibleForFree: true,
    learningResourceType: "Engineering project case study",
    codeRepository: project.github,
  };
  return JSON.stringify(payload).replaceAll("<", "\\u003c");
}

function projectFallback(project) {
  const imageDimensions = getImageDimensions(project.image);
  const imageSrcSet = getResponsiveImageSrcSet(project.image);
  const imageAlt = project.imageAlt || (project.title + " project visual");
  const imageMarkup = '<figure><img src="' + escapeHtml(project.image) + '"' +
    (imageSrcSet ? ' srcset="' + escapeHtml(imageSrcSet) + '"' : "") +
    ' sizes="(min-width: 1024px) 960px, calc(100vw - 2rem)"' +
    ' alt="' + escapeHtml(imageAlt) + '" width="' + imageDimensions.width + '" height="' + imageDimensions.height + '" />' +
    '<figcaption>' + escapeHtml(project.imageCaption || "Project implementation visual") + '</figcaption></figure>';
  const flow = (project.flow || []).map((step) => "<li>" + escapeHtml(step) + "</li>").join("");
  const facts = (project.facts || []).map((fact) => "<article><strong>" + escapeHtml(fact.value) + "</strong><h3>" + escapeHtml(fact.label) + "</h3><p>" + escapeHtml(fact.note) + "</p></article>").join("");
  const architectureLayers = (project.architectureLayers || []).map((layer) =>
    "<article><h3>" + escapeHtml(layer.title) + "</h3><p>" + escapeHtml(layer.summary) + "</p><ul>" +
    layer.details.map((detail) => "<li>" + escapeHtml(detail) + "</li>").join("") + "</ul></article>"
  ).join("");
  const highlights = (project.highlights || []).map((item) => "<li>" + escapeHtml(item) + "</li>").join("");
  const challenges = (project.challenges || []).map((item) => "<li>" + escapeHtml(item) + "</li>").join("");
  const products = (project.dataProducts || []).map((item) =>
    "<article><h3>" + escapeHtml(item.title) + "</h3><p>" + escapeHtml(item.detail) + "</p></article>"
  ).join("");
  const qualityGates = (project.qualityGates || []).map((item) => "<li>" + escapeHtml(item) + "</li>").join("");
  return '<div id="root">' +
    "<main><article>" +
    '<a href="/">Muhammad Saadawy · Data Engineering</a>' +
    "<p>" + escapeHtml(project.category) + "</p>" +
    "<h1>" + escapeHtml(project.title) + "</h1>" +
    "<p>" + escapeHtml(project.impact) + "</p>" +
    imageMarkup +
    "<h2>Problem</h2><p>" + escapeHtml(project.problem) + "</p>" +
    "<h2>Solution</h2><p>" + escapeHtml(project.solution) + "</p>" +
    (project.architectureLayers?.length ? "" : "<h2>Architecture</h2><p>" + escapeHtml(project.architecture) + "</p>") +
    "<h2>Pipeline flow</h2><ol>" + flow + "</ol>" +
    (facts ? "<section><h2>Project metrics</h2>" + facts + "</section>" : "") +
    (architectureLayers ? "<section><h2>Architecture layers</h2>" + architectureLayers + "</section>" : "") +
    "<h2>Engineering challenges</h2><ul>" + challenges + "</ul>" +
    "<h2>Key highlights</h2><ul>" + highlights + "</ul>" +
    "<h2>Dataset and implementation</h2><p>" + escapeHtml(project.dataset) + "</p>" +
    (products ? "<h2>Data products</h2>" + products : "") +
    (qualityGates ? "<h2>Quality and publication gates</h2><ul>" + qualityGates + "</ul>" : "") +
    (project.modelStatus ? "<h2>ML release boundary</h2><p>" + escapeHtml(project.modelStatus) + "</p>" : "") +
    '<p><a href="' + escapeHtml(project.github) + '">View source code on GitHub</a></p>' +
    (project.erdImage ? '<p><a href="' + escapeHtml(project.erdImage) + '">Open Operational OLTP ERD (PNG)</a></p>' : "") +
    (project.erdSource ? '<p><a href="' + escapeHtml(project.erdSource) + '">Open editable OLTP ERD source</a></p>' : "") +
    (project.sourceAudit ? '<p><a href="' + escapeHtml(project.sourceAudit) + '">Open EAQI data-source audit</a></p>' : "") +
    (project.demo ? '<p><a href="' + escapeHtml(project.demo) + '">' + escapeHtml(project.demoLabel || "Open demo") + "</a></p>" : "") +
    "</article></main></div>";
}

function notFoundFallback() {
  return '<div id="root"><main><h1>Page not found</h1><p>The page you requested is unavailable.</p><a href="/">Return to the portfolio homepage</a></main></div>';
}

const template = await readFile(path.join(DIST, "index.html"), "utf8");
assert.ok(template.includes('<div id="root"></div>'), "The built Vite entry point must contain the React root.");

const slugs = new Set();
for (const project of projects) {
  assert.ok(project.slug && !slugs.has(project.slug), "Project slug must be present and unique: " + project.slug);
  slugs.add(project.slug);
  assert.ok(project.title && project.impact && project.image && project.github, "Project SEO fields are incomplete: " + project.slug);
  assert.ok(project.seoDescription && project.seoDescription.length <= 160, "A concise SEO description of at most 160 characters is required: " + project.slug);

  const url = SITE_URL + "/projects/" + project.slug + "/";
  const description = project.seoDescription || project.impact.slice(0, 300);
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(project.title) + " | Muhammad Saadawy</title>");
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "name", "robots", "index, follow");
  html = setMeta(html, "property", "og:type", "article");
  html = setMeta(html, "property", "og:title", project.title + " | Muhammad Saadawy");
  html = setMeta(html, "property", "og:description", description);
  const socialImage = SITE_URL + "/images/social/" + project.slug + ".jpg";
  html = setMeta(html, "property", "og:image", socialImage);
  html = setMeta(html, "property", "og:image:type", "image/jpeg");
  html = setMeta(html, "property", "og:image:width", "1200");
  html = setMeta(html, "property", "og:image:height", "630");
  html = setMeta(html, "property", "og:image:alt", project.title + " project visual");
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", project.title + " | Muhammad Saadawy");
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "name", "twitter:image", socialImage);
  html = setCanonical(html, url);
  html = html.replace("</head>", '  <script type="application/ld+json" id="project-structured-data">' + projectStructuredData(project, url) + "</script>\n</head>");
  html = html.replace('<div id="root"></div>', projectFallback(project));

  const outputDirectory = path.join(DIST, "projects", project.slug);
  await mkdir(outputDirectory, { recursive: true });
  const output = path.join(outputDirectory, "index.html");
  await writeFile(output, html);
  const saved = await readFile(output, "utf8");
  assert.ok(saved.includes("<title>" + escapeHtml(project.title) + " | Muhammad Saadawy</title>"), "Project title missing from prerender: " + project.slug);
  assert.ok(saved.includes('name="description" content="' + escapeHtml(description) + '"'), "Concise SEO description missing from prerender: " + project.slug);
  assert.ok(saved.includes('<link rel="canonical" href="' + url + '" />'), "Canonical URL missing from prerender: " + project.slug);
  assert.ok(saved.includes('id="project-structured-data"'), "Project structured data missing: " + project.slug);
  assert.ok(saved.includes('alt="' + escapeHtml(project.imageAlt || (project.title + " project visual")) + '"' ), "Descriptive project image alt text missing from prerender: " + project.slug);
  assert.ok(saved.includes('width="' + getImageDimensions(project.image).width + '" height="' + getImageDimensions(project.image).height + '"' ), "Project image dimensions missing or incorrect in prerender: " + project.slug);
  const expectedImageSrcSet = getResponsiveImageSrcSet(project.image);
  if (expectedImageSrcSet) assert.ok(saved.includes('srcset="' + escapeHtml(expectedImageSrcSet) + '"' ), "Responsive project image srcset missing from prerender: " + project.slug);
  if (project.imageCaption) assert.ok(saved.includes("<figcaption>" + escapeHtml(project.imageCaption) + "</figcaption>"), "Project image caption missing from prerender: " + project.slug);
  assert.ok(project.architectureLayers?.length || saved.includes(escapeHtml(project.architecture)), "Project content missing from prerender: " + project.slug);
  if (project.facts?.length) {
    assert.ok(saved.includes(escapeHtml(project.facts[0].label)), "Project metric missing from prerender: " + project.slug);
  }
  if (project.architectureLayers?.length) {
    assert.ok(saved.includes(escapeHtml(project.architectureLayers[0].title)), "Architecture layer missing from prerender: " + project.slug);
  }
  if (project.dataProducts?.length) {
    assert.ok(saved.includes(escapeHtml(project.dataProducts[0].title)), "Data product content missing from prerender: " + project.slug);
  }
  console.log("Prerendered " + project.slug);
}

const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = [
  { url: SITE_URL + "/", priority: "1.0" },
  ...projects.map((project, index) => ({
    url: SITE_URL + "/projects/" + project.slug + "/",
    priority: index === 0 ? "0.9" : "0.8",
  })),
];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapEntries.map((entry) => "  <url><loc>" + entry.url + "</loc><lastmod>" + lastmod + "</lastmod><priority>" + entry.priority + "</priority></url>").join("\n") +
  "\n</urlset>\n";
await writeFile(path.join(DIST, "sitemap.xml"), sitemap);

let notFound = template.replace(/<title>[\s\S]*?<\/title>/i, "<title>Page not found | Muhammad Saadawy</title>");
notFound = notFound.replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/i, "");
notFound = setMeta(notFound, "name", "description", "The requested page could not be found. Return to Muhammad Saadawy's Data Engineering portfolio.");
notFound = notFound.replace('<div id="root"></div>', notFoundFallback());
notFound = setMeta(notFound, "name", "robots", "noindex, follow");
assert.ok(!notFound.includes('rel="canonical"'), "The 404 page must not claim the homepage as its canonical URL.");
await writeFile(path.join(DIST, "404.html"), notFound);

console.log("SEO prerender complete: " + projects.length + " project pages, sitemap (" + lastmod + "), and 404 page.");
