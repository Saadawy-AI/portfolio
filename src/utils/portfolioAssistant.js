import projects from "../data/projects";

const LINKEDIN = "https://www.linkedin.com/in/muhammad-saadawy";
const EMAIL = "elsameenm@gmail.com";

const experience = [
  {
    title: "Huawei Big Data Associate",
    period: "4–30 Aug 2026",
    details:
      "Completed 80 hours of hands-on training through Huawei ICT Academy / NTI. Covered HDFS, MapReduce, YARN, Spark, Flink, Hive, HBase, Kafka, Flume, ZooKeeper, Python, SQL, and Linux. Certificate score: 95%.",
  },
  {
    title: "DEPI Data Engineering",
    period: "Jun–Dec 2025",
    details:
      "Completed the Digital Egypt Pioneers Initiative (MCIT) Data Engineering track. Built 10+ batch and streaming ETL pipelines and designed 5+ Star Schema warehouses. The 30–40% analytical query improvement was measured in training exercises, not a production workload.",
  },
  {
    title: "NTI Machine Learning",
    period: "Aug–Sep 2025",
    details:
      "Completed practical machine-learning training in Python, data preparation, feature engineering, model evaluation, and Streamlit deployment, with a 92% score.",
  },
];

const skills =
  "Python, SQL, Apache Spark, PySpark, Apache Kafka, Apache Airflow, ETL / ELT, dimensional data warehousing, Star Schema, PostgreSQL, SQL Server, Azure Data Factory, Azure Synapse, Azure Databricks, Docker, Kubernetes, and MinIO";

function projectAnswer(project) {
  return [
    project.title,
    project.category,
    "",
    project.solution,
    "",
    "Architecture: " + project.architecture,
    project.flow?.length ? "Pipeline flow: " + project.flow.join(" → ") : "",
    "",
    "Key outcomes: " + (project.highlights || []).join(" "),
    "",
    "Technology: " + project.stack.join(", "),
    "",
    "GitHub: " + project.github,
    project.operationalNote ? "Implementation note: " + project.operationalNote : "",
    project.erdImage ? "Operational OLTP ERD (PNG): " + project.erdImage : "",
    project.erdSource ? "Editable OLTP ERD source: " + project.erdSource : "",
    project.sourceAudit ? "EAQI data-source audit: " + project.sourceAudit : "",
    project.demo ? (project.demoLabel || "Live demo") + ": " + project.demo : "",
  ].filter(Boolean).join("\n");
}

export function answerPortfolioQuestion(question) {
  const q = String(question || "").toLowerCase().trim();
  const englishGreeting = /(?:^|\s)(hi|hello|hey|salam)(?:\s|$)/i.test(q);
  const arabicGreeting = /(السلام عليكم|سلام عليكم|السلام|مرحبا|مرحباً|اهلا|أهلا|ازيك|إزيك|صباح الخير|مساء الخير)/.test(q);

  if (englishGreeting || arabicGreeting) {
    return "Hello! I'm Muhammad's Portfolio Assistant. أهلاً بيك! Ask me about his projects, Data Engineering skills, training, education, or availability.";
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
    return "Muhammad focuses on Data Engineering and distributed data platforms.\n\nCore stack: " + skills + ".\n\nHis projects demonstrate these tools across lakehouse architecture, real-time streaming, distributed processing, data warehousing, and applied ML.";
  }

  if (/\b(experience|training|depi|huawei|nti|internship)\b/.test(q)) {
    return experience.map((item) => item.title + " (" + item.period + ")\n" + item.details).join("\n\n");
  }

  if (/\b(education|university|degree|graduation|study|college)\b/.test(q)) {
    return "Muhammad is studying for a B.Sc. in Computers and Artificial Intelligence at Minia National University, Egypt, Faculty of Computers and Artificial Intelligence. Expected graduation: 2027.";
  }

  if (/\b(certificate|certification|credentials|achievement|top performer)\b/.test(q)) {
    return "Featured credentials include Huawei Big Data Associate (95%), NTI Machine Learning for Data Analysis (92%), the DEPI Microsoft Data Engineer Certificate of Achievement, DEPI Top Performer Recognition, Business English Star, and Clean Code (ITI / Mahara-Tech). The portfolio's Certifications section links to the available credentials.";
  }

  if (/\b(contact|email|linkedin|hire|hiring|job|role|intern|opportunit)\b/.test(q)) {
    return "Muhammad is open to Data Engineering internships and junior roles in Cairo, hybrid, or remote.\n\nEmail: " + EMAIL + "\nLinkedIn: " + LINKEDIN + "\nGitHub: https://github.com/Saadawy-AI";
  }

  if (/\b(about|who|yourself|mohamed|profile)\b/.test(q)) {
    return "Muhammad Mostafa Saadawy is a Computers and Artificial Intelligence student at Minia National University, focused on building batch and streaming data pipelines, dimensional warehouses, and reliable data platforms. Big Data and practical Machine Learning complement his core Data Engineering work.";
  }

  return "I can help with Muhammad's five featured projects, technical stack, Huawei / DEPI / NTI training, education, certifications, or career availability. Try asking: “Explain the air quality project”, “What is his distributed cluster?”, “What technologies does he use?”, or “How can I contact him?”";
}
