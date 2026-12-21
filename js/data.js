/* ==========================================================================
   DATA — Single Source of Truth (Verified Content Only)
   Update optional contact/repo links right here; zero fake placeholders.
   ========================================================================== */

export const PROFILE = {
  name: 'Ankur Kumar',
  monogram: 'AK',
  edition: 'ATLAS ED. 2026',
  institution: 'Vellore Institute of Technology, Vellore',
  degree: 'B.Tech — Electrical & Computer Science Engineering',
  cgpa: '9.15 / 10',
  graduation: 'July 2028 (expected)',
  classXII: '90%',
  classX: '96%',
  links: {
    github: 'https://github.com/Ankur-20-dev-ops',
    githubHandle: 'Ankur-20-dev-ops',
    // Set these once ready to publish:
    email: 'ankurmegha123@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ankur-kumar-2b7390318',
    davinciUpstream: 'https://github.com/aaravbangsmetal/daVinci',
    davinciFork: 'https://github.com/Ankur-20-dev-ops/daVinci',
  },
};

export const CHAPTERS = [
  { id: 'entry', code: '00', label: 'The Entry' },
  { id: 'person', code: '01', label: 'The Person' },
  { id: 'research', code: '02', label: 'Research Lab' },
  { id: 'builds', code: '03', label: 'The Builds' },
  { id: 'atlas', code: '04', label: 'Technical Atlas' },
  { id: 'journey', code: '05', label: 'The Journey' },
  { id: 'transmission', code: '06', label: 'Transmission' },
];

/* Interactive 6-stage RAG pipeline for NeuralDoc */
export const RAG_STAGES = [
  {
    id: 'ingest',
    num: '01',
    name: 'Ingest',
    tool: 'PDF Processing',
    title: 'Document Ingestion & Parsing',
    desc: 'Source PDFs are loaded and parsed into structured text units so downstream retrieval stays traceable to document content rather than ungrounded model memory.',
    meta: 'Input: Local PDF files · Traceable source text',
  },
  {
    id: 'chunk',
    num: '02',
    name: 'Chunk',
    tool: 'LangChain Splitters',
    title: 'Context-Preserving Chunking',
    desc: 'Parsed text is divided into overlapping chunks sized for semantic retrieval so passages retain enough surrounding context to answer specific questions cleanly.',
    meta: 'Focus: Balance granularity vs. context retention',
  },
  {
    id: 'embed',
    num: '03',
    name: 'Embed',
    tool: 'Sentence-Transformers',
    title: 'Local Vector Embeddings',
    desc: 'Each chunk is converted into a dense vector representation locally using Sentence-Transformers — avoiding external embedding calls during indexing.',
    meta: 'Execution: Local embedding generation',
  },
  {
    id: 'retrieve',
    num: '04',
    name: 'Retrieve',
    tool: 'ChromaDB',
    title: 'Grounded Vector Retrieval',
    desc: 'User queries are embedded into the same space and matched against stored vectors inside ChromaDB to pull the most relevant supporting excerpts.',
    meta: 'Store: ChromaDB local vector index',
  },
  {
    id: 'validate',
    num: '05',
    name: 'Validate',
    tool: 'Groq API · Multi-Model',
    title: 'Generation & Output Validation',
    desc: 'Retrieved evidence conditions streaming LLM responses via Groq API, supporting multi-model comparison and explicit verification against retrieved chunks.',
    meta: 'Capabilities: Streaming · Multi-model compare',
  },
  {
    id: 'verdict',
    num: '06',
    name: 'Verdict',
    tool: 'Streamlit · PDF Export',
    title: 'Grounded / Not Grounded Verdict',
    desc: 'Rather than silently returning plausible text, the interface surfaces a Grounded / Not Grounded verdict, confidence score, and exportable PDF report.',
    meta: 'Output: Verdict + confidence + PDF export',
  },
];

/* Verified Technical Atlas Knowledge Graph (zero fake percentage bars) */
export const ATLAS_NODES = [
  // Domain Nodes (left / outer ring)
  {
    id: 'd-aiml',
    type: 'domain',
    label: 'AI / ML',
    sub: 'Domain',
    x: 190, y: 120,
    skills: ['Supervised Learning', 'Classification', 'Regression', 'Feature Engineering', 'EDA', 'Model Interpretability'],
    note: 'Core modeling discipline connecting tabular ML experimentation, geospatial segmentation, and empirical evaluation.',
  },
  {
    id: 'd-dl',
    type: 'domain',
    label: 'Deep Learning',
    sub: 'Domain',
    x: 145, y: 265,
    skills: ['U-Net Segmentation (planned)', 'PyTorch (planned)', 'CUDA acceleration (planned)', 'Multi-modal learning'],
    note: 'Applied primarily toward pixel-wise satellite flood segmentation and sensor-comparison experiments.',
  },
  {
    id: 'd-llm',
    type: 'domain',
    label: 'LLMs & RAG',
    sub: 'Domain',
    x: 345, y: 78,
    skills: ['RAG Pipelines', 'LLMs', 'LangChain', 'Sentence-Transformers', 'Output Validation', 'Multi-Model Comparison'],
    note: 'Focused on grounded generation where answers are checked back against retrieved evidence.',
  },
  {
    id: 'd-vectordb',
    type: 'domain',
    label: 'Vector DBs',
    sub: 'Domain',
    x: 520, y: 105,
    skills: ['Qdrant', 'ChromaDB', 'FAISS', 'Filtered ANN Search', 'HNSW Parameters', 'Metadata Selectivity'],
    note: 'Spans both application-level retrieval (NeuralDoc) and systems-level query optimization research.',
  },
  {
    id: 'd-mlops',
    type: 'domain',
    label: 'Data & MLOps',
    sub: 'Domain',
    x: 615, y: 255,
    skills: ['Data Pipeline Design', 'Data Quality Checks', 'Batch Pipelines', 'Modular ML Workflows', 'Reproducibility', 'Docker', 'Git / GitHub'],
    note: 'Emphasis on reproducible preprocessing, controlled experiment tracking, and honest validation boundaries.',
  },
  {
    id: 'd-systems',
    type: 'domain',
    label: 'Systems / Code',
    sub: 'Languages',
    x: 470, y: 372,
    skills: ['Python', 'C / C++', 'SQL', 'PL/SQL', 'MongoDB / NoSQL', 'Zig (daVinci)', 'Swift / AppKit (daVinci)'],
    note: 'Low-level curiosity reinforced through navigating multi-language open-source systems codebases.',
  },
  {
    id: 'd-foundations',
    type: 'domain',
    label: 'Foundations',
    sub: 'Core CS & Math',
    x: 245, y: 378,
    skills: ['Probability & Statistics', 'Linear Algebra', 'Differential Equations', 'DSA', 'Operating Systems', 'DBMS'],
    note: 'Mathematical and computer-science grounding behind routing costs, embeddings, optimization, and inference.',
  },

  // Project & Program Nodes (inner constellation)
  {
    id: 'p-flood',
    type: 'project',
    label: 'Flood Intel',
    sub: 'Research R-01',
    dossier: 'flood-intelligence',
    x: 295, y: 222,
    skills: ['Sentinel-1 SAR', 'Sentinel-2 Optical', 'Rasterio / GDAL', 'GeoPandas', 'NetworkX', 'U-Net (planned)'],
    note: 'Independent Phase 1 research project connecting multi-temporal satellite data to risk-aware emergency accessibility.',
  },
  {
    id: 'p-vectordb',
    type: 'project',
    label: 'Vector DB Opt',
    sub: 'Research R-02',
    dossier: 'vector-db',
    x: 485, y: 215,
    skills: ['Qdrant', 'FAISS', 'Python', 'NumPy', 'Pandas', 'Docker'],
    note: 'Faculty-guided college research: how metadata-distribution drift affects filtered ANN search when vectors stay fixed.',
  },
  {
    id: 'p-neuraldoc',
    type: 'project',
    label: 'NeuralDoc',
    sub: 'Build B-01',
    dossier: 'neuraldoc',
    x: 412, y: 152,
    skills: ['LangChain', 'ChromaDB', 'Groq API', 'Sentence-Transformers', 'Streamlit'],
    note: 'Knowledge-grounded RAG assistant with explicit Grounded / Not Grounded verdicts and PDF export.',
  },
  {
    id: 'p-stroke',
    type: 'project',
    label: 'Stroke Risk',
    sub: 'Build B-02',
    dossier: 'stroke-risk',
    x: 225, y: 295,
    skills: ['Scikit-learn', 'Pandas', 'Matplotlib', 'GridSearchCV', 'Logistic Regression', 'Random Forest'],
    note: 'Experimental ML classification study reaching 87%+ ROC-AUC with non-clinical interpretation boundaries.',
  },
  {
    id: 'p-davinci',
    type: 'project',
    label: 'daVinci OSS',
    sub: 'Open Source',
    dossier: 'davinci',
    x: 398, y: 312,
    skills: ['Zig', 'Swift', 'AppKit', 'Regression Testing', 'Design Tokens', 'Git Upstream Workflow'],
    note: 'Open-source contributions covering terminal cell palette preservation (#379) and UI token refactoring (#436).',
  },
  {
    id: 'p-isl',
    type: 'project',
    label: 'India Space Lab',
    sub: 'Upcoming 2027',
    dossier: null,
    x: 565, y: 332,
    skills: ['Remote Sensing & GIS', 'Disaster Management', 'Artificial Intelligence', 'Drones', 'CanSat / CubeSat', 'Rocketry'],
    note: 'Accepted winter internship.',
  },
];

export const ATLAS_EDGES = [
  ['d-aiml', 'p-flood'],
  ['d-aiml', 'p-stroke'],
  ['d-aiml', 'p-isl'],
  ['d-dl', 'p-flood'],
  ['d-dl', 'p-stroke'],
  ['d-llm', 'p-neuraldoc'],
  ['d-llm', 'p-vectordb'],
  ['d-vectordb', 'p-vectordb'],
  ['d-vectordb', 'p-neuraldoc'],
  ['d-mlops', 'p-flood'],
  ['d-mlops', 'p-vectordb'],
  ['d-mlops', 'p-neuraldoc'],
  ['d-mlops', 'p-stroke'],
  ['d-systems', 'p-davinci'],
  ['d-systems', 'p-vectordb'],
  ['d-systems', 'p-isl'],
  ['d-foundations', 'p-flood'],
  ['d-foundations', 'p-vectordb'],
  ['d-foundations', 'p-stroke'],
  ['d-foundations', 'p-davinci'],
  ['p-flood', 'p-isl'],
  ['p-neuraldoc', 'p-vectordb'],
];

/* Full-Screen Dossier Case Studies (Strictly README-Grounded) */
export const DOSSIERS = {
  'flood-intelligence': {
    code: 'DOSSIER · R-01',
    status: 'Phase 1 — Research & Preparation',
    statusTone: 'is-signal',
    title: 'Multi-Temporal Multi-Sensor Flood Intelligence & Risk-Aware Emergency Accessibility',
    subtitle: 'Independent geospatial AI/ML research prototype',
    summary:
      'Connecting multi-date Sentinel-1 SAR and Sentinel-2 optical observations to asset exposure estimates, graph-based emergency routing, and explicit uncertainty and data-freshness reporting.',
    affiliationNote:
      'Independently developed software-focused research project. Not commissioned, endorsed, or conducted by ISRO or DRDO.',
    meta: [
      ['Classification', 'Independent Personal Research Project'],
      ['Project Period', '14 Dec 2026 – 4 Apr 2027 (planned 16-week schedule)'],
      ['Current Stage', 'Phase 1 — Research, problem definition & dataset review'],
      ['Prototype Scope', 'Research decision-support tool — not operational dispatch'],
    ],
    sections: [
      {
        heading: '01 / Problem Statement',
        paragraphs: [
          'A binary flood mask tells you whether a pixel looked inundated once — not how an event evolves, which infrastructure is exposed, how stale or cloud-obscured the imagery is, or which road corridors carry lower mapped hazard exposure.',
          'The core challenge is linking changing, imperfect satellite observations (SAR vs. optical differences, cloud cover, acquisition gaps) to uncertainty-aware, geographically meaningful accessibility assessments.',
        ],
      },
      {
        heading: '02 / Proposed System Workflow',
        ascii: `Sentinel-1 (SAR) + Sentinel-2 (Optical) + OSM + Elevation
                          │
            Geospatial Preprocessing & Quality Checks
                          │
             Flood Segmentation (U-Net baseline)
                          │
       Multi-Temporal Change  ·  Sensor Comparison / Fusion
                          │
     ┌────────────────────┴────────────────────┐
     ▼                                         ▼
Exposure Overlay                     Road-Graph Builder
(Buildings, Roads, Agri)       C(e) = L(e) + λ · H(e)
     └────────────────────┬────────────────────┘
                          ▼
         Uncertainty & Data-Freshness Assessment
                          ▼
          FastAPI Backend → React + Leaflet UI
                          ▼
            Human Review & Field Verification`,
      },
      {
        heading: '03 / Candidate Data Sources (Selection Pending Verification)',
        table: [
          ['Sentinel-1 SAR', 'Primary radar source capable of observing floods beneath most cloud cover'],
          ['Sentinel-2 Optical', 'Multispectral context and complementary water/spectral evidence when cloud-free'],
          ['Sen1Floods11', 'Candidate SAR flood segmentation benchmark (cloudtostreet/Sen1Floods11)'],
          ['SEN12MS / CR-TS', 'Candidate multi-modal & multi-temporal Sentinel-1/2 research datasets'],
          ['OpenStreetMap + DEM', 'Road networks, buildings, land context, and supporting elevation layers'],
        ],
      },
      {
        heading: '04 / Planned Technology Stack (Not Yet Shipped)',
        tags: [
          'Python', 'PyTorch (CUDA)', 'Rasterio', 'GDAL', 'GeoPandas', 'Shapely',
          'PyProj', 'NetworkX', 'FastAPI', 'PostgreSQL / PostGIS', 'React', 'Leaflet',
          'Jupyter', 'Git / GitHub',
        ],
        paragraphs: [
          'All components above are planned prototype layers staged so the preprocessing and segmentation pipeline is validated before API and UI integration. Task-aware compression and restoration are optional future extensions, not v1 requirements.',
        ],
      },
      {
        heading: '05 / Evaluation Plan & Responsible Use',
        table: [
          ['Segmentation', 'IoU, Dice, Precision, Recall, F1 — accounting for class imbalance and geographic split'],
          ['Temporal / Sensor', 'Consistency with reference observations, sensor disagreement, justified fusion gain'],
          ['Accessibility', 'Hazard overlap, detour length vs. distance-only baseline, sensitivity to λ'],
          ['Safety Boundary', 'Outputs are relative hazard estimates only — never guaranteed safe routes; require local authority / field verification'],
        ],
      },
    ],
    links: [
      { label: 'Sen1Floods11 Dataset', href: 'https://github.com/cloudtostreet/Sen1Floods11' },
      { label: 'SEN12MS Dataset', href: 'https://github.com/schmitt-muc/SEN12MS' },
      { label: 'SEN12MS-CR-TS Dataset', href: 'https://github.com/PatrickTUM/SEN12MS-CR-TS' },
    ],
  },

  'vector-db': {
    code: 'DOSSIER · R-02',
    status: 'Research & Evaluation In Progress',
    statusTone: 'is-telemetry',
    title: 'Drift-Aware Adaptive Query Optimization for Filtered ANN Search',
    subtitle: '“When Filters Change but Vectors Don’t” · Faculty-guided college research',
    summary:
      'Investigating whether changes in metadata distribution — even when vector embeddings and global filter selectivity stay approximately constant — degrade filtered ANN execution, and whether adaptive local statistics help without rebuilding the vector index.',
    affiliationNote:
      'No experimental benchmark results or performance improvements are claimed yet. All targets below are hypotheses to be measured and verified.',
    meta: [
      ['Classification', 'College Research Project (with faculty guidance)'],
      ['Current Stage', 'Literature review, hypothesis formalization & experiment setup'],
      ['Primary Engine', 'Qdrant (fixed embeddings, controlled metadata drift)'],
      ['Integrity Principle', 'Measure first, analyze carefully, only then claim improvement'],
    ],
    sections: [
      {
        heading: '01 / Core Distinction',
        paragraphs: [
          'Suppose 20% of records in a collection satisfy a metadata filter. Initially those records may sit uniformly across the vector space. Later, metadata values are reassigned so those exact same 20% cluster in specific regions.',
          'Global selectivity stays 20% and vectors never change — yet local distribution inside the ANN search space changes drastically. A planner relying solely on global selectivity can pick a suboptimal execution strategy.',
        ],
      },
      {
        heading: '02 / Research Questions (RQ1–RQ5)',
        table: [
          ['RQ1 — Drift', 'Can metadata redistribution degrade filtered ANN performance when vectors and global selectivity remain constant?'],
          ['RQ2 — Global Limits', 'Does a planner relying on global selectivity miss meaningful local distribution changes?'],
          ['RQ3 — Adaptation', 'Can refreshed local statistics or adaptive execution recover query performance under drift?'],
          ['RQ4 — Index Integrity', 'Can execution adapt without rebuilding the underlying vector index?'],
          ['RQ5 — Trade-offs', 'How do recall, latency, throughput, memory, and maintenance overhead balance out?'],
        ],
      },
      {
        heading: '03 / Planned Datasets & Comparison Strategies',
        table: [
          ['H&M Clothes', '~105,100 vectors — product-oriented retrieval with metadata filtering'],
          ['arXiv Titles', '~2.1M records/vectors — larger-scale scholarly title retrieval'],
          ['Baselines & Methods', 'Default Qdrant · ACORN · Fixed High HNSW budgets · Global-selectivity planning · Periodic local stats refresh · Exact maintenance'],
        ],
      },
      {
        heading: '04 / Metrics & Provisional Targets (NOT Results)',
        table: [
          ['Measured Metrics', 'Recall@10, P50 / P95 / P99 latency, QPS, memory, update cost, planning cost, stats maintenance cost'],
          ['Recall Target', 'Aim for ≥ 95% Recall@10 (provisional target, not measured)'],
          ['Latency Target', 'Explore whether ~15–30% lower P95 latency is achievable vs. selected baseline (provisional target, not measured)'],
        ],
      },
      {
        heading: '05 / Confirmed Experimental Stack',
        tags: ['Qdrant', 'Python', 'NumPy', 'FAISS', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Docker'],
      },
    ],
    links: [],
  },

  'neuraldoc': {
    code: 'DOSSIER · B-01',
    status: 'Independent Build',
    statusTone: 'is-ok',
    title: 'NeuralDoc — RAG Knowledge-Grounded LLM Assistant',
    subtitle: 'Document-grounded retrieval, output validation & explicit verdict scoring',
    summary:
      'An end-to-end Retrieval-Augmented Generation application built to prioritize answer verifiability: local embeddings and vector storage paired with streaming Groq LLM responses, multi-model comparison, and a Grounded / Not Grounded verdict.',
    meta: [
      ['Classification', 'Independent Engineering Build'],
      ['Core Goal', 'Reduce ungrounded answers by validating outputs against retrieved context'],
      ['Interface', 'Streamlit app with streaming responses & PDF export'],
      ['Repository Link', 'Public URL pending verification (configure in js/data.js)'],
    ],
    sections: [
      {
        heading: '01 / Verified Feature Set',
        table: [
          ['Document Pipeline', 'PDF ingestion, context-aware document chunking, local Sentence-Transformers embeddings'],
          ['Retrieval Layer', 'ChromaDB vector storage and grounded similarity retrieval via LangChain'],
          ['Generation & Compare', 'Streaming responses via Groq API with multi-model comparison support'],
          ['Verification Output', 'Output validation, Grounded / Not Grounded verdict, confidence scoring, PDF export'],
        ],
      },
      {
        heading: '02 / Architecture Snapshot',
        ascii: `PDF Upload ─▶ Text Extraction ─▶ Chunking ─▶ Local Embeddings
                                                    │
User Query ─▶ Query Embedding ─▶ ChromaDB Retrieval ◄┘
                                        │
                      Context-Grounded Prompt (LangChain)
                                        │
                       Groq API (Streaming / Multi-Model)
                                        │
                   Output Validation + Verdict + Confidence
                                        │
                        Streamlit UI + PDF Export`,
      },
      {
        heading: '03 / Technology Stack',
        tags: ['Python', 'LangChain', 'ChromaDB', 'Groq API', 'Sentence-Transformers', 'Streamlit'],
      },
    ],
    links: [],
  },

  'stroke-risk': {
    code: 'DOSSIER · B-02',
    status: 'Independent Build · Experimental ML',
    statusTone: 'is-ok',
    title: 'Stroke Risk Prediction ML App',
    subtitle: 'Structured preprocessing, EDA, hyperparameter tuning & honest interpretation',
    summary:
      'An experimental machine learning workflow investigating stroke risk indicators from tabular health data, pairing Logistic Regression and Random Forest models tuned via GridSearchCV.',
    affiliationNote:
      'Experimental ML evaluation only. Model metrics and identified risk indicators must not be interpreted as clinical diagnosis, medical advice, or validated clinical conclusions.',
    meta: [
      ['Classification', 'Independent Machine Learning Project'],
      ['Verified Metric', '87%+ ROC-AUC (resume-verified)'],
      ['Tuning', 'GridSearchCV optimization'],
      ['Repository Link', 'Public URL pending verification (configure in js/data.js)'],
    ],
    sections: [
      {
        heading: '01 / Verified Workflow & Findings',
        table: [
          ['Data Preparation', 'Missing-value treatment, outlier handling, and exploratory data analysis (EDA)'],
          ['Modeling', 'Logistic Regression and Random Forest classifiers with GridSearchCV tuning'],
          ['Performance', '87%+ ROC-AUC on experimental evaluation split'],
          ['Interpretability', 'Identified five significant risk indicators within the studied dataset'],
        ],
      },
      {
        heading: '02 / Technology Stack',
        tags: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Logistic Regression', 'Random Forest', 'GridSearchCV'],
      },
      {
        heading: '03 / Interpretation Boundary',
        paragraphs: [
          'Distinguishing statistical correlation in a historical dataset from clinical causality is essential. This project demonstrates disciplined tabular ML engineering and evaluation — never clinical deployment readiness.',
        ],
      },
    ],
    links: [],
  },

  'davinci': {
    code: 'DOSSIER · OSS',
    status: 'Open-Source Contributions · Status Check Pending',
    statusTone: 'is-warn',
    title: 'daVinci — Open-Source Systems & UI Contributions',
    subtitle: 'Terminal rendering (Zig) & macOS UI design tokens (Swift / AppKit)',
    summary:
      'Navigating a multi-language desktop terminal repository (`Swift`, `AppKit`, `Zig`, `Metal`, `WebKit`) from Windows 11 using a disciplined fork/upstream Git workflow — targeting focused fixes, regression tests, and architectural maintainability.',
    affiliationNote:
      'Do not interpret either issue below as merged or passing full CI until confirmed against the live upstream GitHub repository.',
    meta: [
      ['Upstream Repo', 'aaravbangsmetal/daVinci'],
      ['Personal Fork', 'Ankur-20-dev-ops/daVinci'],
      ['Environment', 'Windows 11 · VS Code · Git fork/upstream workflow'],
      ['PR Status', 'Live PR numbers / merge states pending verification'],
    ],
    sections: [
      {
        heading: '01 / Issue #379 — Preserve Palette Colours for Erased Cells',
        table: [
          ['Branch / Commit', 'fix/379-preserve-erased-cell-palette · commit 088273c'],
          ['Commit Message', 'fix(terminal): preserve palette colours for erased cells'],
          ['Files Touched', 'src/terminal/render.zig · src/terminal/render-test.zig'],
          ['Work Performed', 'Preserved palette-based background colours through cell-copying logic + added 256-colour and ANSI regression tests'],
          ['Testing Honesty', 'zig fmt --check passed after formatting. Windows run completed 20/35 steps; 14 failed because macOS-targeted test binaries cannot execute on Windows — full test suite NOT verified passing.'],
        ],
      },
      {
        heading: '02 / Issue #436 — Tokenize Full-Window Status Overlay',
        table: [
          ['Branch', 'refactor/436-tokenize-status-overlay'],
          ['Target File', 'macos/Sources/DaVinciKit/TerminalPane/TerminalStatusOverlay.swift'],
          ['Hardcoded Values Audited', 'Max width: 560 · Offsets: 24, -40, -78 · Detail height: 52 · Min button height: 22'],
          ['Status Note', 'Investigation and design-token refactoring direction documented. Final implementation, tests, and PR status remain to be verified against the live repository.'],
        ],
      },
      {
        heading: '03 / Technologies Encountered',
        tags: ['Zig', 'Swift', 'AppKit', 'Metal', 'WebKit', 'Git / Upstream PR Workflow'],
      },
    ],
    links: [
      { label: 'Upstream: aaravbangsmetal/daVinci', href: 'https://github.com/aaravbangsmetal/daVinci' },
      { label: 'Fork: Ankur-20-dev-ops/daVinci', href: 'https://github.com/Ankur-20-dev-ops/daVinci' },
    ],
  },
};

/* Verified Timeline — Chapter 05 (no internal IDs exposed) */
export const JOURNEY = [
  {
    date: '04 Jan – 17 Feb 2027',
    status: 'Upcoming · Accepted',
    tone: 'is-signal',
    role: 'Winter Internship ',
    org: 'India Space Lab · 45 Days',
    body: 'Accepted into structured technical training modules, expert-led sessions, and project-based learning spanning Advanced Drone Technology, CanSat & CubeSat, Rocketry, Remote Sensing & GIS, Disaster Management, and Artificial Intelligence.',
    note: '',
  },
  {
    date: '2026 · Open Source',
    status: 'Active Investigation',
    tone: 'is-warn',
    role: 'Contributor — daVinci Repository',
    org: 'aaravbangsmetal/daVinci (Zig · Swift · AppKit)',
    body: 'Investigated and worked on #379 (preserving 256-colour and ANSI palette backgrounds for erased terminal cells in Zig, commit 088273c) and #436 (auditing hardcoded SwiftUI/AppKit status-overlay dimensions for design-token migration).',
    note: 'Windows test limitation honestly noted (20/35 steps passed; macOS binaries blocked locally). PR merge status pending live verification.',
    dossier: 'davinci',
  },
  {
    date: '25 May – 24 Jun 2026',
    status: 'Completed · Certified',
    tone: 'is-telemetry',
    role: 'Machine Learning Intern',
    org: 'Navodita Infotech · 1 Month',
    body: 'Machine learning internship focused on foundational applied ML exposure and professional development.',
    note: 'Role and duration verified from offer letter dated 23 May 2026.',
  },
  {
    date: '04 May – 04 Jun 2026',
    status: 'Completed · Certified',
    tone: 'is-ok',
    role: 'Machine Learning Intern',
    org: 'Suvidha Foundation (Suvidha Mahila Mandal) × Code Karo Yaaro · Remote',
    body: 'One-month remote NGO internship in Machine Learning combining domain project work, daily Google Meet team collaboration, and voluntary outreach/fundraising responsibilities.',
    note: 'Verified by Certificate of Completion (verification supported by issuer).',
  },
];
