/**
 * PRAKASH KUMAR SINGH — PORTFOLIO CMS STUDIO ENGINE
 * Standalone Content Management System & Real-time Visual Customizer
 */

const defaultPortfolioData = {
  profile: {
    name: "Prakash Kumar Singh",
    badge: "PKS",
    status: "AVAILABLE FOR GENAI & ML ROLES · B.TECH (AI & ML) 2027",
    roles: [
      "Generative AI Developer",
      "LLM & RAG Pipeline Engineer",
      "Prompt Engineering Specialist",
      "Python & Machine Learning Developer"
    ],
    bio: "B.Tech Computer Science & Engineering (AI & ML) student at Shri Shankaracharya Technical Campus, Bhilai (Expected 2027). Skilled in building Large Language Model (LLM) solutions, Retrieval-Augmented Generation (RAG) pipelines, LangChain, prompt engineering, Scikit-Learn predictive modeling, and robust Python/SQL backend services.",
    location: "Bhilai, Chhattisgarh, India · Remote / Hybrid",
    stackLine: "Python · LangChain · RAG · OpenAI API · Scikit-Learn · SQL"
  },
  terminal: {
    genai: "LangChain + OpenAI API + Hugging Face",
    vector: "ChromaDB / FAISS (Semantic Embeddings)",
    rag: "Grounded & Hallucination-Resistant",
    backend: "Python REST APIs + SQL / PostgreSQL + Firebase"
  },
  stats: [
    { target: 94, suffix: "%", label: "Model Precision (Fraud Predictor)", sub: "200k+ Transactions Analyzed" },
    { target: 20, suffix: "%", label: "Latency Reduction (AI Echo Lens)", sub: "Optimized Multi-Model API Calls" },
    { target: 15, suffix: "%", label: "False-Positive Reduction", sub: "Rigorous EDA & Data Cleaning" },
    { target: 4, suffix: "+", label: "Simulations & Certifications", sub: "Tata, Deloitte, Infosys & GenAI" }
  ],
  about: {
    p1: "I am a B.Tech Computer Science & Engineering (AI & ML) student (Expected 2027) at Shri Shankaracharya Technical Campus, Bhilai. I specialize in building and integrating Large Language Model (LLM) solutions using LangChain, OpenAI APIs, and Retrieval-Augmented Generation (RAG) pipelines, with working knowledge of prompt engineering strategies to optimize model outputs.",
    p2: "My hands-on experience spans the entire data lifecycle — exploratory data analysis, ETL-style data preparation, machine learning model building (Scikit-Learn), and evaluation. I am comfortable designing REST APIs, writing backend logic, integrating SQL databases (MySQL, PostgreSQL) and Google Firebase, and building full-stack applications.",
    p3: "Seeking a Generative AI / Machine Learning Developer role to build, integrate, and deploy intelligent, production-ready AI systems.",
    principle1Title: "Context-Aware RAG",
    principle1Desc: "Grounding LLM responses in trusted knowledge bases using vector similarity search to minimize hallucinations.",
    principle2Title: "Data-Driven Engineering",
    principle2Desc: "Handling class imbalance, feature engineering, and optimizing precision/recall in production ML pipelines.",
    focusCards: [
      {
        title: "Generative AI & LLM Pipelines",
        desc: "Retrieval-Augmented Generation (RAG), LangChain orchestration, OpenAI API integration, FAISS/ChromaDB vector search, and structured prompt engineering."
      },
      {
        title: "Machine Learning & Analytics",
        desc: "Scikit-Learn classification & regression, Exploratory Data Analysis (Pandas, NumPy), feature engineering, and model evaluation (precision, recall, confusion matrix)."
      },
      {
        title: "APIs, Backend & Databases",
        desc: "REST API design & integration, JSON data handling, backend integration with AI models, SQL (MySQL, PostgreSQL), and Google Firebase."
      }
    ]
  },
  skills: [
    {
      id: "genai-llm",
      category: "genai",
      name: "Generative AI & LLMs",
      level: 94,
      tags: ["Large Language Models (LLM)", "RAG Pipelines", "LangChain", "OpenAI API", "Hugging Face"]
    },
    {
      id: "prompt-vector",
      category: "genai",
      name: "Prompt Engineering & Vector DBs",
      level: 92,
      tags: ["Prompt Optimization", "ChromaDB", "FAISS", "Embeddings", "Semantic Search"]
    },
    {
      id: "ml-model",
      category: "ml",
      name: "Machine Learning & Modeling",
      level: 92,
      tags: ["Scikit-Learn", "Supervised Learning", "Unsupervised Learning", "Feature Engineering", "Model Evaluation"]
    },
    {
      id: "eda-etl",
      category: "ml",
      name: "Exploratory Data Analysis & ETL",
      level: 90,
      tags: ["Pandas", "NumPy", "Data Cleaning & Prep", "Imbalance Handling", "Confusion Matrix"]
    },
    {
      id: "prog-lang",
      category: "backend",
      name: "Programming Languages",
      level: 95,
      tags: ["Python", "C", "C++", "Data Structures & Algorithms"]
    },
    {
      id: "apis-backend",
      category: "backend",
      name: "APIs & Full-Stack Backend",
      level: 88,
      tags: ["REST API Design", "JSON Services", "AI Model Integration", "Full-Stack App Dev"]
    },
    {
      id: "databases",
      category: "databases",
      name: "Databases & Cloud Stores",
      level: 90,
      tags: ["SQL", "MySQL", "PostgreSQL", "Google Firebase"]
    },
    {
      id: "tools",
      category: "databases",
      name: "Tools & Engineering Practices",
      level: 92,
      tags: ["Git & GitHub", "Problem Solving", "Debugging & Testing", "Data Structures"]
    }
  ],
  projects: [
    {
      id: "smarttraffic",
      title: "Smart Traffic Intelligence & Congestion Predictor",
      category: "ml analytics",
      categoryBadge: "MACHINE LEARNING // SMART ROUTING",
      previewMetricVal: "R² 0.97 (+15m)",
      previewMetricLabel: "XGBoost · OSMnx · NetworkX · All-India Live Routing",
      summary: "Built an end-to-end ML traffic forecasting and least-congested route planner across India. Predicts road speeds 15, 30, and 60 minutes ahead with XGBoost (cutting MAE by 60.6% vs. Historical Average baseline), integrates live TomTom Traffic Flow and Open-Meteo weather, computes A*/Dijkstra fastest + alternative routes via OSMnx & NetworkX, and visualizes Green/Yellow/Red congestion on an interactive Leaflet map.",
      techStack: ["Python", "XGBoost", "OSMnx", "NetworkX", "FastAPI", "Leaflet", "TomTom API", "Open-Meteo", "SQLite"],
      statusBadge: "Live All-India UI",
      subtitle: "XGBoost Multi-Horizon Forecasting · OSMnx & NetworkX A*/Dijkstra · FastAPI · TomTom & Open-Meteo · Leaflet",
      metrics: [
        { label: "+15m Forecast R²", val: "0.970 (1.41 MAE)" },
        { label: "Error vs Baseline", val: "-60.6% MAE" },
        { label: "Coverage", val: "All-India + 2,367 Edges" }
      ],
      overview: "Smart Traffic Intelligence & Congestion Predictor is a Google Maps-style machine learning traffic forecasting and smart routing platform. It predicts future road speeds 15, 30, and 60 minutes ahead using temporal, cyclic, weather, holiday, lag, and spatial neighbor features, converts predicted speeds into per-edge travel times (length / predicted_speed), and recommends the fastest route plus 1-2 distinct alternatives across India with color-coded Low (Green), Medium (Yellow), and High (Red) congestion visualization.",
      architecture: [
        "Multi-Horizon XGBoost Pipeline: Engineered 23 spatio-temporal features (hour/weekday cyclic encodings, Indian holidays, Open-Meteo rain severity, 15/30/60m speed lags, and adjacent road neighbor speeds) evaluated on a strict temporal holdout split, reducing +15m MAE from 3.59 to 1.41 km/h vs. Historical Average baseline.",
        "Hybrid All-India & OSMnx Routing Engine: Combines a cached OpenStreetMap OSMnx graph (1,245 intersections, 2,367 road segments) routed via NetworkX A*/Dijkstra with live All-India TomTom/OSRM geocoding and multi-route ML speed re-ranking.",
        "Live Telemetry & SQLite Persistence: Polls real-time TomTom Traffic Flow Segment speeds and Open-Meteo weather conditions, blending live speeds into ML inference and storing observations, metrics, and route history in SQLite.",
        "Interactive Leaflet Web App: Built a responsive FastAPI + Leaflet map with manual All-India From/To autocomplete search, map-click reverse geocoding, scenario simulation (rush hour, monsoon rain), animated route flow overlays, and automated end-to-end test suite."
      ],
      liveDemoMsg: "Repository: github.com/prakashkumarsingh871-pks/smart-traffic-predictor — Run uvicorn backend.main:app to launch the interactive All-India traffic map."
    },
    {
      id: "researchai",
      title: "Research.Ai — Multi-Agent Research System",
      category: "genai",
      categoryBadge: "GENAI // MULTI-AGENT SYSTEM",
      previewMetricVal: "4-Stage Pipeline",
      previewMetricLabel: "Search -> Scrape -> Writer -> Critic (Live SSE)",
      summary: "Built Research.Ai, a 4-stage multi-agent research engine powered by Google Gemini, LangChain, and LangGraph. Coordinates a Tavily Search Agent, BeautifulSoup Reader Agent, Writer Chain, and Critic Chain with real-time Server-Sent Events (SSE) tracking in a clean FastAPI web interface.",
      techStack: ["Python", "LangChain", "LangGraph", "Gemini API", "Tavily", "FastAPI", "BeautifulSoup4", "SSE"],
      statusBadge: "Live SSE UI",
      subtitle: "Google Gemini · LangChain & LangGraph · Tavily Web Search · BeautifulSoup · FastAPI SSE",
      metrics: [
        { label: "Pipeline Stages", val: "4 Agents/Chains" },
        { label: "Live Streaming", val: "FastAPI SSE" },
        { label: "Quality Gate", val: "Critic Scored" }
      ],
      overview: "Research.Ai is an end-to-end multi-agent research automation system that coordinates specialized tool-calling agents and LCEL chains to investigate any topic. A Search Agent queries live web sources via Tavily, a Reader Agent scrapes the most relevant URL via BeautifulSoup, a Writer Chain drafts a structured report, and a Critic Chain evaluates accuracy and clarity before streaming results to a real-time tracking UI.",
      architecture: [
        "4-Stage Agentic Orchestration: Coordinates LangGraph tool-calling Search & Reader agents with LangChain LCEL Writer and Critic evaluation chains.",
        "Native Gemini Integration: Uses ChatGoogleGenerativeAI (gemini-3.5-flash-lite) to preserve thought signatures across multi-turn tool calls.",
        "Real-Time SSE Tracking UI: FastAPI streams step-by-step execution events and system trace logs live to a clean sidebar tracker and chat interface.",
        "Automated Quality Review & Export: Critic chain scores reports on accuracy, completeness, and structure, with one-click Markdown export."
      ],
      liveDemoMsg: "Launch the Research.Ai FastAPI server (python app.py) to run live multi-agent research with real-time tracking."
    },
    {
      id: "aimedical",
      title: "AI Medical Chatbot (Ongoing)",
      category: "genai healthcare",
      categoryBadge: "GENAI // RAG & HEALTHCARE",
      previewMetricVal: "RAG Grounded",
      previewMetricLabel: "Embedding + Vector Search (ChromaDB/FAISS)",
      summary: "Building an AI-powered medical chatbot using Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG) to deliver accurate, context-aware medical responses. Designing the RAG retrieval pipeline (embedding + vector search) to ground responses in trusted knowledge sources and reduce hallucinations.",
      techStack: ["Python", "Generative AI", "LLM", "RAG", "LangChain", "OpenAI API", "ChromaDB", "FAISS", "Prompt Engineering"],
      statusBadge: "Ongoing Build",
      subtitle: "Generative AI · LLM · Retrieval-Augmented Generation (RAG) · LangChain · Prompt Engineering",
      metrics: [
        { label: "Architecture", val: "RAG Pipeline" },
        { label: "Vector Stores", val: "ChromaDB / FAISS" },
        { label: "Model Quality", val: "Grounded Responses" }
      ],
      overview: "An AI-powered medical chatbot engineered using Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG) to deliver accurate, context-aware medical responses. Designed the data retrieval pipeline (embedding + vector search) to ground LLM answers in verified medical knowledge sources, reducing hallucinations and improving response relevance.",
      architecture: [
        "RAG Retrieval Pipeline: Ingested medical documentation chunked and vectorized using ChromaDB/FAISS vector databases for cosine semantic similarity search.",
        "Prompt Engineering & Alignment: Implemented structured prompt strategies and system guardrails to guide model queries and ensure clinical consistency.",
        "Hallucination Reduction: Grounded responses strictly in retrieved clinical contexts, with pre-generation regex interceptors for medical emergencies.",
        "LangChain Orchestration: Chained retrieval, context injection, and LLM generation layers into a scalable conversational pipeline."
      ],
      liveDemoMsg: "Test the Medical RAG Guardrail live in the AI Playground on the main site!"
    },
    {
      id: "echolens",
      title: "AI Echo Lens — LLM Evaluation Platform",
      category: "genai analytics",
      categoryBadge: "GENAI // LLM EVALUATION",
      previewMetricVal: "-20%",
      previewMetricLabel: "Response Latency Optimization",
      summary: "Built an evaluation platform to benchmark and compare responses across multiple LLM APIs. Analyzed key performance indicators: latency, cost per token, and response quality. Optimized multi-model API requests to reduce response latency by 20%.",
      techStack: ["Python", "Generative AI", "LLMs", "LangChain", "OpenAI API", "API Integration", "Model Evaluation"],
      statusBadge: "Benchmarking Engine",
      subtitle: "Generative AI · LLM Benchmarking · Latency Optimization · Multi-Model Routing",
      metrics: [
        { label: "Latency Improvement", val: "-20% Faster" },
        { label: "Models Evaluated", val: "Multi-LLM APIs" },
        { label: "Cost Analysis", val: "Real-Time / Token" }
      ],
      overview: "An advanced LLM evaluation and benchmarking platform designed to compare inference latency, cost efficiency, and generation quality across different foundation models. Analyzed multi-model latency profiles and engineered request batching to trim 20% off roundtrip response times.",
      architecture: [
        "Multi-Model API Orchestrator: Unified API interface executing concurrent asynchronous inference requests across OpenAI and Hugging Face models.",
        "Token Cost & Latency Tracker: Real-time telemetry tracking millisecond time-to-first-token (TTFT) and total dollar cost per generation.",
        "Comparative Scoring Matrix: Automated evaluation metrics assessing response groundedness, coherence, and instruction following."
      ],
      liveDemoMsg: "Interactive latency calculator and token cost estimator are available in the playground."
    },
    {
      id: "fraudrisk",
      title: "Credit Card Fraud Predictor & Delinquency Analysis",
      category: "ml analytics",
      categoryBadge: "MACHINE LEARNING // RISK MODELING",
      previewMetricVal: "94%",
      previewMetricLabel: "Precision on 200k+ Transactions",
      summary: "Built a machine learning classification model to detect fraudulent transactions and analyze delinquency risk. Applied Exploratory Data Analysis (EDA) on 200,000+ transactions, handled severe class imbalance, performed feature engineering, and evaluated models with precision, recall, and confusion matrix.",
      techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "EDA", "Machine Learning", "Data Cleaning"],
      statusBadge: "94% Precision",
      subtitle: "Machine Learning · Scikit-Learn · Classification · EDA · Imbalance Handling · 200k+ Transactions",
      metrics: [
        { label: "Model Precision", val: "94.2%" },
        { label: "Dataset Scale", val: "200k+ Txns" },
        { label: "False Positive Drop", val: "-15%" }
      ],
      overview: "A supervised machine learning classification framework engineered to identify fraudulent credit card transactions and calculate delinquency default likelihood on skewed real-world financial distributions.",
      architecture: [
        "Class Imbalance Handling: Leveraged SMOTE oversampling and stratified k-fold cross-validation to account for the rare 0.17% fraud prevalence.",
        "Feature Engineering: Created rolling transaction velocity, amount-to-income delta, and geographical distance divergence metrics.",
        "Model Selection & Validation: Benchmarked Random Forests and Gradient Boosted trees, optimizing threshold curves for precision."
      ],
      liveDemoMsg: "Try the real-time Credit Risk Score simulator in the AI Playground."
    },
    {
      id: "maargsetu",
      title: "Maarsetu — Medical Automation Hub",
      category: "backend healthcare",
      categoryBadge: "FULL-STACK // AUTOMATION",
      previewMetricVal: "SQL Automated",
      previewMetricLabel: "Patient Registration to Reports",
      summary: "Built a medical automation hub digitizing hospital workflows — patient registration, appointment scheduling, prescription tracking, and diagnostic report generation. Designed backend logic and queried SQL database layer, cutting record-processing time for hospital staff.",
      techStack: ["Python", "SQL", "Backend Services", "Database Integration"],
      statusBadge: "Hospital Portal",
      subtitle: "Python · SQL · Hospital Workflow Digitization · Backend Services · Database Integration",
      metrics: [
        { label: "Workflows Digitized", val: "End-to-End" },
        { label: "Database Layer", val: "SQL / Relational" },
        { label: "Staff Efficiency", val: "Streamlined" }
      ],
      overview: "Built a medical automation hub digitizing hospital workflows — patient registration, appointment scheduling, prescription tracking, and diagnostic report generation. Designed backend logic and queried the SQL database layer supporting core hospital data operations, significantly cutting record-processing time for hospital staff.",
      architecture: [
        "Hospital Workflow Digitization: Integrated patient intake, appointment booking, e-prescriptions, and lab reports into a unified system.",
        "SQL Database Architecture: Designed normalized relational schema and optimized SQL queries for high-volume patient data lookups.",
        "Backend Logic & Services: Built Python service layer managing role-based access for hospital administrators, doctors, and patients.",
        "Audit & Record Processing: Cut record retrieval and administrative wait times with streamlined query indexing."
      ],
      liveDemoMsg: "Case study showcasing workflow digitization and database architecture."
    },
    {
      id: "researchagent",
      title: "Autonomous Multi-Agent Research System",
      category: "genai",
      categoryBadge: "AUTONOMOUS SYSTEMS // MULTI-AGENT",
      previewMetricVal: "Multi-Agent",
      previewMetricLabel: "Autonomous Web Synthesis & Fact Check",
      summary: "An asynchronous multi-agent engine orchestrating deep web search queries, extracting academic citations, evaluating source reliability, and compiling grounded technical research briefs with structured references.",
      techStack: ["LangChain", "Python", "OpenAI API", "FastAPI", "AsyncIO"],
      statusBadge: "Multi-Agent Flow",
      subtitle: "LangChain · Python · AsyncIO · Multi-Agent Fact Extraction & Synthesis",
      metrics: [
        { label: "Agent Topology", val: "Multi-Agent" },
        { label: "Web Synthesis", val: "Autonomous" },
        { label: "Citation Checking", val: "Verified" }
      ],
      overview: "An autonomous multi-agent research assistant that decomposes complex investigative prompts into iterative search queries, fetches academic and web sources, verifies factual claims across multiple references, and compiles comprehensive reports with structured citations.",
      architecture: [
        "Multi-Agent Decomposition: Lead agent orchestrates worker agents specialized in search, content scraping, fact-checking, and report synthesis.",
        "AsyncIO High Concurrency: Parallelized web requests and text embeddings for high-speed document synthesis.",
        "Source Grounding: Filters out low-credibility sources and formats all claims with verifiable markdown links and bibliography."
      ],
      liveDemoMsg: "Explore the autonomous research architecture and agent test suites in the repository."
    },
    {
      id: "zomato",
      title: "Zomato Consumer Trend Intelligence",
      category: "analytics",
      categoryBadge: "DATA ANALYTICS // EDA",
      previewMetricVal: "EDA Suite",
      previewMetricLabel: "Price Elasticity & Rating Distributions",
      summary: "In-depth statistical modeling examining consumer price sensitivity, online vs offline dining distributions, and multi-factor voting density across restaurant genres with Pandas and Seaborn.",
      techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
      statusBadge: "Statistical EDA",
      subtitle: "Python · Pandas · Matplotlib · Seaborn · Pricing Elasticity & Genre Analytics",
      metrics: [
        { label: "Data Cleaning", val: "100% Normalized" },
        { label: "Visualizations", val: "Multi-Plot EDA" },
        { label: "Market Hypotheses", val: "Validated" }
      ],
      overview: "An exploratory data analysis (EDA) study examining restaurant trends, online vs offline delivery dynamics, couple dining expense distributions, and voting correlations across dining genres.",
      architecture: [
        "Data Preparation: Handled missing ratings, cleaned messy text fields, and transformed currency strings into numeric matrices.",
        "Statistical Analysis: Analyzed correlation between online delivery availability and aggregate user ratings.",
        "Visualization Suite: Rendered distribution box plots, heatmaps, and price elasticity graphs using Seaborn."
      ],
      liveDemoMsg: "Check the project files for full visual plots and EDA reports."
    }
  ],
  experience: [
    {
      id: "exp-kron",
      period: "AUG 2026 — NOV 2026",
      role: "Software Developer & Video Editor Intern",
      company: "Kron Production",
      desc: "Full-stack client web development and post-production video delivery.",
      bullets: [
        "Collaborated with the engineering team to design, develop and deliver client websites, from requirements and design to deployment, using Git and GitHub for version control.",
        "Integrated Next.js, React and TypeScript interfaces with Go (Gin) backend services and RESTful APIs, backed by PostgreSQL (SQL) and Redis (NoSQL).",
        "Edited and produced client video content (cutting, sequencing, audio, final export)."
      ],
      tags: ["Next.js", "React", "TypeScript", "Go (Gin)", "PostgreSQL", "Redis", "Git & GitHub", "Video Editing"]
    },
    {
      id: "exp-1",
      period: "2024 — PRESENT",
      role: "Generative AI & Machine Learning Developer",
      company: "Independent Project & Systems Development",
      desc: "Designing, building, and deploying LLM applications, RAG retrieval pipelines, Scikit-Learn predictive engines, and full-stack database solutions.",
      bullets: [
        "Engineered AI Medical Chatbot with RAG pipeline (vector search + embeddings) grounding LLM responses in medical resources.",
        "Built AI Echo Lens evaluation platform benchmarking multiple LLMs, optimizing API request handling to reduce latency by 20%.",
        "Trained Credit Card Fraud Predictor on 200k+ transactions achieving 94% precision and cutting false-positives by 15%.",
        "Developed Maarsetu Medical Automation Hub digitizing patient flows and hospital SQL database operations."
      ],
      tags: ["LangChain", "RAG", "Python", "Scikit-Learn", "SQL"]
    },
    {
      id: "exp-2",
      period: "JUNE 2026",
      role: "GenAI Powered Data Analytics Job Simulation",
      company: "TATA / Forage",
      desc: "Completed job simulation applying Generative AI methodologies to complex data analytics workflows, insight generation, and executive data presentation.",
      bullets: [],
      tags: ["GenAI Analytics", "Business Insights", "Prompt Engineering"]
    },
    {
      id: "exp-3",
      period: "JUNE 2026",
      role: "Data Analytics Job Simulation",
      company: "Deloitte / Forage",
      desc: "Executed data analysis simulations analyzing client datasets, translating business requirements into technical solutions, and designing dashboard visual insights.",
      bullets: [],
      tags: ["Data Cleaning", "ETL", "EDA"]
    },
    {
      id: "exp-4",
      period: "OCTOBER 2025",
      role: "Python for Data Science",
      company: "Infosys",
      desc: "Comprehensive training in scientific Python libraries (Pandas, NumPy), data manipulation, statistical analysis, and algorithmic implementations.",
      bullets: [],
      tags: ["Python", "Pandas", "NumPy"]
    }
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering (AI & ML)",
    school: "Shri Shankaracharya Technical Campus, Bhilai, Chhattisgarh",
    year: "Expected Graduation: 2027",
    desc: "Rigorous curriculum in Artificial Intelligence, Machine Learning, Large Language Models, Deep Learning, Data Structures & Algorithms, Database Management Systems, and Computer Networks."
  },
  certifications: [
    {
      id: "cert-1",
      title: "Certification in Generative AI",
      issuer: "Digitalshakha (NSDC & Govt. of India Certified)",
      date: "05-JUL-2026 · PROFESSIONAL CERTIFICATION",
      image: "assets/certifications/generative_ai_digitalshakha.jpg",
      regNo: "Reg. No. DSVT468",
      desc: "Completed comprehensive professional training in Generative AI, Large Language Models (LLM), Prompt Engineering, and RAG architectures at Digitalshakha under ISO 9001:2015 standards.",
      tags: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "NSDC Certified"]
    },
    {
      id: "cert-2",
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata Group & Forage",
      date: "JUNE 27, 2026 · VERIFIED CREDENTIAL",
      image: "assets/certifications/tata_genai_analytics.png",
      regNo: "Enrolment: ydWZqMmxMkz6Q2Xcq",
      desc: "Applied Generative AI techniques to data analytics workflows, automated risk profiling, predicting delinquency with AI, prompt-driven insight generation, and executive reporting.",
      tags: ["GenAI Analytics", "Risk Profiling", "AI Delinquency", "Business Insights"]
    },
    {
      id: "cert-3",
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte & Forage",
      date: "JUNE 26, 2026 · VERIFIED CREDENTIAL",
      image: "assets/certifications/deloitte_data_analytics.png",
      regNo: "Enrolment: qD5Q2DaQD8KD5oSpb",
      desc: "Executed forensic technology data analysis simulations, client dataset cleaning, ETL pipelines, statistical testing, and executive visual analytics dashboards.",
      tags: ["Data Cleaning", "Forensic Tech", "Data Cleaning", "ETL", "EDA"]
    },
    {
      id: "cert-4",
      title: "Python for Data Science",
      issuer: "Infosys Springboard",
      date: "OCTOBER 8, 2025 · COURSE COMPLETION",
      image: "assets/certifications/infosys_python_data_science.png",
      regNo: "verify.onwingspan.com",
      desc: "Mastered scientific Python ecosystem (Pandas, NumPy), data manipulation, algorithmic problem solving, and statistical data modeling for analytics.",
      tags: ["Python", "Pandas", "NumPy", "Data Science", "Statistics"]
    },
    {
      id: "cert-5",
      title: "Advanced Software Engineering Job Simulation",
      issuer: "Walmart Global Tech & Forage",
      date: "JULY 14, 2026 · VERIFIED CREDENTIAL",
      image: "assets/certifications/walmart_software_engineering.png",
      regNo: "Enrolment: YHbivpmK4ECKzzFJX",
      desc: "Engineered advanced data structures, software architecture patterns, relational database designs, and high-throughput data munging pipelines.",
      tags: ["Data Structures", "Architecture", "Relational DB", "Data Munging"]
    }
  ],
  contact: {
    email: "prakashkumarsingh871@gmail.com",
    phone: "+91 8109988817",
    linkedin: "https://www.linkedin.com/in/prakash-kumar-singh-b8bb27427?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/prakashkumarsingh871-pks",
    location: "Bhilai, Chhattisgarh, India",
    intro: "Looking for a dedicated Generative AI and ML developer who can design RAG retrieval pipelines, build low-latency evaluation platforms, and integrate full-stack AI services? Reach out directly through the verified channels below."
  },
  settings: {
    hideButtons: true,
    requirePin: true,
    pin: "2026"
  }
};

let currentPortfolioData = null;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadPortfolioData();
  initSecurityCheckpoint();
  initSidebarTabs();
  initDynamicAdders();
  initSaveTriggers();
  initExportImport();
  initShortcuts();
});

/* ==========================================================================
   THEME HANDLER
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('studioThemeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('pks_theme') || (prefersDark ? 'dark' : 'light');

  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} theme`);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pks_theme', theme);

  const themeIcon = document.getElementById('studioThemeIcon');
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
    } else {
      themeIcon.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
    }
  }
}

/* ==========================================================================
   DATA LOADING & POPULATION
   ========================================================================== */
function normalizePortfolioData(data) {
  if (!data) return JSON.parse(JSON.stringify(defaultPortfolioData));

  // Normalize certifications so image, regNo, and tags are guaranteed
  if (Array.isArray(data.certifications) && data.certifications.length > 0) {
    data.certifications = data.certifications.map(c => {
      const def = defaultPortfolioData.certifications.find(d => d.id === c.id || (d.title && d.title.toLowerCase() === (c.title || '').toLowerCase()));
      return {
        id: c.id || (def ? def.id : `cert-${Date.now()}`),
        title: c.title || (def ? def.title : 'Certificate'),
        issuer: c.issuer || (def ? def.issuer : ''),
        date: c.date || (def ? def.date : ''),
        image: c.image || (def ? def.image : 'assets/certifications/generative_ai_digitalshakha.jpg'),
        regNo: c.regNo || (def ? def.regNo : '✓ Verified Credential'),
        desc: c.desc || (def ? def.desc : ''),
        tags: Array.isArray(c.tags) && c.tags.length > 0 ? c.tags : (def ? def.tags : [])
      };
    });

    // Ensure all default certifications exist if not present in custom list
    defaultPortfolioData.certifications.forEach(defCert => {
      if (!data.certifications.some(c => c.id === defCert.id)) {
        data.certifications.push(JSON.parse(JSON.stringify(defCert)));
      }
    });
  } else {
    data.certifications = JSON.parse(JSON.stringify(defaultPortfolioData.certifications));
  }

  // Ensure newly added default projects are present even if localStorage has cached data
  if (Array.isArray(data.projects)) {
    ['researchai', 'smarttraffic'].forEach(pid => {
      const newProj = defaultPortfolioData.projects.find(p => p.id === pid);
      if (newProj && !data.projects.some(p => p.id === pid)) {
        data.projects.unshift(JSON.parse(JSON.stringify(newProj)));
      }
    });
  } else {
    data.projects = JSON.parse(JSON.stringify(defaultPortfolioData.projects));
  }

  if (Array.isArray(data.experience)) {
    const kronExp = defaultPortfolioData.experience.find(e => e.id === 'exp-kron');
    if (kronExp && !data.experience.some(e => e.id === 'exp-kron')) {
      data.experience.unshift(JSON.parse(JSON.stringify(kronExp)));
    }
  } else {
    data.experience = JSON.parse(JSON.stringify(defaultPortfolioData.experience));
  }

  return data;
}

function loadPortfolioData() {
  const stored = localStorage.getItem('pks_portfolio_data');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      currentPortfolioData = normalizePortfolioData(deepMerge(defaultPortfolioData, parsed));
    } catch (e) {
      console.error('Failed to parse stored portfolio data', e);
      currentPortfolioData = JSON.parse(JSON.stringify(defaultPortfolioData));
    }
  } else {
    currentPortfolioData = JSON.parse(JSON.stringify(defaultPortfolioData));
  }

  populateFields(currentPortfolioData);
}

function deepMerge(target, source) {
  const output = Object.assign({}, target);
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      if (isObject(source[key])) {
        if (!(key in target)) Object.assign(output, { [key]: source[key] });
        else output[key] = deepMerge(target[key], source[key]);
      } else {
        Object.assign(output, { [key]: source[key] });
      }
    });
  }
  return output;
}

function isObject(item) {
  return (item && typeof item === 'object' && !Array.isArray(item));
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = (val !== undefined && val !== null) ? val : '';
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function populateFields(d) {
  if (!d) return;

  // 1. Hero & Identity
  setVal('dashHeroName', d.profile?.name);
  setVal('dashHeroBadge', d.profile?.badge);
  setVal('dashHeroStatus', d.profile?.status);
  setVal('dashHeroRoles', (d.profile?.roles || []).join(', '));
  setVal('dashHeroBio', d.profile?.bio);
  setVal('dashHeroLocation', d.profile?.location);
  setVal('dashHeroStackLine', d.profile?.stackLine);

  setVal('dashTermGenAI', d.terminal?.genai);
  setVal('dashTermVector', d.terminal?.vector);
  setVal('dashTermRAG', d.terminal?.rag);
  setVal('dashTermBackend', d.terminal?.backend);

  // 2. Stats
  if (d.stats && d.stats.length >= 4) {
    setVal('dashStat1Num', d.stats[0].target);
    setVal('dashStat1Suffix', d.stats[0].suffix);
    setVal('dashStat1Label', d.stats[0].label);
    setVal('dashStat1Sub', d.stats[0].sub);

    setVal('dashStat2Num', d.stats[1].target);
    setVal('dashStat2Suffix', d.stats[1].suffix);
    setVal('dashStat2Label', d.stats[1].label);
    setVal('dashStat2Sub', d.stats[1].sub);

    setVal('dashStat3Num', d.stats[2].target);
    setVal('dashStat3Suffix', d.stats[2].suffix);
    setVal('dashStat3Label', d.stats[2].label);
    setVal('dashStat3Sub', d.stats[2].sub);

    setVal('dashStat4Num', d.stats[3].target);
    setVal('dashStat4Suffix', d.stats[3].suffix);
    setVal('dashStat4Label', d.stats[3].label);
    setVal('dashStat4Sub', d.stats[3].sub);
  }

  // 3. About
  setVal('dashAboutP1', d.about?.p1);
  setVal('dashAboutP2', d.about?.p2);
  setVal('dashAboutP3', d.about?.p3);
  setVal('dashPrinciple1Title', d.about?.principle1Title);
  setVal('dashPrinciple1Desc', d.about?.principle1Desc);
  setVal('dashPrinciple2Title', d.about?.principle2Title);
  setVal('dashPrinciple2Desc', d.about?.principle2Desc);

  if (d.about?.focusCards) {
    setVal('dashFocus1Title', d.about.focusCards[0]?.title);
    setVal('dashFocus1Desc', d.about.focusCards[0]?.desc);
    setVal('dashFocus2Title', d.about.focusCards[1]?.title);
    setVal('dashFocus2Desc', d.about.focusCards[1]?.desc);
    setVal('dashFocus3Title', d.about.focusCards[2]?.title);
    setVal('dashFocus3Desc', d.about.focusCards[2]?.desc);
  }

  // 4. Skills
  const skillsContainer = document.getElementById('dashSkillsContainer');
  if (skillsContainer && d.skills) {
    skillsContainer.innerHTML = '';
    d.skills.forEach(s => {
      skillsContainer.appendChild(createSkillCardElement(s));
    });
  }

  // 5. Projects
  const projContainer = document.getElementById('dashProjectsContainer');
  if (projContainer && d.projects) {
    projContainer.innerHTML = '';
    d.projects.forEach(p => {
      projContainer.appendChild(createProjectCardElement(p));
    });
  }

  // 6. Experience & Education
  const expContainer = document.getElementById('dashExpListContainer');
  if (expContainer && d.experience) {
    expContainer.innerHTML = '';
    d.experience.forEach(exp => {
      expContainer.appendChild(createExperienceCardElement(exp));
    });
  }

  setVal('dashEduDegree', d.education?.degree);
  setVal('dashEduSchool', d.education?.school);
  setVal('dashEduYear', d.education?.year);
  setVal('dashEduDesc', d.education?.desc);

  const certsContainer = document.getElementById('dashCertsListContainer');
  if (certsContainer && d.certifications) {
    certsContainer.innerHTML = '';
    d.certifications.forEach(c => {
      certsContainer.appendChild(createCertificationCardElement(c));
    });
  }

  // 7. Contact
  setVal('dashContactEmail', d.contact?.email);
  setVal('dashContactPhone', d.contact?.phone);
  setVal('dashContactLinkedIn', d.contact?.linkedin);
  setVal('dashContactGitHub', d.contact?.github);
  setVal('dashContactLocation', d.contact?.location);
  setVal('dashContactIntro', d.contact?.intro);

  // 8. Settings
  const pinToggle = document.getElementById('dashRequirePinToggle');
  if (pinToggle) pinToggle.checked = d.settings?.requirePin !== false;
  setVal('dashCustomPin', d.settings?.pin || '2026');
}

/* ==========================================================================
   DYNAMIC CARD BUILDERS
   ========================================================================== */
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  const p = document.createElement('p');
  p.textContent = String(str);
  return p.innerHTML;
}

function createSkillCardElement(skill) {
  const card = document.createElement('div');
  card.className = 'dash-item-card skill-editor-card';
  card.setAttribute('data-id', skill.id);
  card.innerHTML = `
    <div class="dash-item-card-header">
      <span class="dash-item-card-title">${escapeHTML(skill.name)}</span>
      <button type="button" class="btn btn-secondary btn-sm remove-item-btn" style="padding: 2px 8px; font-size: 0.72rem;">Delete</button>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Skill Name</label>
        <input type="text" class="dash-input skill-name-input" value="${escapeHTML(skill.name)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Category</label>
        <select class="dash-select skill-cat-select">
          <option value="genai" ${skill.category === 'genai' ? 'selected' : ''}>Generative AI & NLP</option>
          <option value="ml" ${skill.category === 'ml' ? 'selected' : ''}>Machine Learning & Data</option>
          <option value="backend" ${skill.category === 'backend' ? 'selected' : ''}>APIs & Backend</option>
          <option value="databases" ${skill.category === 'databases' ? 'selected' : ''}>Databases & Tools</option>
        </select>
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Proficiency Level (%)</label>
        <input type="number" min="10" max="100" class="dash-input skill-level-input" value="${skill.level}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Mini Tags (Comma-separated)</label>
        <input type="text" class="dash-input skill-tags-input" value="${escapeHTML((skill.tags || []).join(', '))}" />
      </div>
    </div>
  `;

  card.querySelector('.remove-item-btn').addEventListener('click', () => card.remove());
  return card;
}

function createProjectCardElement(p) {
  const card = document.createElement('div');
  card.className = 'dash-item-card project-editor-card';
  card.setAttribute('data-id', p.id);
  card.innerHTML = `
    <div class="dash-item-card-header">
      <span class="dash-item-card-title">${escapeHTML(p.title)}</span>
      <button type="button" class="btn btn-secondary btn-sm remove-item-btn" style="padding: 2px 8px; font-size: 0.72rem;">Delete</button>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Project Title</label>
        <input type="text" class="dash-input proj-title-input" value="${escapeHTML(p.title)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Category Filters (e.g. genai healthcare ml analytics)</label>
        <input type="text" class="dash-input proj-cat-input" value="${escapeHTML(p.category || 'genai')}" />
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Category Header Badge</label>
        <input type="text" class="dash-input proj-badge-input" value="${escapeHTML(p.categoryBadge || 'PROJECT')}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Status Tag (e.g. Ongoing Build)</label>
        <input type="text" class="dash-input proj-status-input" value="${escapeHTML(p.statusBadge || 'Active')}" />
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Preview Metric Val (e.g. 94% Precision)</label>
        <input type="text" class="dash-input proj-metricval-input" value="${escapeHTML(p.previewMetricVal || '')}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Preview Metric Label</label>
        <input type="text" class="dash-input proj-metriclabel-input" value="${escapeHTML(p.previewMetricLabel || '')}" />
      </div>
    </div>
    <div class="dash-form-grid-1">
      <div class="dash-form-group">
        <label class="dash-label">Project Summary Card Text</label>
        <textarea class="dash-textarea proj-summary-input" rows="2">${escapeHTML(p.summary || '')}</textarea>
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Tech Stack Badges (Comma-separated)</label>
        <input type="text" class="dash-input proj-stack-input" value="${escapeHTML((p.techStack || []).join(', '))}" />
      </div>
    </div>
  `;

  card.querySelector('.remove-item-btn').addEventListener('click', () => card.remove());
  return card;
}

function createExperienceCardElement(exp) {
  const card = document.createElement('div');
  card.className = 'dash-item-card exp-editor-card';
  card.setAttribute('data-id', exp.id);
  card.innerHTML = `
    <div class="dash-item-card-header">
      <span class="dash-item-card-title">${escapeHTML(exp.role)}</span>
      <button type="button" class="btn btn-secondary btn-sm remove-item-btn" style="padding: 2px 8px; font-size: 0.72rem;">Delete</button>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Role Title</label>
        <input type="text" class="dash-input exp-role-input" value="${escapeHTML(exp.role)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Company / Organization</label>
        <input type="text" class="dash-input exp-company-input" value="${escapeHTML(exp.company)}" />
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Period / Dates (e.g. 2024 — PRESENT)</label>
        <input type="text" class="dash-input exp-period-input" value="${escapeHTML(exp.period)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Skill Tags (Comma-separated)</label>
        <input type="text" class="dash-input exp-tags-input" value="${escapeHTML((exp.tags || []).join(', '))}" />
      </div>
    </div>
    <div class="dash-form-grid-1">
      <div class="dash-form-group">
        <label class="dash-label">Description</label>
        <textarea class="dash-textarea exp-desc-input" rows="2">${escapeHTML(exp.desc || '')}</textarea>
      </div>
    </div>
  `;

  card.querySelector('.remove-item-btn').addEventListener('click', () => card.remove());
  return card;
}

function createCertificationCardElement(cert) {
  const card = document.createElement('div');
  card.className = 'dash-item-card cert-editor-card';
  card.setAttribute('data-id', cert.id);
  card.innerHTML = `
    <div class="dash-item-card-header">
      <span class="dash-item-card-title">${escapeHTML(cert.title)}</span>
      <button type="button" class="btn btn-secondary btn-sm remove-item-btn" style="padding: 2px 8px; font-size: 0.72rem;">Delete</button>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Certification Title</label>
        <input type="text" class="dash-input cert-title-input" value="${escapeHTML(cert.title)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Issuer / Provider</label>
        <input type="text" class="dash-input cert-issuer-input" value="${escapeHTML(cert.issuer)}" />
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Date (e.g. JUNE 2026)</label>
        <input type="text" class="dash-input cert-date-input" value="${escapeHTML(cert.date)}" />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Certificate Image Path / URL</label>
        <input type="text" class="dash-input cert-image-input" value="${escapeHTML(cert.image || '')}" placeholder="assets/certifications/filename.png" />
      </div>
    </div>
    <div class="dash-form-grid">
      <div class="dash-form-group">
        <label class="dash-label">Verification Code / Reg No.</label>
        <input type="text" class="dash-input cert-regno-input" value="${escapeHTML(cert.regNo || '')}" placeholder="Enrolment: ... / Reg No. ..." />
      </div>
      <div class="dash-form-group">
        <label class="dash-label">Tags (Comma-separated)</label>
        <input type="text" class="dash-input cert-tags-input" value="${escapeHTML((cert.tags || []).join(', '))}" />
      </div>
    </div>
    <div class="dash-form-grid-1">
      <div class="dash-form-group">
        <label class="dash-label">Description / Achievements</label>
        <textarea class="dash-textarea cert-desc-input" rows="2">${escapeHTML(cert.desc || '')}</textarea>
      </div>
    </div>
  `;

  card.querySelector('.remove-item-btn').addEventListener('click', () => card.remove());
  return card;
}

/* ==========================================================================
   SIDEBAR TABS & NAVIGATION
   ========================================================================== */
function initSidebarTabs() {
  const navItems = document.querySelectorAll('.studio-nav-item');
  const panes = document.querySelectorAll('.studio-pane');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPaneId = item.getAttribute('data-pane');

      navItems.forEach(n => n.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      item.classList.add('active');
      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) {
        targetPane.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   DYNAMIC ADD BUTTONS
   ========================================================================== */
function initDynamicAdders() {
  const addSkillBtn = document.getElementById('addNewSkillBtn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      const container = document.getElementById('dashSkillsContainer');
      if (container) {
        const newCard = createSkillCardElement({
          id: `skill-${Date.now()}`,
          name: "New Skill",
          category: "genai",
          level: 90,
          tags: ["Skill Tag 1", "Skill Tag 2"]
        });
        container.prepend(newCard);
        newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  const addProjectBtn = document.getElementById('addNewProjectBtn');
  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
      const container = document.getElementById('dashProjectsContainer');
      if (container) {
        const newCard = createProjectCardElement({
          id: `project-${Date.now()}`,
          title: "New Featured Project",
          category: "genai",
          categoryBadge: "GENAI // SPECIALIZED",
          previewMetricVal: "100% Custom",
          previewMetricLabel: "Real-time Metrics",
          summary: "Summary of this new project architecture and outcomes.",
          techStack: ["Python", "GenAI", "LangChain"],
          statusBadge: "Live Production"
        });
        container.prepend(newCard);
        newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  const addExpBtn = document.getElementById('addExpItemBtn');
  if (addExpBtn) {
    addExpBtn.addEventListener('click', () => {
      const container = document.getElementById('dashExpListContainer');
      if (container) {
        const newCard = createExperienceCardElement({
          id: `exp-${Date.now()}`,
          role: "New Role / Position",
          company: "Company Name",
          period: "2026 — PRESENT",
          desc: "Description of responsibilities, achievements, and engineered solutions.",
          tags: ["Python", "Machine Learning"]
        });
        container.prepend(newCard);
        newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  const addCertBtn = document.getElementById('addCertItemBtn');
  if (addCertBtn) {
    addCertBtn.addEventListener('click', () => {
      const container = document.getElementById('dashCertsListContainer');
      if (container) {
        const newCard = createCertificationCardElement({
          id: `cert-${Date.now()}`,
          title: "New Certification Title",
          issuer: "Organization / Provider",
          date: "2026",
          image: "assets/certifications/filename.png",
          regNo: "Credential ID / QR",
          desc: "Description of skills, simulation tasks, or course curriculum mastered.",
          tags: ["Certification", "Credential"]
        });
        container.prepend(newCard);
        newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
}

/* ==========================================================================
   SAVE & APPLY LOGIC
   ========================================================================== */
function initSaveTriggers() {
  document.querySelectorAll('.save-all-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      saveAllChanges();
    });
  });
}

function saveAllChanges() {
  const rolesRaw = getVal('dashHeroRoles');
  const rolesArr = rolesRaw ? rolesRaw.split(',').map(s => s.trim()).filter(Boolean) : defaultPortfolioData.profile.roles;

  // Gather Skills
  const skills = [];
  document.querySelectorAll('#dashSkillsContainer .skill-editor-card').forEach((card, idx) => {
    const name = card.querySelector('.skill-name-input')?.value.trim() || `Skill ${idx+1}`;
    const category = card.querySelector('.skill-cat-select')?.value || 'genai';
    const level = parseInt(card.querySelector('.skill-level-input')?.value || '90', 10);
    const tagsRaw = card.querySelector('.skill-tags-input')?.value.trim() || '';
    const tags = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);
    skills.push({
      id: card.getAttribute('data-id') || `skill-${idx}`,
      name,
      category,
      level,
      tags
    });
  });

  // Gather Projects
  const projects = [];
  document.querySelectorAll('#dashProjectsContainer .project-editor-card').forEach((card, idx) => {
    const id = card.getAttribute('data-id') || `proj-${idx}`;
    const existing = (currentPortfolioData?.projects || []).find(p => p.id === id) || {};

    const title = card.querySelector('.proj-title-input')?.value.trim() || `Project ${idx+1}`;
    const category = card.querySelector('.proj-cat-input')?.value.trim() || 'genai';
    const categoryBadge = card.querySelector('.proj-badge-input')?.value.trim() || 'PROJECT';
    const statusBadge = card.querySelector('.proj-status-input')?.value.trim() || 'Active';
    const previewMetricVal = card.querySelector('.proj-metricval-input')?.value.trim() || '';
    const previewMetricLabel = card.querySelector('.proj-metriclabel-input')?.value.trim() || '';
    const summary = card.querySelector('.proj-summary-input')?.value.trim() || '';
    const stackRaw = card.querySelector('.proj-stack-input')?.value.trim() || '';
    const techStack = stackRaw.split(',').map(s => s.trim()).filter(Boolean);

    projects.push({
      ...existing,
      id,
      title,
      category,
      categoryBadge,
      statusBadge,
      previewMetricVal,
      previewMetricLabel,
      summary,
      techStack,
      subtitle: existing.subtitle || title,
      overview: existing.overview || summary,
      architecture: existing.architecture || ["Modular components", "High-performance data pipeline"],
      metrics: existing.metrics || [{ label: 'Efficiency', val: 'Optimized' }, { label: 'Status', val: 'Active' }],
      liveDemoMsg: existing.liveDemoMsg || 'Explore project files and repository.'
    });
  });

  // Gather Experience
  const experience = [];
  document.querySelectorAll('#dashExpListContainer .exp-editor-card').forEach((card, idx) => {
    const id = card.getAttribute('data-id') || `exp-${idx}`;
    const role = card.querySelector('.exp-role-input')?.value.trim() || '';
    const company = card.querySelector('.exp-company-input')?.value.trim() || '';
    const period = card.querySelector('.exp-period-input')?.value.trim() || '';
    const desc = card.querySelector('.exp-desc-input')?.value.trim() || '';
    const tagsRaw = card.querySelector('.exp-tags-input')?.value.trim() || '';
    const tags = tagsRaw.split(',').map(s => s.trim()).filter(Boolean);
    const existing = (currentPortfolioData?.experience || []).find(e => e.id === id);

    experience.push({
      id,
      role,
      company,
      period,
      desc,
      bullets: existing?.bullets || [],
      tags
    });
  });

  // Gather Certifications
  const certifications = [];
  document.querySelectorAll('#dashCertsListContainer .cert-editor-card').forEach((card, idx) => {
    const id = card.getAttribute('data-id') || `cert-${idx}`;
    const title = card.querySelector('.cert-title-input')?.value.trim() || '';
    const issuer = card.querySelector('.cert-issuer-input')?.value.trim() || '';
    const date = card.querySelector('.cert-date-input')?.value.trim() || '';
    const image = card.querySelector('.cert-image-input')?.value.trim() || '';
    const regNo = card.querySelector('.cert-regno-input')?.value.trim() || '';
    const desc = card.querySelector('.cert-desc-input')?.value.trim() || '';
    const tagsRaw = card.querySelector('.cert-tags-input')?.value.trim() || '';
    const tags = tagsRaw.split(',').map(s => s.trim()).filter(Boolean);

    certifications.push({
      id,
      title,
      issuer,
      date,
      image,
      regNo,
      desc: desc || `${title} from ${issuer}.`,
      tags
    });
  });

  const updatedData = {
    profile: {
      name: getVal('dashHeroName') || defaultPortfolioData.profile.name,
      badge: getVal('dashHeroBadge') || defaultPortfolioData.profile.badge,
      status: getVal('dashHeroStatus') || defaultPortfolioData.profile.status,
      roles: rolesArr,
      bio: getVal('dashHeroBio') || defaultPortfolioData.profile.bio,
      location: getVal('dashHeroLocation') || defaultPortfolioData.profile.location,
      stackLine: getVal('dashHeroStackLine') || defaultPortfolioData.profile.stackLine
    },
    terminal: {
      genai: getVal('dashTermGenAI') || defaultPortfolioData.terminal.genai,
      vector: getVal('dashTermVector') || defaultPortfolioData.terminal.vector,
      rag: getVal('dashTermRAG') || defaultPortfolioData.terminal.rag,
      backend: getVal('dashTermBackend') || defaultPortfolioData.terminal.backend
    },
    stats: [
      {
        target: parseFloat(getVal('dashStat1Num')) || 94,
        suffix: getVal('dashStat1Suffix') || '%',
        label: getVal('dashStat1Label'),
        sub: getVal('dashStat1Sub')
      },
      {
        target: parseFloat(getVal('dashStat2Num')) || 20,
        suffix: getVal('dashStat2Suffix') || '%',
        label: getVal('dashStat2Label'),
        sub: getVal('dashStat2Sub')
      },
      {
        target: parseFloat(getVal('dashStat3Num')) || 15,
        suffix: getVal('dashStat3Suffix') || '%',
        label: getVal('dashStat3Label'),
        sub: getVal('dashStat3Sub')
      },
      {
        target: parseFloat(getVal('dashStat4Num')) || 4,
        suffix: getVal('dashStat4Suffix') || '+',
        label: getVal('dashStat4Label'),
        sub: getVal('dashStat4Sub')
      }
    ],
    about: {
      p1: getVal('dashAboutP1') || defaultPortfolioData.about.p1,
      p2: getVal('dashAboutP2') || defaultPortfolioData.about.p2,
      p3: getVal('dashAboutP3') || defaultPortfolioData.about.p3,
      principle1Title: getVal('dashPrinciple1Title'),
      principle1Desc: getVal('dashPrinciple1Desc'),
      principle2Title: getVal('dashPrinciple2Title'),
      principle2Desc: getVal('dashPrinciple2Desc'),
      focusCards: [
        { title: getVal('dashFocus1Title'), desc: getVal('dashFocus1Desc') },
        { title: getVal('dashFocus2Title'), desc: getVal('dashFocus2Desc') },
        { title: getVal('dashFocus3Title'), desc: getVal('dashFocus3Desc') }
      ]
    },
    skills: skills.length > 0 ? skills : defaultPortfolioData.skills,
    projects: projects.length > 0 ? projects : defaultPortfolioData.projects,
    experience: experience.length > 0 ? experience : defaultPortfolioData.experience,
    education: {
      degree: getVal('dashEduDegree') || defaultPortfolioData.education.degree,
      school: getVal('dashEduSchool') || defaultPortfolioData.education.school,
      year: getVal('dashEduYear') || defaultPortfolioData.education.year,
      desc: getVal('dashEduDesc') || defaultPortfolioData.education.desc
    },
    certifications: certifications.length > 0 ? certifications : defaultPortfolioData.certifications,
    contact: {
      email: getVal('dashContactEmail') || defaultPortfolioData.contact.email,
      phone: getVal('dashContactPhone') || defaultPortfolioData.contact.phone,
      linkedin: getVal('dashContactLinkedIn') || defaultPortfolioData.contact.linkedin,
      github: getVal('dashContactGitHub') || defaultPortfolioData.contact.github,
      location: getVal('dashContactLocation') || defaultPortfolioData.contact.location,
      intro: getVal('dashContactIntro') || defaultPortfolioData.contact.intro
    },
    settings: {
      hideButtons: true,
      requirePin: document.getElementById('dashRequirePinToggle')?.checked !== false,
      pin: getVal('dashCustomPin') || '2026'
    }
  };

  currentPortfolioData = updatedData;
  localStorage.setItem('pks_portfolio_data', JSON.stringify(updatedData));
  showToast('✓ CMS Studio changes saved & synchronized live!');
}

/* ==========================================================================
   EXPORT, IMPORT & FACTORY RESET
   ========================================================================== */
function initExportImport() {
  const exportBtn = document.getElementById('exportDataBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const jsonStr = JSON.stringify(currentPortfolioData || defaultPortfolioData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `prakash-portfolio-data-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('✓ Portfolio configuration downloaded as JSON!');
    });
  }

  const importInput = document.getElementById('importFileInput');
  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const parsed = JSON.parse(evt.target.result);
          if (parsed && parsed.profile) {
            currentPortfolioData = parsed;
            localStorage.setItem('pks_portfolio_data', JSON.stringify(currentPortfolioData));
            populateFields(currentPortfolioData);
            showToast('✓ Portfolio configuration imported successfully!');
          } else {
            showToast('Invalid portfolio configuration file.');
          }
        } catch (err) {
          showToast('Failed to parse imported JSON.');
        }
      };
      reader.readAsText(file);
    });
  }

  const resetBtn = document.getElementById('resetDefaultsBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all portfolio customizations back to default factory settings?')) {
        localStorage.removeItem('pks_portfolio_data');
        currentPortfolioData = JSON.parse(JSON.stringify(defaultPortfolioData));
        localStorage.setItem('pks_portfolio_data', JSON.stringify(currentPortfolioData));
        populateFields(currentPortfolioData);
        showToast('✓ Portfolio restored to default factory state.');
      }
    });
  }
}

/* ==========================================================================
   SECURITY CHECKPOINT & LOCK CONTROLS
   ========================================================================= */
function initSecurityCheckpoint() {
  const lockScreen = document.getElementById('studioLockScreen');
  const pinForm = document.getElementById('studioPinForm');
  const lockBtn = document.getElementById('lockStudioBtn');
  const pinDigits = [
    document.getElementById('studioPinDigit1'),
    document.getElementById('studioPinDigit2'),
    document.getElementById('studioPinDigit3'),
    document.getElementById('studioPinDigit4')
  ];
  const errorAlert = document.getElementById('studioPinError');

  const requirePin = currentPortfolioData?.settings?.requirePin !== false;
  const isSessionUnlocked = sessionStorage.getItem('pks_studio_unlocked') === 'true';

  if (!requirePin || isSessionUnlocked) {
    if (lockScreen) lockScreen.classList.add('hidden');
  } else {
    if (lockScreen) lockScreen.classList.remove('hidden');
    setTimeout(() => { if (pinDigits[0]) pinDigits[0].focus(); }, 150);
  }

  pinDigits.forEach((digit, idx) => {
    if (!digit) return;

    digit.addEventListener('input', () => {
      if (digit.value.length === 1 && idx < 3 && pinDigits[idx + 1]) {
        pinDigits[idx + 1].focus();
      }
    });

    digit.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && digit.value.length === 0 && idx > 0 && pinDigits[idx - 1]) {
        pinDigits[idx - 1].focus();
      }
    });
  });

  if (pinForm) {
    pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredPin = pinDigits.map(d => d ? d.value : '').join('');
      const expectedPin = currentPortfolioData?.settings?.pin || '2026';

      if (enteredPin === expectedPin) {
        sessionStorage.setItem('pks_studio_unlocked', 'true');
        if (lockScreen) lockScreen.classList.add('hidden');
        if (errorAlert) errorAlert.style.display = 'none';
        pinDigits.forEach(d => { if (d) d.value = ''; });
        showToast('✓ Security PIN verified. Welcome to CMS Studio!');
      } else {
        if (errorAlert) errorAlert.style.display = 'block';
        pinDigits.forEach(d => { if (d) d.value = ''; });
        if (pinDigits[0]) pinDigits[0].focus();
      }
    });
  }

  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      sessionStorage.removeItem('pks_studio_unlocked');
      if (lockScreen) {
        lockScreen.classList.remove('hidden');
        pinDigits.forEach(d => { if (d) d.value = ''; });
        if (errorAlert) errorAlert.style.display = 'none';
        setTimeout(() => { if (pinDigits[0]) pinDigits[0].focus(); }, 100);
      }
      showToast('🔒 CMS Studio locked.');
    });
  }
}

/* ==========================================================================
   KEYBOARD SHORTCUTS & TOASTS
   ========================================================================== */
function initShortcuts() {
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      saveAllChanges();
    }

    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    if (e.key === 't' || e.key === 'T') {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      showToast(`Switched to ${(currentTheme === 'dark' ? 'LIGHT' : 'DARK')} theme`);
    }
  });
}

function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 20);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
