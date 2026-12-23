import projects from "../data/projects";

const LINKEDIN = "https://www.linkedin.com/in/muhammad-saadawy-b52b01226/";
const EMAIL = "elsameenm@gmail.com";

const experience = [
  {
    title: "DEPI Data Engineering",
    period: "Jun–Dec 2025",
    details:
      "Completed the Digital Egypt Pioneers Initiative (MCIT) Data Engineering track. Built 10+ batch and streaming ETL pipelines, designed 5+ Star Schema warehouses, and worked with Python, SQL, Spark, Kafka, Airflow, Hadoop, and Azure analytics services.",
  },
  {
    title: "Huawei Big Data Associate",
    period: "Aug 2026",
    details:
      "Completed practical training at Huawei ICT Academy-Egypt covering HDFS, MapReduce, YARN, Spark, Flink, Hive, HBase, Kafka, Flume, Python, SQL, and Linux.",
  },
  {
    title: "NTI Machine Learning",
    period: "Aug–Sep 2025",
    details:
      "Completed practical machine-learning training in Python, data preparation, feature engineering, model evaluation, and Streamlit deployment.",
  },
];

const skills =
  "Python, SQL, Java, Apache Spark, PySpark, Apache Kafka, Apache Airflow, Hadoop, HDFS, Hive, Flink, Azure Databricks, Azure Event Hubs, ADLS Gen2, Delta Lake, PostgreSQL, Docker, Kubernetes, MinIO, Streamlit, CatBoost, XGBoost, and scikit-learn";

function projectAnswer(project) {
  return [
    project.title,
    project.category,
    "",
    project.solution,
    "",
    "Architecture: " + project.architecture,
    project.flow?.length ? "Pipeline flow: " + project.flow.join(" -> ") : "",
    "",
    "Key outcomes: " + (project.highlights || []).join(" "),
    "",
    "Technology: " + project.stack.join(", "),
    "",
    "GitHub: " + project.github,
    project.operationalNote ? "Implementation note: " + project.operationalNote : "",
    project.demo ? (project.demoLabel || "Live demo") + ": " + project.demo : "",
  ].filter(Boolean).join("\n");
}

export function answerPortfolioQuestion(question) {
  const q = String(question || "").toLowerCase();

  if (/\b(hi|hello|hey|salam|السلام|مرحبا)\b/.test(q)) {
    return "Hello! I'm Mohamed's Portfolio Assistant. Ask me about his projects, Data Engineering skills, training, education, or availability.";
  }

  const projectMatchers = [
    { test: /eaqi|egypt|air quality|air-quality|open aq|openaq|open-meteo|databricks/, slug: "egypt-air-quality-intelligence-platform" },
    { test: /fhvhv|k3s|kubernetes|distributed cluster|nyc|trip duration/, slug: "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction" },
    { test: /ikea|shopping analytics|sales forecast/, slug: "ikea-shopping-analytics-platform" },
    { test: /smart city|smartcity|streaming project|iot|kafka topics/, slug: "smart-city-real-time-pipeline" },
    { test: /road collision|collision prediction|catboost|accident severity/, slug: "road-collisions-prediction" },
  ];
  const matched = projectMatchers.find((item) => item.test.test(q));
  if (matched) {
    const project = projects.find((item) => item.slug === matched.slug);
    if (project) return projectAnswer(project);
  }

  if (/\b(skill|skills|tech stack|technology|technologies|tools)\b/.test(q)) {
    return "Mohamed focuses primarily on Data Engineering and distributed data platforms.\n\nCore stack: " + skills + ".\n\nHis project work demonstrates these tools across cloud lakehouse, real-time streaming, distributed processing, data warehousing, and applied ML use cases.";
  }

  if (/\b(experience|training|depi|huawei|nti|internship)\b/.test(q)) {
    return experience.map((item) => item.title + " (" + item.period + ")\n" + item.details).join("\n\n");
  }

  if (/\b(education|university|degree|graduation|study|college)\b/.test(q)) {
    return "Mohamed is studying for a B.Sc. in Computer Science and Artificial Intelligence at Minya National University, Egypt. Expected graduation: 2027. Relevant areas include databases, data warehousing, distributed systems, data structures, algorithms, data mining, and machine learning.";
  }

  if (/\b(certificate|certification|credentials|achievement|top performer)\b/.test(q)) {
    return "Featured credentials include the DEPI Microsoft Data Engineer Certificate of Achievement, Huawei Big Data Associate Certificate, NTI Machine Learning for Data Analysis Certificate, and DEPI Top Performer Recognition. The portfolio's Certifications section links to each credential and the complete certificate repository: https://github.com/Saadawy-AI/Certifications";
  }

  if (/\b(contact|email|linkedin|hire|hiring|job|role|intern|opportunit)\b/.test(q)) {
    return "Mohamed is open to Data Engineering internships and junior roles, with Big Data and analytics opportunities also of interest.\n\nEmail: " + EMAIL + "\nLinkedIn: " + LINKEDIN + "\nGitHub: https://github.com/Saadawy-AI";
  }

  if (/\b(about|who|yourself|mohamed|profile)\b/.test(q)) {
    return "Mohamed Mostafa Saadawy is a Computer Science and Artificial Intelligence student at Minya National University, focused on Data Engineering. He builds end-to-end data workflows spanning ingestion, streaming, orchestration, dimensional warehouses, cloud lakehouses, and analytics. Big Data and practical Machine Learning complement his core focus.";
  }

  return "I can help with Mohamed's five featured projects, technical stack, DEPI / Huawei / NTI training, education, certifications, or career availability. Try asking: “Explain EAQI”, “What is his distributed cluster?”, “What technologies does he use?”, or “How can I contact him?”";
}
