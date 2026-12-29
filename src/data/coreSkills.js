export const skillCriteria = [
  {
    key: "understanding",
    label: "Understanding & Fundamentals",
    weight: 20,
    description: "Understanding core concepts, terminology, and how the technology works.",
  },
  {
    key: "practical",
    label: "Practical Implementation",
    weight: 25,
    description: "Ability to implement real tasks and build working solutions.",
  },
  {
    key: "problemSolving",
    label: "Problem Solving",
    weight: 20,
    description: "Debugging, diagnosing issues, and finding reliable solutions.",
  },
  {
    key: "bestPractices",
    label: "Best Practices",
    weight: 15,
    description: "Code quality, maintainability, validation, and engineering practices.",
  },
  {
    key: "realWorldProjects",
    label: "Real-World Projects",
    weight: 20,
    description: "Demonstrated use in substantial projects or applied training work.",
  },
];

export const skillScoreScale = [
  { score: 0, description: "No knowledge of the skill." },
  { score: 1, description: "Understands the basics and can explain the concepts." },
  { score: 2, description: "Can complete simple tasks with guidance." },
  { score: 3, description: "Works independently and solves common problems." },
  { score: 4, description: "Handles complex issues, optimizes performance, and makes sound technical decisions." },
];

export const skillLevels = [
  { name: "Awareness", range: "0–20%", description: "Initial recognition of the technology and its purpose." },
  { name: "Beginner", range: ">20–40%", description: "Understands the fundamentals and basic concepts." },
  { name: "Developing", range: ">40–60%", description: "Can complete straightforward tasks with some guidance." },
  { name: "Intermediate", range: ">60–75%", description: "Can work independently on common tasks and issues." },
  { name: "Proficient", range: ">75–85%", description: "Applies the skill reliably across familiar engineering work." },
  { name: "Advanced", range: ">85–95%", description: "Handles demanding work and makes sound technical decisions." },
  { name: "Expert", range: ">95–100%", description: "Rare depth of mastery, optimization, and technical judgment." },
];

export const coreSkills = [
  {
    name: "Python",
    evidence: "EAQI · Smart City · IKEA · ML workflows",
    href: "#air-quality",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 2, realWorldProjects: 4 },
  },
  {
    name: "SQL",
    evidence: "IKEA warehouse · OLTP · DEPI query tuning",
    href: "#ikea",
    assessment: { understanding: 3, practical: 3, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Apache Spark",
    evidence: "FHVHV · Smart City · EAQI processing design",
    href: "#fhvhv",
    assessment: { understanding: 3, practical: 3, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Delta Lake / Lakehouse",
    evidence: "EAQI Bronze / Silver / Gold · Delta Lake architecture",
    href: "#air-quality",
    assessment: { understanding: 2, practical: 2, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Apache Kafka",
    evidence: "Smart City · multi-topic streaming pipeline",
    href: "#smart-city",
    assessment: { understanding: 3, practical: 3, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Apache Airflow",
    evidence: "EAQI · FHVHV DAG orchestration",
    href: "#fhvhv",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Data Ingestion",
    evidence: "Three EAQI API adapters · batch and streaming sources",
    href: "#air-quality",
    assessment: { understanding: 3, practical: 4, problemSolving: 3, bestPractices: 3, realWorldProjects: 4 },
  },
  {
    name: "ETL / ELT",
    evidence: "EAQI ingestion · IKEA data integration",
    href: "#ikea",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 3, realWorldProjects: 4 },
  },
  {
    name: "Data Pipelines",
    evidence: "EAQI multi-stage ingestion · FHVHV ETL · Smart City streaming",
    href: "#air-quality",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 3, realWorldProjects: 4 },
  },
  {
    name: "Data Warehousing",
    evidence: "IKEA Star Schema · EAQI Silver / Gold analytical products",
    href: "#ikea",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 3, realWorldProjects: 4 },
  },
  {
    name: "PostgreSQL",
    evidence: "EAQI operations OLTP · FHVHV metadata",
    href: "#air-quality",
    assessment: { understanding: 3, practical: 3, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Azure Data Factory",
    evidence: "DEPI training exercises",
    href: "#experience",
    assessment: { understanding: 2, practical: 2, problemSolving: 2, bestPractices: 2, realWorldProjects: 3 },
  },
  {
    name: "Azure Synapse",
    evidence: "DEPI training exercises",
    href: "#experience",
    assessment: { understanding: 2, practical: 2, problemSolving: 1, bestPractices: 2, realWorldProjects: 2 },
  },
  {
    name: "Azure Databricks / ADLS",
    evidence: "EAQI target architecture · limited verified cloud execution",
    href: "#air-quality",
    assessment: { understanding: 2, practical: 1, problemSolving: 2, bestPractices: 2, realWorldProjects: 2 },
  },
  {
    name: "Docker / Kubernetes",
    evidence: "FHVHV four-device K3s cluster · Smart City services",
    href: "#fhvhv",
    assessment: { understanding: 3, practical: 3, problemSolving: 3, bestPractices: 3, realWorldProjects: 4 },
  },
];

export function getWeightedSkillScore(assessment) {
  return skillCriteria.reduce(
    (total, criterion) => total + assessment[criterion.key] * criterion.weight,
    0,
  ) / 100;
}

export function getSkillPercentage(assessment) {
  return getWeightedSkillScore(assessment) * 25;
}

export function getSkillLevel(assessment) {
  const percentage = getSkillPercentage(assessment);
  if (percentage <= 20) return "Awareness";
  if (percentage <= 40) return "Beginner";
  if (percentage <= 60) return "Developing";
  if (percentage <= 75) return "Intermediate";
  if (percentage <= 85) return "Proficient";
  if (percentage <= 95) return "Advanced";
  return "Expert";
}

export const rankedCoreSkills = [...coreSkills].sort(
  (first, second) => getSkillPercentage(second.assessment) - getSkillPercentage(first.assessment),
);

export function getSkillAssessmentLabel(skill) {
  const details = skillCriteria
    .map((criterion) => criterion.label + ": " + skill.assessment[criterion.key] + "/4")
    .join(" · ");
  return getSkillLevel(skill.assessment) + " level. " + details;
}
