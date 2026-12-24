import ikea from "../assets/ikea.webp";
import smartcity from "../assets/smartcity.webp";
import road from "../assets/road.webp";

const projects = [
  {
      slug: "egypt-air-quality-intelligence-platform",
      title: "Egypt Air Quality Intelligence Platform",
      category: "End-to-End Data Engineering & Cloud Lakehouse",
      image: "https://raw.githubusercontent.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform/main/docs/assets/screenshots/00_System_Architecture.jpg",
      problem:
        "Air-quality and weather data for Egypt comes from independent providers with different schemas, timestamps, geographic coverage, and measurement semantics. The platform needs a traceable pipeline that can publish reliable products without confusing station observations, provider AQI, and research model outputs.",
      solution:
        "Implemented a source-to-consumption platform with Python ingestion and validation, Kafka-compatible transport, dimensional processing, Airflow orchestration, and Streamlit products. Its cloud target path is organized around Azure Event Hubs, ADLS Gen2, Azure Databricks, PySpark, and Delta Lake; local Kafka and Spark support development and diagnostics. Operational telemetry, notifications, and audit records remain isolated in a separate PostgreSQL OLTP boundary.",
      impact:
        "Established a governed platform foundation for Egypt's 27 governorates, with source lineage, data-quality and publication gates, dimensional analytics, and clear boundaries between operational monitoring, published analytics, and research-only ML.",
      architecture:
        "Cloud target path: OpenAQ + Open-Meteo Air Quality / Weather -> Python ingestion, normalization & validation -> Azure Event Hubs (Kafka protocol) -> ADLS Gen2 Bronze -> Azure Databricks / PySpark + Delta Lake -> Silver dimensional warehouse -> Gold Analytics and gated ML outputs -> Streamlit. Airflow orchestrates workflows. Local Kafka / Spark are for development and diagnostics; PostgreSQL stores operational OLTP separately.",
      flow: [
        "OpenAQ + Open-Meteo",
        "Python Ingestion",
        "Event Hubs / Kafka",
        "ADLS Gen2 Bronze",
        "Databricks + Spark",
        "Silver DWH",
        "Gold Products",
        "Streamlit",
      ],
      dataset:
        "Core feeds: OpenAQ station observations, Open-Meteo Air Quality, and Open-Meteo Weather. The data model preserves source identity, sensor and event-time lineage, multiple readings within an hour, and Africa/Cairo reporting context. CAMS historical and research data is handled as a separately qualified dataset.",
      challenges: [
        "Preserving source, sensor, and batch lineage while preventing duplicate or conflicting records from collapsing into one hourly row.",
        "Designing Silver dimensional facts that retain multiple OpenAQ readings in the same hour and keep provider/model outputs separate from physical observations.",
        "Maintaining a strict boundary between the analytical lakehouse and PostgreSQL operational OLTP services.",
        "Adding freshness, completeness, validation, and release gates so stale snapshots or research forecasts are not presented as approved operational products.",
      ],
      learned:
        "How to design cloud-ready lakehouse platforms with reliable ingestion, event-time governance, dimensional modeling, orchestration, independent consumer products, and explicit ML release controls.",
      highlights: [
        "Three active provider feeds: OpenAQ, Open-Meteo Air Quality, and Open-Meteo Weather.",
        "Bronze / Silver / Gold lakehouse architecture with PySpark and Delta Lake.",
        "Dimensional Silver warehouse with source and sensor lineage.",
        "Separate PostgreSQL OLTP boundary for operational telemetry and audit data.",
        "Automated orchestration, quality gates, and consumer snapshot validation.",
      ],
      stack: [
        "Python",
        "Apache Kafka",
        "Azure Event Hubs",
        "Apache Airflow",
        "Azure Databricks",
        "Apache Spark",
        "PySpark",
        "ADLS Gen2",
        "Delta Lake",
        "PostgreSQL",
        "Docker",
        "Streamlit",
        "Pytest",
      ],
      github: "https://github.com/Saadawy-AI/Egypt-Air-Quality-Intelligence-Platform",
      demo: "https://egypt-air-quality-intelligence-platform-kzg4nyxhvzpkcgmgjqpzvg.streamlit.app/",
      demoLabel: "Open Dashboard",
      operationalNote: "The hosted dashboard is a consumer-facing view of versioned snapshots; it does not by itself mean the Azure ingestion pipeline is currently running. Cloud execution is guarded by Event Hubs connectivity preflight. The five-day PM2.5 / PM10 model is research-only, not an approved operational forecast.",
    },
  {
      slug: "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction",
      title: "Big Data Project — Distributed Kubernetes Cluster for NYC FHVHV Trip Duration Prediction",
      category: "Big Data & Distributed Data Engineering",
      image:
        "https://raw.githubusercontent.com/Saadawy-AI/fhvhv-distributed-data-cluster/main/Project%20Architecture.jpg",
      problem:
        "A distributed Big Data platform was needed to handle the full lifecycle of NYC FHVHV trip data across multiple physical machines instead of a single local environment.",
      solution:
        "Built a 4-device Kubernetes (K3s) cluster connected through a private Tailscale mesh network, then deployed Spark, MinIO, Airflow, Kafka, PostgreSQL, JupyterLab, and Streamlit as one integrated platform.",
      impact:
        "Created a working end-to-end data platform that distributed processing across 3 Spark worker nodes and enabled ML-driven trip duration prediction with analytics dashboards.",
      architecture:
        "NYC TLC Data -> MinIO Bronze -> Spark transformation -> MinIO Silver -> ML / analytics -> MinIO Gold -> Streamlit dashboard, orchestrated by Airflow.",
      flow: [
        "NYC TLC Data",
        "MinIO Bronze",
        "Spark Transform",
        "MinIO Silver",
        "ML / Analytics",
        "MinIO Gold",
        "Streamlit",
      ],
      dataset:
        "NYC TLC FHVHV trip dataset processed in distributed stages with MinIO as the data lake and Spark as the compute engine.",
      challenges: [
        "Connecting four separate physical machines into one private Kubernetes cluster.",
        "Distributing Spark workloads across 3 worker nodes with 32 CPU cores and ~20 GiB RAM in total.",
        "Coordinating ingestion, orchestration, storage, and analytics across multiple services.",
      ],
      learned:
        "How to design and operate a real distributed Big Data platform where infrastructure, orchestration, and machine learning all work together as a single system.",
      highlights: [
        "4-device K3s cluster with private Tailscale networking.",
        "3 Spark worker nodes with 32 cores and ~20 GiB RAM.",
        "MinIO Bronze / Silver / Gold layered data lake.",
        "Airflow orchestration, Kafka pipeline events, and Streamlit analytics.",
      ],
      stack: [
        "Kubernetes",
        "K3s",
        "Spark",
        "MinIO",
        "Airflow",
        "Kafka",
        "PySpark",
        "PostgreSQL",
        "JupyterLab",
        "Streamlit",
      ],
      github: "https://github.com/Saadawy-AI/fhvhv-distributed-data-cluster",
      demo: "https://fhvhv-distributed-data-cluster.streamlit.app/",
    },
  {
      slug: "ikea-shopping-analytics-platform",
      title: "IKEA Shopping Analytics Platform",
      category: "Data Engineering & Analytics",
      image: ikea,
      problem:
        "An e-commerce admin workflow needed a cleaner way to move transactional sales data into analytics and forecasting.",
      solution:
        "Built a Java Swing and SQL Server OLTP layer, then designed ETL jobs, a star-schema warehouse, XGBoost forecasting, and a Streamlit analytics dashboard.",
      impact:
        "Delivered a complete OLTP to warehouse to forecasting flow with a deployed dashboard for business-style analysis.",
      architecture:
        "Java Swing App -> SQL Server -> Python ETL -> SQLite star schema -> XGBoost forecasting -> Streamlit dashboard.",
      flow: [
        "Java Swing App",
        "SQL Server OLTP",
        "Python ETL",
        "Star Schema",
        "XGBoost",
        "Streamlit",
      ],
      dataset:
        "Operational SQL Server data extended with reproducible synthetic historical sales because the original demo database was too small for time-series training.",
      challenges: [
        "Keeping the operational Java app separate from the analytics layer.",
        "Designing a star schema from transactional order data.",
        "Using time-based features, lag values, and rolling means for forecasting.",
      ],
      learned:
        "How to connect OLTP systems to analytics and ML workflows without changing the original application code.",
      highlights: [
        "10-table SQL Server operational schema.",
        "SHA-256 password hashing and role-based admin/user access.",
        "18 months of reproducible historical sales simulation.",
        "14-day recursive forecasting workflow.",
      ],
      stack: ["Java", "SQL Server", "Python", "SQLite", "ETL", "XGBoost", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Ikea-Shopping-Data-ML-Platform",
      demo: "https://saadawy-ai-ikea-shopping-dashboardapp-kpdswe.streamlit.app/",
    },
  {
      slug: "smart-city-real-time-pipeline",
      title: "Smart City Real-Time Pipeline",
      category: "Streaming Data Engineering",
      image: smartcity,
      problem:
        "Smart city sensor events need continuous ingestion, transformation, and storage without waiting for batch windows.",
      solution:
        "Simulated IoT producers, streamed 5 Kafka topics into Spark Structured Streaming, orchestrated services with Docker, and wrote curated Parquet outputs.",
      impact:
        "Created a distributed real-time architecture with checkpointing and scalable storage patterns.",
      architecture:
        "Python IoT simulation -> Kafka topics -> Spark Structured Streaming -> checkpointed Parquet storage.",
      flow: [
        "IoT Simulation",
        "Kafka Topics",
        "Spark Streaming",
        "Watermarking",
        "Checkpoints",
        "Parquet",
      ],
      dataset:
        "Simulated smart city events covering vehicle movement, GPS, traffic cameras, weather readings, and emergency alerts.",
      challenges: [
        "Processing five independent Kafka topics at the same time.",
        "Defining schemas for JSON streams before writing reliable outputs.",
        "Managing Docker services for Kafka, Zookeeper, Spark master, and workers.",
      ],
      learned:
        "How streaming platforms separate ingestion, processing, and storage in real-time data systems.",
      highlights: [
        "5 Kafka topics for city sensor data.",
        "Spark master with 2 active workers.",
        "2-minute watermarking and checkpointed writes.",
        "Use cases for traffic, weather, GPS, and emergency monitoring.",
      ],
      stack: ["Kafka", "Spark", "Docker", "Python", "Parquet", "Streaming"],
      github: "https://github.com/Saadawy-AI/SmartCity",
    },
  {
      slug: "road-collisions-prediction",
      title: "Road Collisions Prediction",
      category: "Machine Learning",
      image: road,
      problem:
        "Road collision severity is hard to estimate from messy, imbalanced real-world accident data.",
      solution:
        "Built a full ML pipeline with cleaning, EDA, feature engineering, CatBoost training, evaluation, and Streamlit deployment.",
      impact:
        "Packaged a severity classifier into a usable Streamlit app. Metrics are being re-validated after finding a leakage-prone feature.",
      architecture:
        "CSV dataset -> cleaning and EDA -> feature engineering -> CatBoost model -> evaluation -> Streamlit app.",
      flow: [
        "CSV Dataset",
        "Cleaning",
        "EDA",
        "Features",
        "CatBoost",
        "Streamlit",
      ],
      dataset:
        "Road collision dataset with dates, locations, road conditions, weather, vehicle details, and a 3-class severity target.",
      challenges: [
        "Handling a highly imbalanced target where slight collisions dominate.",
        "Engineering useful temporal and categorical features.",
        "Choosing metrics beyond accuracy, including weighted F1 and class-level performance.",
      ],
      learned:
        "Why CatBoost is useful for categorical-heavy data and how evaluation changes when classes are imbalanced.",
      highlights: [
        "CatBoost multi-class classifier (Fatal / Serious / Slight).",
        "Evaluation under revision: removing a derived severity feature.",
        "Streamlit app with instant severity prediction.",
      ],
      stack: ["Python", "CatBoost", "Scikit-learn", "Pandas", "EDA", "Streamlit"],
      github: "https://github.com/Saadawy-AI/Road-Collisions-ML",
      demo: "https://road-collision-severity-app.streamlit.app/",
    },

];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export default projects;
