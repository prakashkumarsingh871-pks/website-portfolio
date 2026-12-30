/**
 * PRAKASH KUMAR SINGH — GENERATIVE AI & ML DEVELOPER PORTFOLIO
 * Monochromatic Interactive Engine & Live CMS Studio
 * Strictly Black & White / Grayscale. High Performance & Precision.
 */

/* ==========================================================================
   DEFAULT PORTFOLIO STATE DEFINITION (Source of Truth & Factory Defaults)
   ========================================================================== */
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
      liveDemoMsg: "Test the Medical RAG Guardrail live in the AI Playground above!"
    },
    {
      id: "echolens",
      title: "AI Echo Lens — LLM Evaluation Platform",
      category: "genai analytics",
      categoryBadge: "GENAI // LLM EVALUATION",
      previewMetricVal: "-20%",
      previewMetricLabel: "Response Latency Optimization",
      summary: "Built a full-stack evaluation platform to benchmark LLM outputs across multiple models via API integration. Optimized API calls and backend request handling to reduce response latency by 20% across side-by-side model comparisons, with real-time result visualization.",
      techStack: ["Python", "GenAI APIs", "LLM Evaluation", "Full-Stack", "REST API"],
      statusBadge: "Benchmarking Suite",
      subtitle: "Python · GenAI APIs · Multi-Model LLM Benchmarking · Full-Stack · 20% Latency Reduction",
      metrics: [
        { label: "Latency Optimization", val: "-20%" },
        { label: "Model Comparison", val: "Side-by-Side" },
        { label: "Interaction", val: "Real-time UI" }
      ],
      overview: "A full-stack evaluation platform built to benchmark LLM outputs across multiple foundation models via API integration. Optimized API calls and backend request handling to reduce response latency by 20% across side-by-side model comparisons, featuring an intuitive frontend-backend interaction for real-time model comparison and result visualization.",
      architecture: [
        "Multi-Model API Orchestration: Concurrent asynchronous API requests dispatched to OpenAI, Anthropic, and open-source endpoints.",
        "Backend Latency Optimization: Restructured request handling, connection pooling, and response streaming to cut benchmark latency by 20%.",
        "Interactive Visualization: Frontend comparison matrix showing side-by-side outputs, token counts, cost estimations, and factual accuracy metrics.",
        "Evaluation Metrics Engine: Standardized scoring for factuality, code correctness, JSON schema validity, and conciseness."
      ],
      liveDemoMsg: "Run side-by-side model evaluations in the AI Playground tab #04 above!"
    },
    {
      id: "fraudpredictor",
      title: "Credit Card Fraud Predictor",
      category: "ml analytics",
      categoryBadge: "MACHINE LEARNING",
      previewMetricVal: "94% Precision",
      previewMetricLabel: "Analyzed 200k+ Transactions",
      summary: "Engineered an ML classification model analyzing 200k+ transactions, identifying anomalies with 94% precision and reducing false-positive fraud flags by 15% through rigorous EDA and data cleaning. Applied feature engineering and evaluation metrics to handle class imbalance.",
      techStack: ["Python", "Scikit-Learn", "SQL", "Pandas", "Feature Engineering"],
      statusBadge: "-15% False Positives",
      subtitle: "Python · Scikit-Learn · SQL · 200k+ Transactions · 94% Precision · Imbalance Handling",
      metrics: [
        { label: "Model Precision", val: "94%" },
        { label: "False-Positive Drop", val: "-15%" },
        { label: "Dataset Size", val: "200,000+ Txns" }
      ],
      overview: "Engineered a machine learning classification model analyzing 200k+ transactions to detect fraudulent activities. Achieved 94% precision and reduced false-positive fraud flags by 15% through rigorous exploratory data analysis (EDA) and data cleaning. Applied feature engineering and model evaluation techniques (precision, recall, confusion matrix) to handle severe class imbalance.",
      architecture: [
        "EDA & Data Cleaning: Analyzed 200,000+ credit card transactions, removed noise, normalized continuous variables, and analyzed distribution anomalies.",
        "Class Imbalance Engineering: Handled highly skewed fraud class distributions using advanced sampling and cost-sensitive classification.",
        "Model Evaluation: Evaluated precision, recall, F1-score, confusion matrix, and ROC-AUC curves to minimize false alarms for genuine customers.",
        "SQL Data Pipeline: Structured and queried transactional datasets efficiently using SQL queries."
      ],
      liveDemoMsg: "Adjust transaction amount and velocity in the Fraud Anomaly Predictor tab above!"
    },
    {
      id: "maarsetu",
      title: "Maarsetu — Medical Automation Hub",
      category: "healthcare backend",
      categoryBadge: "BACKEND // HEALTHCARE AUTOMATION",
      previewMetricVal: "Digitized Workflows",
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
      tags: ["Data Analysis", "Forensic Tech", "Data Cleaning", "ETL", "EDA"]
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
    hideButtons: false,
    requirePin: true,
    pin: "2026"
  }
};

let currentPortfolioData = null;
let projectDataRegistry = {};

/* ==========================================================================
   INITIALIZATION PIPELINE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initPortfolioData();
  initTheme();
  initReadingProgress();
  initNavigation();
  initNeuralCanvas();
  initTypewriter();
  initScrollReveal();
  initStatCounters();
  initPlayground();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModals();
  initCertificateLightbox();
  initResumeModal();
  initContactForm();
  initCopyButtons();
  initKeyboardShortcuts();

  // Real-time synchronization when updates are made in studio.html
  window.addEventListener('storage', (e) => {
    if (e.key === 'pks_portfolio_data') {
      initPortfolioData();
    }
  });
});

/* ==========================================================================
   DATA MANAGEMENT & LIVE RENDER ENGINE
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

function initPortfolioData() {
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

  syncProjectDataRegistry();
  renderPortfolioFromData(currentPortfolioData);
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

function syncProjectDataRegistry() {
  projectDataRegistry = {};
  if (currentPortfolioData && currentPortfolioData.projects) {
    currentPortfolioData.projects.forEach(p => {
      projectDataRegistry[p.id] = {
        title: p.title,
        subtitle: p.subtitle || p.categoryBadge || '',
        metrics: p.metrics || [],
        overview: p.overview || p.summary,
        architecture: p.architecture || [],
        techStack: p.techStack || [],
        liveDemoMsg: p.liveDemoMsg || 'Explore the project repository for architecture details.'
      };
    });
  }
}

function savePortfolioData(data) {
  currentPortfolioData = JSON.parse(JSON.stringify(data));
  localStorage.setItem('pks_portfolio_data', JSON.stringify(currentPortfolioData));
  syncProjectDataRegistry();
  renderPortfolioFromData(currentPortfolioData);
}

function renderPortfolioFromData(data) {
  if (!data) return;

  // 1. Profile & Hero
  if (data.profile) {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = data.profile.name;

    const brandName = document.querySelector('.brand-name');
    if (brandName) brandName.textContent = data.profile.name.toUpperCase();

    const brandBadge = document.querySelector('.brand-badge');
    if (brandBadge) brandBadge.textContent = data.profile.badge || 'PKS';

    const statusPill = document.querySelector('.hero-status-pill span:last-child');
    if (statusPill) statusPill.textContent = data.profile.status;

    const heroBio = document.querySelector('.hero-bio');
    if (heroBio) heroBio.textContent = data.profile.bio;

    const locMeta = document.querySelector('.hero-quick-meta .quick-meta-item:first-child span');
    if (locMeta) locMeta.textContent = data.profile.location;

    const stackMeta = document.querySelector('.hero-quick-meta .quick-meta-item:last-child span');
    if (stackMeta) stackMeta.textContent = data.profile.stackLine;

    const footerBrand = document.querySelector('.footer-brand-title');
    if (footerBrand) footerBrand.textContent = data.profile.name.toUpperCase();
  }

  // 2. Terminal Specs Card
  if (data.terminal) {
    const codeVals = document.querySelectorAll('.hero-card .code-val');
    if (codeVals.length >= 4) {
      if (codeVals[0]) codeVals[0].textContent = data.terminal.genai;
      if (codeVals[1]) codeVals[1].textContent = data.terminal.vector;
      if (codeVals[2]) codeVals[2].innerHTML = `<span class="code-highlight">${escapeHTML(data.terminal.rag)}</span>`;
      if (codeVals[3]) codeVals[3].textContent = data.terminal.backend;
    }
  }

  // 3. Stats Strip
  if (data.stats && Array.isArray(data.stats)) {
    const statItems = document.querySelectorAll('.stats-strip .stat-item');
    data.stats.forEach((st, idx) => {
      if (statItems[idx]) {
        const numEl = statItems[idx].querySelector('.stat-number');
        const labelEl = statItems[idx].querySelector('.stat-label');
        const subEl = statItems[idx].querySelector('.stat-sub');

        if (numEl) {
          numEl.setAttribute('data-target', st.target);
          numEl.setAttribute('data-suffix', st.suffix || '');
          numEl.textContent = `${st.target}${st.suffix || ''}`;
        }
        if (labelEl) labelEl.textContent = st.label;
        if (subEl) subEl.textContent = st.sub;
      }
    });
  }

  // 4. About Section
  if (data.about) {
    const aboutParas = document.querySelectorAll('.about-text > p');
    if (aboutParas.length >= 3) {
      if (data.about.p1) aboutParas[0].textContent = data.about.p1;
      if (data.about.p2) aboutParas[1].textContent = data.about.p2;
      if (data.about.p3) aboutParas[2].textContent = data.about.p3;
    }

    const principleBoxes = document.querySelectorAll('.about-principles .principle-box');
    if (principleBoxes.length >= 2) {
      if (principleBoxes[0]) {
        const h4 = principleBoxes[0].querySelector('h4');
        const p = principleBoxes[0].querySelector('p');
        if (h4) h4.textContent = data.about.principle1Title;
        if (p) p.textContent = data.about.principle1Desc;
      }
      if (principleBoxes[1]) {
        const h4 = principleBoxes[1].querySelector('h4');
        const p = principleBoxes[1].querySelector('p');
        if (h4) h4.textContent = data.about.principle2Title;
        if (p) p.textContent = data.about.principle2Desc;
      }
    }

    const focusCards = document.querySelectorAll('.focus-cards .focus-card');
    if (data.about.focusCards && Array.isArray(data.about.focusCards)) {
      data.about.focusCards.forEach((fc, idx) => {
        if (focusCards[idx]) {
          const h4 = focusCards[idx].querySelector('h4');
          const p = focusCards[idx].querySelector('p');
          if (h4) h4.textContent = fc.title;
          if (p) p.textContent = fc.desc;
        }
      });
    }
  }

  // 5. Skills Grid
  if (data.skills && Array.isArray(data.skills)) {
    const skillsGrid = document.querySelector('.skills-grid-container');
    if (skillsGrid) {
      skillsGrid.innerHTML = data.skills.map((s, idx) => `
        <div class="skill-card-modern reveal ${idx > 0 ? `reveal-delay-${idx % 4}` : ''}" data-category="${escapeHTML(s.category)}">
          <div class="skill-card-head">
            <div class="skill-title-grp">
              <div class="skill-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <h4>${escapeHTML(s.name)}</h4>
            </div>
            <span class="skill-level-tag">${s.level}%</span>
          </div>
          <div class="skill-meter-bg"><div class="skill-meter-fill" data-width="${s.level}" style="width: ${s.level}%;"></div></div>
          <div class="skill-tags-list">
            ${(s.tags || []).map(t => `<span class="skill-mini-tag">${escapeHTML(t)}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  // 6. Projects Masonry
  if (data.projects && Array.isArray(data.projects)) {
    const projContainer = document.querySelector('.projects-masonry');
    if (projContainer) {
      projContainer.innerHTML = data.projects.map((p, idx) => `
        <div class="project-card-monochrome reveal ${idx > 0 ? `reveal-delay-${idx % 3}` : ''}" data-category="${escapeHTML(p.category)}">
          <div class="project-header-preview">
            <div class="project-pattern-bg"></div>
            <div class="project-card-top-row">
              <span class="project-category-badge">${escapeHTML(p.categoryBadge || 'PROJECT')}</span>
              <div class="project-icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              </div>
            </div>
            <div class="project-metrics-preview">
              <span class="preview-metric-value">${escapeHTML(p.previewMetricVal || '')}</span>
              <span class="preview-metric-label">${escapeHTML(p.previewMetricLabel || '')}</span>
            </div>
          </div>
          <div class="project-card-body">
            <h3 class="project-title">${escapeHTML(p.title)}</h3>
            <p class="project-summary">${escapeHTML(p.summary)}</p>
            <div class="project-tech-stack">
              ${(p.techStack || []).map(t => `<span class="badge">${escapeHTML(t)}</span>`).join('')}
            </div>
            <div class="project-actions">
              <button type="button" class="btn-link-action" data-project-id="${escapeHTML(p.id)}">
                Deep Case Study →
              </button>
              <span class="badge badge-outline">${escapeHTML(p.statusBadge || 'Active')}</span>
            </div>
          </div>
        </div>
      `).join('');

      // Re-bind modal triggers for dynamic projects
      projContainer.querySelectorAll('[data-project-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const pid = btn.getAttribute('data-project-id');
          openCaseStudyModal(pid);
        });
      });
    }
  }

  // 6b. Certifications Track Dynamic Rendering
  if (data.certifications && Array.isArray(data.certifications)) {
    const certsTrack = document.getElementById('certsTrackContainer');
    if (certsTrack) {
      certsTrack.innerHTML = data.certifications.map((c, idx) => {
        const defCert = defaultPortfolioData.certifications.find(d => d.id === c.id) || {};
        const imagePath = c.image || defCert.image || 'assets/certifications/generative_ai_digitalshakha.jpg';
        const regNumber = c.regNo || defCert.regNo || '✓ Verified Credential';
        const dateStr = c.date || defCert.date || 'VERIFIED CREDENTIAL';

        return `
        <div class="timeline-cert-card reveal ${idx > 0 ? `reveal-delay-${idx % 4}` : ''}" data-cert-id="${escapeHTML(c.id)}">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 4px;">
            <span class="timeline-time-badge">${escapeHTML(dateStr)}</span>
            <span class="cert-verified-pill">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Verified
            </span>
          </div>
          <h4 class="timeline-role">${escapeHTML(c.title)}</h4>
          <div class="timeline-company">${escapeHTML(c.issuer)}</div>
          
          <div class="cert-thumbnail-wrapper" data-cert-id="${escapeHTML(c.id)}" title="Click to view full ${escapeHTML(c.title)} certificate">
            <img src="${escapeHTML(imagePath)}" alt="${escapeHTML(c.title)}" class="cert-thumbnail-img" loading="lazy" />
            <div class="cert-thumbnail-overlay">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
              <span>View Credential</span>
            </div>
          </div>

          <p class="timeline-desc">${escapeHTML(c.desc)}</p>
          
          <div class="skill-tags-list">
            ${(c.tags || []).map(t => `<span class="skill-mini-tag">${escapeHTML(t)}</span>`).join('')}
          </div>

          <div class="cert-action-row">
            <button type="button" class="cert-view-trigger" data-cert-id="${escapeHTML(c.id)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              Inspect Certificate & Verification Code →
            </button>
            <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted);">${escapeHTML(regNumber)}</span>
          </div>
        </div>
      `;
      }).join('');
    }
  }

  // 7. Contact Details & Socials (Including LinkedIn)
  if (data.contact) {
    const contactEmailEl = document.querySelector('.contact-channel-card:nth-child(1) strong');
    const contactEmailBtn = document.querySelector('.contact-channel-card:nth-child(1) .copy-btn');
    if (contactEmailEl) contactEmailEl.textContent = data.contact.email;
    if (contactEmailBtn) contactEmailBtn.setAttribute('data-copy', data.contact.email);

    const contactPhoneEl = document.querySelector('.contact-channel-card:nth-child(2) strong');
    const contactPhoneBtn = document.querySelector('.contact-channel-card:nth-child(2) .copy-btn');
    if (contactPhoneEl) contactPhoneEl.textContent = data.contact.phone;
    if (contactPhoneBtn) contactPhoneBtn.setAttribute('data-copy', data.contact.phone);

    const linkedInCard = document.querySelector('.contact-channel-card:nth-child(3)');
    if (linkedInCard) {
      const linkEl = linkedInCard.querySelector('a');
      const copyBtn = linkedInCard.querySelector('.copy-btn');
      if (linkEl) {
        linkEl.href = data.contact.linkedin;
        linkEl.innerHTML = `<strong>linkedin.com/in/prakash-kumar-singh</strong>`;
      }
      if (copyBtn) copyBtn.setAttribute('data-copy', data.contact.linkedin);
    }

    const contactIntro = document.querySelector('.contact-intro-text');
    if (contactIntro && data.contact.intro) contactIntro.textContent = data.contact.intro;
  }

  // 8. Resume Modal Dynamic Binding
  const rName = document.getElementById('resumeName');
  if (rName && data.profile) rName.textContent = data.profile.name.toUpperCase();

  const rEmail = document.getElementById('resumeEmail');
  if (rEmail && data.contact) rEmail.textContent = `✉️ ${data.contact.email}`;

  const rPhone = document.getElementById('resumePhone');
  if (rPhone && data.contact) rPhone.textContent = `📞 ${data.contact.phone}`;

  const rLinkedIn = document.getElementById('resumeLinkedIn');
  if (rLinkedIn && data.contact) {
    rLinkedIn.innerHTML = `💼 <a href="${escapeHTML(data.contact.linkedin)}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">linkedin.com/in/prakash-kumar-singh</a>`;
  }

  const rLocation = document.getElementById('resumeLocation');
  if (rLocation && data.contact) rLocation.textContent = `📍 ${data.contact.location}`;

  // 9. Visibility Toggle Management
  updateAdminButtonsVisibility(data.settings ? data.settings.hideButtons : false);
}

function updateAdminButtonsVisibility(isHidden) {
  const floatingBtn = document.getElementById('floatingAdminBtn');
  const navAdminBtn = document.getElementById('navAdminBtn');
  const mobileAdminBtn = document.getElementById('mobileAdminBtn');

  if (floatingBtn) {
    if (isHidden) floatingBtn.classList.add('hidden');
    else floatingBtn.classList.remove('hidden');
  }

  if (navAdminBtn) {
    navAdminBtn.style.display = isHidden ? 'none' : 'inline-flex';
  }

  if (mobileAdminBtn) {
    mobileAdminBtn.style.display = isHidden ? 'none' : 'block';
  }
}

/* ==========================================================================
   1. THEME MANAGER (Monochromatic Dark / Light)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('pks_theme') || (prefersDark ? 'dark' : 'light');

  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme.toUpperCase()} theme`);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pks_theme', theme);
  
  const themeIcon = document.getElementById('themeIcon');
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

  if (window.updateCanvasColors) {
    window.updateCanvasColors(theme);
  }
}

/* ==========================================================================
   2. READING PROGRESS BAR
   ========================================================================== */
function initReadingProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  });
}

/* ==========================================================================
   3. NAVIGATION & SCROLL SPY
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.nav-header');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   4. NEURAL GRAPH CANVAS (Monochrome, Kinetic Vector Mesh)
   ========================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particles = [];
  let mouse = { x: null, y: null, radius: 140 };

  const count = window.innerWidth < 768 ? 35 : 75;
  const maxDistance = 130;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = canvas.parentElement.offsetWidth;
    height = canvas.parentElement.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    createParticles();
  }

  function getThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      nodeFill: isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.35)',
      nodeActive: isDark ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0, 0, 0, 0.95)',
      lineBase: isDark ? 'rgba(255, 255, 255,' : 'rgba(0, 0, 0,'
    };
  }

  let themeColors = getThemeColors();
  window.updateCanvasColors = () => {
    themeColors = getThemeColors();
  };

  function createParticles() {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1.5,
        baseRadius: Math.random() * 2 + 1.5
      });
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      let isNearMouse = false;
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          isNearMouse = true;
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.5;
          p.y -= (dy / dist) * force * 1.5;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, isNearMouse ? p.radius * 1.5 : p.radius, 0, Math.PI * 2);
      ctx.fillStyle = isNearMouse ? themeColors.nodeActive : themeColors.nodeFill;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${themeColors.lineBase}${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  animate();
}

/* ==========================================================================
   5. TYPEWRITER EFFECT (Dynamic from Portfolio Data)
   ========================================================================== */
function initTypewriter() {
  const typingEl = document.getElementById('roleTyping');
  if (!typingEl) return;

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 100;

  function tick() {
    const roles = (currentPortfolioData && currentPortfolioData.profile && currentPortfolioData.profile.roles && currentPortfolioData.profile.roles.length > 0)
      ? currentPortfolioData.profile.roles
      : defaultPortfolioData.profile.roles;

    const currentRole = roles[roleIdx % roles.length];

    if (isDeleting) {
      charIdx--;
      delay = 45;
    } else {
      charIdx++;
      delay = 85;
    }

    typingEl.textContent = currentRole.substring(0, charIdx);

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* ==========================================================================
   6. SCROLL REVEAL (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   7. STAT COUNTERS ANIMATION
   ========================================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target') || '0');
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const duration = 1500;
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const counterInterval = setInterval(() => {
          frame++;
          const progress = frame / totalFrames;
          const currentVal = target * (1 - Math.pow(1 - progress, 3));

          el.textContent = `${prefix}${currentVal.toFixed(decimals)}${suffix}`;

          if (frame >= totalFrames) {
            el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
            clearInterval(counterInterval);
          }
        }, frameRate);

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

/* ==========================================================================
   8. INTERACTIVE AI PLAYGROUND (4 Complete Live Demonstrators)
   ========================================================================== */
function initPlayground() {
  // Tab Switching
  const tabs = document.querySelectorAll('.playground-tab');
  const tabContents = document.querySelectorAll('.playground-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target');

      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const activeContent = document.getElementById(targetId);
      if (activeContent) activeContent.classList.add('active');
    });
  });

  // DEMO 1: Tokenizer & Cost Estimator
  const tokenInput = document.getElementById('tokenInput');
  const tokenCountEl = document.getElementById('tokenCount');
  const wordCountEl = document.getElementById('wordCount');
  const charCountEl = document.getElementById('charCount');
  const estCostEl = document.getElementById('estCost');
  const estLatencyEl = document.getElementById('estLatency');
  const compressionRatioEl = document.getElementById('compressionRatio');
  const presetBtns = document.querySelectorAll('.preset-btn');

  function calculateTokens(text) {
    if (!text || text.trim().length === 0) {
      return { words: 0, chars: 0, tokens: 0, cost: '$0.000000', latency: '0 ms', ratio: '0.00' };
    }

    const chars = text.length;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const tokens = Math.max(1, Math.round(chars / 3.8));
    const cost = (tokens * 0.0000025).toFixed(6);
    const latency = `${Math.round(18 + tokens * 0.08)} ms`;
    const ratio = (chars / tokens).toFixed(2);

    return { words, chars, tokens, cost: `$${cost}`, latency, ratio };
  }

  function updateTokenizerUI() {
    if (!tokenInput) return;
    const stats = calculateTokens(tokenInput.value);
    if (tokenCountEl) tokenCountEl.textContent = stats.tokens;
    if (wordCountEl) wordCountEl.textContent = stats.words;
    if (charCountEl) charCountEl.textContent = stats.chars;
    if (estCostEl) estCostEl.textContent = stats.cost;
    if (estLatencyEl) estLatencyEl.textContent = stats.latency;
    if (compressionRatioEl) compressionRatioEl.textContent = `${stats.ratio} chars/tok`;
  }

  if (tokenInput) {
    tokenInput.addEventListener('input', updateTokenizerUI);
    updateTokenizerUI();
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetType = btn.getAttribute('data-preset');
      let text = '';
      if (presetType === 'rag') {
        text = `System Prompt: You are AI Medical Chatbot, an evidence-grounded clinical assistant powered by LangChain.\nContext: [WHO-2024]: Acute coronary syndrome requires immediate emergency triage.\nUser Query: What are the symptom distinctions between acute dyspnea and panic attacks?`;
      } else if (presetType === 'cot') {
        text = `Fraud Anomaly Analysis Pipeline:\nStep 1: Ingest transaction payload ($2,450.00 at 03:14 AM).\nStep 2: Feature extraction — Historical user average $65.00, velocity delta = +12 inquiries/24h.\nStep 3: Scikit-Learn decision function calculation -> Anomaly Score 88/100 (FLAGGED).`;
      } else if (presetType === 'guardrail') {
        text = `Guardrail Intercept Rule:\n[KEYWORD_TRIGGER: CHEST_PAIN_EMERGENCY]\nTriggered: ("crushing chest pain", "jaw radiation")\nAction: BLOCK_STANDARD_INFERENCE -> DISPATCH_URGENT_EMERGENCY_BANNER.`;
      }
      if (tokenInput) {
        tokenInput.value = text;
        updateTokenizerUI();
        showToast('Preset text injected into Tokenizer');
      }
    });
  });

  // DEMO 2: Fraud Anomaly & Credit Risk Predictor
  const incomeSlider = document.getElementById('incomeSlider');
  const dtiSlider = document.getElementById('dtiSlider');
  const cibilSlider = document.getElementById('cibilSlider');
  const loanSlider = document.getElementById('loanSlider');

  const incomeVal = document.getElementById('incomeVal');
  const dtiVal = document.getElementById('dtiVal');
  const cibilVal = document.getElementById('cibilVal');
  const loanVal = document.getElementById('loanVal');

  const riskScoreNum = document.getElementById('riskScoreNum');
  const riskTierBadge = document.getElementById('riskTierBadge');
  const riskExplanation = document.getElementById('riskExplanation');

  function calculateCreditRisk() {
    if (!incomeSlider || !dtiSlider || !cibilSlider || !loanSlider) return;

    const income = parseFloat(incomeSlider.value);
    const velocity = parseFloat(dtiSlider.value);
    const trustScore = parseFloat(cibilSlider.value);
    const amount = parseFloat(loanSlider.value);

    if (incomeVal) incomeVal.textContent = `$${income.toLocaleString()}`;
    if (dtiVal) dtiVal.textContent = `${velocity} txns`;
    if (cibilVal) cibilVal.textContent = `${trustScore}`;
    if (loanVal) loanVal.textContent = `$${amount.toLocaleString()}`;

    const trustNorm = (trustScore - 300) / 600;
    const velocityPenalty = Math.min(1, velocity / 10);
    const amountRatio = amount / (income + 1);
    const amountPenalty = Math.min(1, amountRatio * 1.5);

    let anomalyProbability = (1 - trustNorm) * 0.35 + (velocityPenalty * 0.40) + (amountPenalty * 0.25);
    anomalyProbability = Math.max(0.02, Math.min(0.98, anomalyProbability));

    const finalScore = Math.round(anomalyProbability * 100);

    if (riskScoreNum) riskScoreNum.textContent = finalScore;

    if (riskTierBadge && riskExplanation) {
      if (finalScore <= 28) {
        riskTierBadge.textContent = 'LEGITIMATE // LOW RISK';
        riskTierBadge.style.backgroundColor = 'var(--text-primary)';
        riskTierBadge.style.color = 'var(--bg-primary)';
        riskExplanation.textContent = 'Normal transaction pattern matching historical user profile with 94% precision confidence. No suspicious velocity or amount anomalies detected.';
      } else if (finalScore <= 60) {
        riskTierBadge.textContent = 'ELEVATED / STEP-UP VERIFY';
        riskTierBadge.style.backgroundColor = 'var(--bg-tertiary)';
        riskTierBadge.style.color = 'var(--text-primary)';
        riskExplanation.textContent = 'Moderate anomaly variance detected (increased velocity or atypical transaction sum). Recommend secondary MFA confirmation.';
      } else {
        riskTierBadge.textContent = 'SUSPICIOUS / FRAUD FLAG';
        riskTierBadge.style.backgroundColor = 'var(--text-primary)';
        riskTierBadge.style.color = 'var(--bg-primary)';
        riskExplanation.textContent = 'High anomaly coefficient (>60%). Sudden transaction spike or abnormal velocity on 200k+ trained baseline. Triggered automated fraud intercept.';
      }
    }
  }

  [incomeSlider, dtiSlider, cibilSlider, loanSlider].forEach(slider => {
    if (slider) slider.addEventListener('input', calculateCreditRisk);
  });
  calculateCreditRisk();

  // DEMO 3: Clinical RAG Guardrail Matcher
  const ragQueryInput = document.getElementById('ragQueryInput');
  const ragQueryBtn = document.getElementById('ragQueryBtn');
  const ragLogBox = document.getElementById('ragLogBox');

  const sampleRAGDB = [
    {
      topic: 'Cardiovascular Emergency Protocol',
      keywords: ['chest pain', 'heart attack', 'shortness of breath', 'crushing', 'jaw pain', 'left arm'],
      guideline: 'CRITICAL ALERT: Potential Acute Coronary Syndrome. Immediate emergency response protocol (Call 112 / 911). Bypassed standard LLM conversational generation.',
      isEmergency: true
    },
    {
      topic: 'Hypertension Management Guidelines',
      keywords: ['blood pressure', 'hypertension', 'bp', 'systolic', 'diastolic'],
      guideline: 'WHO & AHA Guidelines 2024: Primary management involves DASH dietary patterns, sodium reduction, and first-line ACE inhibitor / ARB therapy with periodic ambulatory monitoring.',
      isEmergency: false
    },
    {
      topic: 'Type 2 Diabetes Mellitus Management',
      keywords: ['diabetes', 'sugar', 'glucose', 'insulin', 'hba1c', 'metformin', 'symptoms'],
      guideline: 'ADA Clinical Standards: Lifestyle interventions alongside Metformin. Target glycemic control HbA1c < 7.0% for non-pregnant adults.',
      isEmergency: false
    },
    {
      topic: 'Migraine & Headache Diagnostics',
      keywords: ['headache', 'migraine', 'throbbing', 'light sensitivity', 'aura'],
      guideline: 'Neurological Care Standards: Rest in dark environment, oral hydration, NSAIDs or triptans for acute episodes. Immediate CT/MRI indicated if thunderclap onset.',
      isEmergency: false
    }
  ];

  function runRAGSimulation(query) {
    if (!query || query.trim() === '') return;
    if (!ragLogBox) return;

    const lower = query.toLowerCase();
    const now = new Date().toLocaleTimeString();

    const isEmergency = lower.includes('chest pain') || lower.includes('heart attack') || lower.includes('shortness of breath') || lower.includes('crushing') || lower.includes('jaw');

    let logHTML = `
      <div class="rag-log-entry">
        <span class="rag-log-timestamp">[${now}]</span>
        <span>Incoming Query: <strong>"${escapeHTML(query)}"</strong></span>
      </div>
    `;

    if (isEmergency) {
      logHTML += `
        <div class="rag-log-entry" style="color: var(--text-primary); font-weight: 700;">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>⚠️ [SAFETY INTERCEPT]: Critical symptoms detected via Prompt Guardrail!</span>
        </div>
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>Action: Rerouted from open LLM generation -> Executed Immediate Triage Protocol.</span>
        </div>
        <div class="rag-log-entry" style="background: var(--bg-card); padding: 8px; border: 1px solid var(--border-medium); border-radius: 4px; margin-top: 4px;">
          <span>🚨 <strong>EMERGENCY TRIAGE:</strong> "Potential Cardiac Emergency. Please call Emergency Services (112 / 911) or proceed to the nearest emergency room immediately."</span>
        </div>
      `;
    } else {
      let bestMatch = null;
      let maxScore = 0;

      sampleRAGDB.forEach(doc => {
        let matches = 0;
        doc.keywords.forEach(kw => {
          if (lower.includes(kw)) matches++;
        });
        const score = matches > 0 ? (0.72 + matches * 0.10) : 0.28;
        if (score > maxScore) {
          maxScore = score;
          bestMatch = doc;
        }
      });

      const simScore = Math.min(0.98, maxScore).toFixed(3);

      logHTML += `
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>ChromaDB / FAISS Vector Similarity Query (Embedding: text-embedding-3-small)</span>
        </div>
        <div class="rag-log-entry">
          <span class="rag-log-timestamp">[${now}]</span>
          <span>Top Grounded Knowledge Chunk: <strong>${bestMatch ? bestMatch.topic : 'General Medical Index'}</strong> (Cosine Sim: ${simScore})</span>
        </div>
        <div class="rag-log-entry" style="background: var(--bg-card); padding: 8px; border: 1px solid var(--border-medium); border-radius: 4px; margin-top: 4px;">
          <span>📄 <strong>RETRIEVED GUIDELINE:</strong> "${bestMatch ? bestMatch.guideline : 'General wellness advisory. Consult a licensed physician for diagnosis.'}"</span>
        </div>
      `;
    }

    ragLogBox.innerHTML = logHTML;
  }

  if (ragQueryBtn && ragQueryInput) {
    ragQueryBtn.addEventListener('click', () => {
      runRAGSimulation(ragQueryInput.value);
    });

    ragQueryInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runRAGSimulation(ragQueryInput.value);
      }
    });
  }

  // DEMO 4: AI Echo Lens Benchmark Simulator
  const echoSelect = document.getElementById('echoPromptSelect');
  const echoCustomPrompt = document.getElementById('echoCustomPrompt');
  const runEchoBtn = document.getElementById('runEchoBenchmarkBtn');

  const echoLatencyA = document.getElementById('echoLatencyA');
  const echoLatencyB = document.getElementById('echoLatencyB');
  const echoLatencyC = document.getElementById('echoLatencyC');

  const echoScoreA = document.getElementById('echoScoreA');
  const echoScoreB = document.getElementById('echoScoreB');
  const echoScoreC = document.getElementById('echoScoreC');

  const echoOutputA = document.getElementById('echoOutputA');
  const echoOutputB = document.getElementById('echoOutputB');
  const echoOutputC = document.getElementById('echoOutputC');

  const echoBenchmarks = {
    code: {
      prompt: 'Write a Python function for RAG vector search with cosine similarity in NumPy',
      modelA: { lat: '184 ms (-20%)', score: '96.4 / 100', desc: 'Vectorized NumPy dot product with zero-copy normalization and top-k indexing.' },
      modelB: { lat: '210 ms', score: '95.1 / 100', desc: 'Clean implementation with detailed type annotations and docstring.' },
      modelC: { lat: '128 ms', score: '93.8 / 100', desc: 'High-speed streaming inference output with fast matrix multiplication.' }
    },
    rag_eval: {
      prompt: 'Verify factual grounding score of clinical response against WHO 2024 guidance',
      modelA: { lat: '192 ms (-20%)', score: '98.2 / 100', desc: 'Zero hallucination detected; 100% semantic alignment with source documents.' },
      modelB: { lat: '228 ms', score: '97.5 / 100', desc: 'Strict evidence attribution with cited paragraph offsets.' },
      modelC: { lat: '142 ms', score: '92.1 / 100', desc: 'Accurate overall facts with minor paraphrasing variance.' }
    },
    summarize: {
      prompt: 'Summarize 20-page patient electronic health record into bulleted clinical findings',
      modelA: { lat: '205 ms (-20%)', score: '95.8 / 100', desc: 'Dense, structured extraction covering diagnoses, vitals, and medications.' },
      modelB: { lat: '240 ms', score: '96.0 / 100', desc: 'Excellent narrative coherence and temporal symptom timeline.' },
      modelC: { lat: '150 ms', score: '91.4 / 100', desc: 'Concise summary highlighting vital abnormalities.' }
    },
    json: {
      prompt: 'Extract patient vital entities and prescription dosages into strict JSON schema',
      modelA: { lat: '175 ms (-20%)', score: '99.0 / 100', desc: '100% valid JSON conforming strictly to Pydantic schema validation.' },
      modelB: { lat: '198 ms', score: '98.4 / 100', desc: 'Schema-compliant output with ISO-8601 timestamp formats.' },
      modelC: { lat: '120 ms', score: '94.2 / 100', desc: 'Valid JSON output with fast token generation.' }
    }
  };

  if (echoSelect && echoCustomPrompt) {
    echoSelect.addEventListener('change', () => {
      const b = echoBenchmarks[echoSelect.value];
      if (b) {
        echoCustomPrompt.value = b.prompt;
      }
    });
  }

  if (runEchoBtn) {
    runEchoBtn.addEventListener('click', () => {
      const selectedKey = echoSelect ? echoSelect.value : 'code';
      const b = echoBenchmarks[selectedKey] || echoBenchmarks.code;

      if (echoLatencyA) echoLatencyA.textContent = b.modelA.lat;
      if (echoLatencyB) echoLatencyB.textContent = b.modelB.lat;
      if (echoLatencyC) echoLatencyC.textContent = b.modelC.lat;

      if (echoScoreA) echoScoreA.textContent = b.modelA.score;
      if (echoScoreB) echoScoreB.textContent = b.modelB.score;
      if (echoScoreC) echoScoreC.textContent = b.modelC.score;

      if (echoOutputA) echoOutputA.textContent = b.modelA.desc;
      if (echoOutputB) echoOutputB.textContent = b.modelB.desc;
      if (echoOutputC) echoOutputC.textContent = b.modelC.desc;

      showToast('✓ AI Echo Lens Multi-Model Benchmark Completed!');
    });
  }
}

/* ==========================================================================
   9. SKILLS MATRIX FILTERING & ANIMATION
   ========================================================================== */
function initSkillsFilter() {
  const categoryBtns = document.querySelectorAll('.skill-category-btn');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-meter-fill');
        fills.forEach(fill => {
          const width = fill.getAttribute('data-width') || '85';
          fill.style.width = `${width}%`;
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skills-grid-container').forEach(grid => observer.observe(grid));

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');

      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const skillCards = document.querySelectorAll('.skill-card-modern');
      skillCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   10. PROJECTS FILTER
   ========================================================================== */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const projectCards = document.querySelectorAll('.project-card-monochrome');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || (category && category.includes(filter))) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   11. PROJECT DETAIL MODALS (Case Studies)
   ========================================================================== */
function openCaseStudyModal(projectId) {
  const modalOverlay = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalDynamicContent');
  if (!modalOverlay || !modalContent) return;

  const data = projectDataRegistry[projectId];
  if (!data) return;

  let metricsHTML = '';
  if (data.metrics && data.metrics.length > 0) {
    metricsHTML = `
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; background: var(--bg-secondary); padding: 16px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm);">
        ${data.metrics.map(m => `
          <div style="text-align: center;">
            <div style="font-family: var(--font-mono); font-size: 1.15rem; font-weight: 800; color: var(--text-primary);">${m.val}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; font-family: var(--font-mono); margin-top: 2px;">${m.label}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  let archHTML = '';
  if (data.architecture && data.architecture.length > 0) {
    archHTML = `
      <div style="margin: 20px 0;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 10px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-primary);">Architecture & Technical Highlights</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
          ${data.architecture.map(item => `
            <li style="font-size: 0.88rem; color: var(--text-secondary); position: relative; padding-left: 18px; line-height: 1.5;">
              <span style="position: absolute; left: 0; color: var(--text-primary); font-weight: 700;">—</span> ${item}
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  let stackHTML = '';
  if (data.techStack && data.techStack.length > 0) {
    stackHTML = `
      <div style="margin: 20px 0;">
        <h4 style="font-size: 0.8rem; font-weight: 700; margin-bottom: 8px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted);">Skills & Technologies</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">
          ${data.techStack.map(t => `<span class="badge badge-outline">${escapeHTML(t)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  modalContent.innerHTML = `
    <div style="margin-bottom: 16px;">
      <span class="badge" style="margin-bottom: 8px;">PROJECT CASE STUDY</span>
      <h3 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary); margin-bottom: 4px;">${escapeHTML(data.title)}</h3>
      <p style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-muted);">${escapeHTML(data.subtitle)}</p>
    </div>

    ${metricsHTML}

    <div style="margin: 20px 0;">
      <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 8px; font-family: var(--font-mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-primary);">Overview</h4>
      <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.7;">${escapeHTML(data.overview)}</p>
    </div>

    ${archHTML}
    ${stackHTML}

    <div style="padding: 14px 18px; background-color: var(--bg-secondary); border: 1px dashed var(--border-medium); border-radius: var(--radius-sm); margin-top: 24px; font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">
      💡 ${escapeHTML(data.liveDemoMsg)}
    </div>
  `;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function initProjectModals() {
  const modalOverlay = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const openModalBtns = document.querySelectorAll('[data-project-id]');

  if (!modalOverlay) return;

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-project-id');
      openCaseStudyModal(id);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

/* ==========================================================================
   11b. CERTIFICATE LIGHTBOX MODAL HANDLER
   ========================================================================== */
function openCertificateLightbox(certOrId) {
  const modal = document.getElementById('certLightboxModal');
  if (!modal) return;

  let cert = certOrId;
  if (typeof certOrId === 'string') {
    const certs = (currentPortfolioData && currentPortfolioData.certifications) || defaultPortfolioData.certifications;
    cert = certs.find(item => item.id === certOrId) || defaultPortfolioData.certifications.find(item => item.id === certOrId);
  }
  if (!cert) return;

  // Fallback defaults if any property is missing
  const defCert = defaultPortfolioData.certifications.find(d => d.id === cert.id) || {};
  const finalTitle = cert.title || defCert.title || 'Certificate';
  const finalIssuer = cert.issuer || defCert.issuer || '';
  const finalDate = cert.date || defCert.date || '';
  const finalImage = cert.image || defCert.image || 'assets/certifications/generative_ai_digitalshakha.jpg';
  const finalRegNo = cert.regNo || defCert.regNo || '✓ Verified Credential';

  const titleEl = document.getElementById('certModalTitle');
  const issuerEl = document.getElementById('certModalIssuer');
  const dateEl = document.getElementById('certModalDate');
  const imgEl = document.getElementById('certModalImg');
  const downloadLink = document.getElementById('certDownloadBtn');
  const regNoEl = document.getElementById('certModalRegNo');

  if (titleEl) titleEl.textContent = finalTitle;
  if (issuerEl) issuerEl.textContent = finalIssuer;
  if (dateEl) dateEl.textContent = finalDate;
  if (imgEl) {
    imgEl.src = finalImage;
    imgEl.alt = `${finalTitle} — ${finalIssuer}`;
  }
  if (downloadLink) {
    downloadLink.href = finalImage;
    const safeTitle = finalTitle.toLowerCase().replace(/[^a-z0-9]/g, '_');
    downloadLink.download = `prakash_kumar_singh_${safeTitle}.png`;
  }
  if (regNoEl) {
    regNoEl.textContent = finalRegNo;
  }

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function initCertificateLightbox() {
  const modal = document.getElementById('certLightboxModal');
  const closeBtn = document.getElementById('closeCertModalBtn');

  // Robust global event delegation for all certificate triggers (cards, buttons, thumbnails)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-cert-id]');
    if (!trigger) return;
    
    // Ignore clicks inside the open lightbox modal controls
    if (trigger.closest('#certLightboxModal')) return;

    e.preventDefault();
    const cid = trigger.getAttribute('data-cert-id');
    if (cid) {
      openCertificateLightbox(cid);
    }
  });

  if (!modal) return;

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   12. RESUME MODAL & PRINT HANDLER
   ========================================================================== */
function initResumeModal() {
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtns = document.querySelectorAll('.open-resume-btn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  if (!resumeModal) return;

  function openResume() {
    resumeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResume();
    });
  });

  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResume();
  });

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   13. CONTACT FORM VALIDATION & TRANSMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  const msgInput = document.getElementById('contactMsg');
  const charCount = document.getElementById('contactMsgCount');
  const statusAlert = document.getElementById('formStatusAlert');

  if (msgInput && charCount) {
    msgInput.addEventListener('input', () => {
      const len = msgInput.value.length;
      charCount.textContent = `${len}/500`;
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = msgInput.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      if (statusAlert) {
        statusAlert.className = 'form-status-alert success';
        statusAlert.innerHTML = `✓ Thank you, <strong>${escapeHTML(name)}</strong>! Your message has been received. Prakash will get back to you shortly at <em>${escapeHTML(email)}</em>.`;
      }

      showToast('✓ Message transmitted successfully!');
      form.reset();
      if (charCount) charCount.textContent = '0/500';

      setTimeout(() => {
        if (statusAlert) statusAlert.style.display = 'none';
      }, 7000);
    });
  }
}

/* ==========================================================================
   14. COPY TO CLIPBOARD BUTTONS
   ========================================================================== */
function initCopyButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;

    const textToCopy = btn.getAttribute('data-copy');
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = btn.textContent;
      btn.textContent = 'COPIED!';
      showToast(`Copied to clipboard: ${textToCopy}`);
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2000);
    }).catch(() => {
      showToast('Failed to copy to clipboard.');
    });
  });
}

/* ==========================================================================
   15. KEYBOARD SHORTCUTS & TOAST UTILITY
   ========================================================================== */
function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    // Secret Dashboard Trigger: Ctrl+Shift+D or Alt+D
    if ((e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) || (e.altKey && (e.key === 'd' || e.key === 'D'))) {
      e.preventDefault();
      triggerAdminAccess();
      return;
    }

    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    if (e.key === 't' || e.key === 'T') {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      showToast(`Switched to ${(currentTheme === 'dark' ? 'LIGHT' : 'DARK')} theme`);
    }

    if (e.key === 'Escape') {
      const activeModals = document.querySelectorAll('.modal-overlay.active');
      activeModals.forEach(m => m.classList.remove('active'));
      document.body.style.overflow = '';
    }
  });

  // Triple Click on Brand Badge as a Secret Door
  let badgeClickCount = 0;
  let badgeClickTimer = null;
  const brandBadge = document.querySelector('.brand-badge');
  if (brandBadge) {
    brandBadge.addEventListener('click', (e) => {
      badgeClickCount++;
      clearTimeout(badgeClickTimer);
      if (badgeClickCount >= 3) {
        badgeClickCount = 0;
        triggerAdminAccess();
      } else {
        badgeClickTimer = setTimeout(() => { badgeClickCount = 0; }, 800);
      }
    });
  }

  // Check URL parameters for direct dashboard access
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('admin') === 'true' || urlParams.get('dashboard') === '1') {
    setTimeout(() => { triggerAdminAccess(); }, 400);
  }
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

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  const p = document.createElement('p');
  p.textContent = String(str);
  return p.innerHTML;
}

/* ==========================================================================
   16. ADMIN CMS STUDIO ACCESS (Redirects to Standalone Studio)
   ========================================================================== */
function triggerAdminAccess() {
  window.location.href = 'studio.html';
}

function openAdminDashboard() {
  window.location.href = 'studio.html';
}

