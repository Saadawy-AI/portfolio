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
  "Python, SQL, Apache Spark, Delta Lake / Lakehouse, Apache Kafka, Apache Airflow, Data Ingestion, ETL / ELT, dimensional data warehousing, Star Schema, PostgreSQL, Azure Data Factory, Azure Synapse, Azure Databricks, Docker, Kubernetes, and MinIO";

const arabicProjectSummaries = {
  "egypt-air-quality-intelligence-platform": [
    "منصة ذكاء جودة الهواء في مصر",
    "منصة هندسة بيانات متكاملة تجمع بيانات جودة الهواء ومخرجات نماذج CAMS وتوقعات الطقس، ثم تتحقق منها وتحوّلها إلى بيانات تحليلية منظمة.",
    "المعمارية: مصادر OpenAQ الاختيارية وOpen-Meteo → Kafka-compatible ingestion → PySpark → Delta Bronze / Silver / Gold → Streamlit.",
    "تضم المنصة نطاقًا تقريريًا للمحافظات المصرية الـ27، لكن نطاق المنصة لا يعني وجود قياسات فعلية متاحة لكل محافظة في كل فترة. تغطية المصادر تختلف بحسب المزود.",
    "يوجد أيضًا مركز عمليات محلي مستقل بستة تبويبات يعتمد على PostgreSQL لمتابعة بيانات التشغيل والتنبيهات وسجل التدقيق.",
  ].join("\n\n"),
  "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction": [
    "منصة بيانات موزعة لمعالجة بيانات رحلات NYC TLC FHVHV والتنبؤ بمدة الرحلة.",
    "عنقود K3s موزع على أربعة أجهزة مع شبكة خاصة، وثلاث عقد Spark Worker بقدرة إجمالية موثقة تبلغ 32 نواة CPU ونحو 20 GiB RAM.",
    "تُخزن البيانات في طبقات MinIO Bronze / Silver / Gold، مع تشغيل Airflow للمهام وSpark للمعالجة الموزعة.",
    "Kafka مستخدم لأحداث وتنظيم الـPipeline، وليس باعتباره مسارًا لبث بيانات الرحلات نفسها.",
  ].join("\n\n"),
  "ikea-shopping-analytics-platform": [
    "منصة IKEA لتحليلات المبيعات والتنبؤ.",
    "تبدأ من تطبيق Java Swing وقاعدة SQL Server للمعاملات، ثم Python ETL وStar Schema وXGBoost ولوحة Streamlit.",
    "تستخدم المنصة 18 شهرًا من البيانات التاريخية الاصطناعية القابلة لإعادة الإنتاج، مع توقع تكراري للـ14 يومًا التالية. البيانات التاريخية الاصطناعية موضحة صراحة وليست مبيعات حقيقية للشركة.",
  ].join("\n\n"),
  "smart-city-real-time-pipeline": [
    "مشروع Smart City Real-Time Pipeline",
    "محاكاة منتجي IoT باستخدام Python لنشر أحداث المركبات وGPS والمرور والطقس والتنبيهات.",
    "خمسة Kafka Topics: vehicle_data وgps_data وtraffic_data وweather_data وemergency_data.",
    "بعدها Spark Structured Streaming للتحقق من JSON schemas ومعالجة event-time باستخدام watermark لمدة دقيقتين وعمليات checkpointed writes، ثم تخزين النتائج بصيغة Parquet.",
    "التشغيل موزع عبر Docker مع Spark Master واثنين من Spark Workers.",
  ].join("\n\n"),
  "road-collisions-prediction": [
    "مشروع التنبؤ بشدة حوادث الطرق باستخدام CatBoost وبيانات UK STATS19.",
    "يتضمن التقييم 46,707 سجلًا مع منع تسرب البيانات باستبعاد الحقول المشتقة من نتيجة الحادث والمعلومات التي لا تتوفر إلا بعد وقوعه.",
    "على مجموعة الاختبار، حقق CatBoost دقة 51.78% وMacro F1 يساوي 0.369، مقابل 75.17% دقة و0.286 Macro F1 لخط الأساس الذي يتوقع الفئة الأكثر شيوعًا دائمًا.",
    "النموذج تجريبي وغير مناسب لاتخاذ قرارات سلامة أو قرارات تشغيلية حرجة.",
  ].join("\n\n"),
};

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

function arabicProjectAnswer(project) {
  return [
    arabicProjectSummaries[project.slug] || project.title,
    "",
    "التقنيات: " + project.stack.join(" · "),
    "GitHub: " + project.github,
    project.demo ? "التجربة: " + project.demo : "",
  ].filter(Boolean).join("\n");
}

export function answerPortfolioQuestion(question) {
  const q = String(question || "").toLowerCase().trim();
  const isArabic = /[\u0600-\u06FF]/.test(q);
  const englishGreeting = /(?:^|\s)(hi|hello|hey|salam)(?:\s|$)/i.test(q);
  const arabicGreeting = /(السلام عليكم|سلام عليكم|السلام|مرحبا|مرحباً|اهلا|أهلا|ازيك|إزيك|صباح الخير|مساء الخير)/.test(q);

  if (englishGreeting || arabicGreeting) {
    return isArabic
      ? "أهلاً بيك! أنا مساعد بورتفوليو محمد. اسألني عن المشاريع، مهارات Data Engineering، التدريب، التعليم أو فرص العمل."
      : "Hello! I'm Muhammad's Portfolio Assistant. Ask me about his projects, Data Engineering skills, training, education, or career interests.";
  }

  const projectMatchers = [
    {
      test: /eaqi|egypt|air quality|air-quality|open aq|openaq|open-meteo|databricks|جودة الهواء|جوده الهواء|منصة جودة الهواء/,
      slug: "egypt-air-quality-intelligence-platform",
    },
    {
      test: /fhvhv|k3s|kubernetes|distributed cluster|nyc|trip duration|العنقود الموزع|الكلاستر|كوبيرنيتس|بيانات الرحلات/,
      slug: "distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction",
    },
    {
      test: /ikea|shopping analytics|sales forecast|ايكيا|إيكيا|تحليلات المبيعات|التنبؤ بالمبيعات/,
      slug: "ikea-shopping-analytics-platform",
    },
    {
      test: /smart city|smartcity|streaming project|iot|kafka topics|المدن الذكية|مدينة ذكية|البيانات اللحظية|البث المباشر/,
      slug: "smart-city-real-time-pipeline",
    },
    {
      test: /road collision|collision prediction|catboost|accident severity|حوادث الطرق|توقع الحوادث|شدة الحوادث|تصادمات/,
      slug: "road-collisions-prediction",
    },
  ];
  const matched = projectMatchers.find((item) => item.test.test(q));
  if (matched) {
    const project = projects.find((item) => item.slug === matched.slug);
    if (project) return isArabic ? arabicProjectAnswer(project) : projectAnswer(project);
  }

  if (/\b(skill|skills|tech stack|technology|technologies|tools)\b/.test(q) || /(المهارات|التقنيات|التكنولوجيا|الستاك|الأدوات)/.test(q)) {
    return isArabic
      ? "يركز محمد على هندسة البيانات وبناء الأنظمة الموزعة.\n\nأهم التقنيات: " + skills + ".\n\nوتظهر هذه المهارات في مشروعات Lakehouse وStreaming ومعالجة البيانات الموزعة ومستودعات البيانات وتطبيقات Machine Learning."
      : "Muhammad focuses on Data Engineering and distributed data platforms.\n\nCore stack: " + skills + ".\n\nHis projects demonstrate these tools across lakehouse architecture, real-time streaming, distributed processing, data warehousing, and applied ML.";
  }

  if (/\b(experience|training|depi|huawei|nti|internship)\b/.test(q) || /(الخبرة|التدريب|هواوي|مبادرة رواد مصر الرقمية|معهد الاتصالات)/.test(q)) {
    return isArabic
      ? [
          "التدريب والخبرة التقنية:",
          "• Huawei Big Data Associate (أغسطس 2026): تدريب عملي لمدة 80 ساعة في HDFS وMapReduce وYARN وSpark وFlink وHive وHBase وKafka وFlume وZooKeeper وPython وSQL وLinux، بدرجة 95%.",
          "• DEPI Data Engineering (يونيو–ديسمبر 2025): استكمال مسار هندسة البيانات، وتنفيذ أكثر من 10 تدريبات ETL دفعي وتدفقي، وتصميم أكثر من 5 مستودعات بيانات Star Schema. تحسن الاستعلامات بنسبة 30–40% كان في تمارين التدريب وليس في نظام إنتاج.",
          "• NTI Machine Learning (أغسطس–سبتمبر 2025): تدريب عملي في تجهيز البيانات وهندسة الخصائص وتقييم النماذج والنشر باستخدام Streamlit، بدرجة 92%.",
        ].join("\n\n")
      : experience.map((item) => item.title + " (" + item.period + ")\n" + item.details).join("\n\n");
  }

  if (/\b(education|university|degree|graduation|study|college)\b/.test(q) || /(التعليم|الجامعة|الدراسة|التخرج|الكلية)/.test(q)) {
    return isArabic
      ? "محمد يدرس بكالوريوس الحاسبات والذكاء الاصطناعي في جامعة المنيا الأهلية بمصر، والتخرج المتوقع عام 2027."
      : "Muhammad is studying for a B.Sc. in Computers and Artificial Intelligence at Minia National University, Egypt, Faculty of Computers and Artificial Intelligence. Expected graduation: 2027.";
  }

  if (/\b(certificate|certification|credentials|achievement|top performer)\b/.test(q) || /(الشهادات|الشهادة|الاعتمادات|الإنجازات)/.test(q)) {
    return isArabic
      ? "تشمل الشهادات المعروضة: Huawei Big Data Associate بدرجة 95%، وMachine Learning for Data Analysis من NTI بدرجة 92%، وشهادة DEPI Microsoft Data Engineer، وتقدير DEPI Top Performer، وشهادة Business English، وشهادة Clean Code من ITI / Mahara-Tech. روابط الشهادات موجودة في قسم Certifications."
      : "Featured credentials include Huawei Big Data Associate (95%), NTI Machine Learning for Data Analysis (92%), the DEPI Microsoft Data Engineer Certificate of Achievement, DEPI Top Performer Recognition, Business English Track, and Clean Code (ITI / Mahara-Tech). The portfolio's Certifications section links to the available credentials.";
  }

  if (/\b(contact|email|linkedin|hire|hiring|job|role|intern|opportunit)\b/.test(q) || /(تواصل|التواصل|البريد|إيميل|الايميل|وظيفة|توظيف|فرصة عمل|لينكدإن)/.test(q)) {
    return isArabic
      ? "محمد متاح لفرص تدريب Data Engineering والوظائف المبتدئة في القاهرة أو بنظام Hybrid أو Remote.\n\nالبريد: " + EMAIL + "\nLinkedIn: " + LINKEDIN + "\nGitHub: https://github.com/Saadawy-AI"
      : "Muhammad is open to Data Engineering internships and junior roles in Minya, hybrid, or remote.\n\nEmail: " + EMAIL + "\nLinkedIn: " + LINKEDIN + "\nGitHub: https://github.com/Saadawy-AI";
  }

  if (/\b(about|who|yourself|mohamed|profile)\b/.test(q) || /(من هو|عرفني|نبذة|عن محمد|عن صاحب البورتفوليو)/.test(q)) {
    return isArabic
      ? "محمد مصطفى سعداوي طالب بكلية الحاسبات والذكاء الاصطناعي في جامعة المنيا الأهلية، ويركز على بناء Batch وStreaming Data Pipelines ومستودعات بيانات وأنظمة بيانات موثوقة. وتدعم خبرته في Big Data وMachine Learning تخصصه الأساسي في Data Engineering."
      : "Muhammad Mostafa Saadawy is a Computers and Artificial Intelligence student at Minia National University, focused on building batch and streaming data pipelines, dimensional warehouses, and reliable data platforms. Big Data and practical Machine Learning complement his core Data Engineering work.";
  }

  return isArabic
    ? "أقدر أساعدك في التعرف على مشروعات محمد الخمسة، وتقنياته، وخبرات التدريب، والتعليم، والشهادات، وطرق التواصل. جرّب مثلًا: «اشرح مشروع جودة الهواء»، «احكيلي عن مشروع Smart City»، «إيه مهاراته؟»، أو «إزاي أتواصل معاه؟»."
    : "I can help with Muhammad's five featured projects, technical stack, Huawei / DEPI / NTI training, education, certifications, or career availability. Try asking: “Explain the air quality project”, “What is his distributed cluster?”, “What technologies does he use?”, or “How can I contact him?”";
}
