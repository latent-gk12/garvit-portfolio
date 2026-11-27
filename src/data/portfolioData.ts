import { Project, Education, Certification, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: 'Garvit Sharma',
  role: 'Aspiring AI/ML Engineer',
  tagline: 'Architecting Intelligent Systems from Data to Deployment',
  headline: 'Transforming complex data into predictive machine intelligence with mathematical rigor and clean Python engineering.',
  location: 'Meerut, Uttar Pradesh, India',
  phone: '+91-9410248773',
  email: 'GarvitSharma1199@gmail.com',
  github: 'https://github.com/latent-gk12',
  githubUsername: 'latent-gk12',
  linkedin: 'https://linkedin.com/in/garvit-sharma',
  linkedinUsername: 'garvit-sharma',
  availabilityStatus: 'Open for AI/ML Engineering & Data Science Opportunities',
  bio: [
    "I am an Aspiring AI/ML Engineer pursuing a Bachelor of Technology in Computer Science & Engineering with a specialization in Artificial Intelligence and Machine Learning at MIET Meerut.",
    "My engineering focus bridges theoretical machine learning fundamentals with applied software architecture. I specialize in building end-to-end ML workflows—from exploratory data analysis and feature engineering to model evaluation and deployment using Scikit-learn, Pandas, and Flask/Streamlit.",
    "With a strong foundation in analytical thinking, problem-solving, and a keen interest in Generative AI architectures, I continuously push the boundaries of modern AI tools to solve real-world problems with technical rigor."
  ],
  stats: [
    { label: 'Academic Standing', value: '7.7 CGPA', sub: 'MIET Meerut (B.Tech AI/ML)' },
    { label: 'High School Honors', value: '2x Topper', sub: '89.8% (XII) & 90.1% (X)' },
    { label: 'Industry Certifications', value: '7 Credentials', sub: 'AWS, Google, MeitY-NASSCOM, TCS' },
    { label: 'Core Projects', value: '3 Shipped', sub: 'End-to-End ML & Python' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction System',
    subtitle: 'End-to-end machine learning regression pipeline with exploratory data analysis & performance metrics',
    category: 'Machine Learning',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Regression', 'EDA'],
    description: 'A complete predictive modeling engine that forecasts real estate valuations from multidimensional structural and geographical datasets.',
    problemStatement: 'Real estate pricing exhibits non-linear dependencies across square footage, location demographics, structural amenities, and market trends, making heuristic valuation prone to high error margins.',
    solution: 'Constructed an end-to-end ML pipeline featuring robust data preprocessing, outlier removal, missing value imputation, multi-collinearity checks, and cross-validated regression algorithms.',
    architectureDetails: [
      'Comprehensive Data Hygiene: Automated pipeline for missing value detection, skewed feature log-transformation, and z-score outlier filtering.',
      'Feature Engineering: Extracted composite indices, normalized continuous variables, and applied one-hot encoding on categorical attributes.',
      'Model Evaluation: Rigorous quantitative testing using Coefficient of Determination (R²), Mean Absolute Error (MAE), and Root Mean Squared Error (RMSE).',
      'Data Visualization: Generated residual plots, feature correlation heatmaps, and regression curve fits using Matplotlib.'
    ],
    metrics: [
      { label: 'Target Objective', value: 'Continuous Valuation', detail: 'Regression pipeline' },
      { label: 'Evaluation Metrics', value: 'R², MAE, RMSE', detail: 'Residual validation' },
      { label: 'Data Cleaning', value: 'Multivariate EDA', detail: 'Outlier & skew mitigation' }
    ],
    keyFeatures: [
      'Automated feature scaling and skewness transformation pipeline',
      'Comparative evaluation across regression baselines',
      'Interactive evaluation reports with residual error breakdown',
      'Reproducible Jupyter Notebook and modular Scikit-learn script architecture'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Jupyter Notebook'],
    githubUrl: 'https://github.com/latent-gk12',
    interactiveDemoId: 'house-price',
    accentColor: '#00F5A0'
  },
  {
    id: 'movie-recommendation-system',
    title: 'Content-Based Movie Recommendation Engine',
    subtitle: 'Vectorized recommendation pipeline utilizing high-dimensional Cosine Similarity over metadata',
    category: 'Machine Learning',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Cosine Similarity', 'NLP', 'Vector Space'],
    description: 'An intelligent recommendation system that calculates pairwise cosine similarity across processed movie metadata to deliver personalized discovery.',
    problemStatement: 'Content discovery in extensive media catalogs suffers from information overload. Users require contextual similarity recommendations based on thematic nuances rather than crude popularity filters.',
    solution: 'Designed and deployed a content-based filtering pipeline that extracts, normalizes, and vectorizes multi-feature metadata strings (genres, keywords, cast, plot overviews) into an n-dimensional cosine similarity space.',
    architectureDetails: [
      'Metadata Aggregation: Merged multiple metadata vectors into unified descriptive text tokens per film entity.',
      'Text Preprocessing: Tokenization, stop-word elimination, stemming, and vectorization using Scikit-learn.',
      'Similarity Computation: Calculated dense Cosine Similarity matrices to measure geometric angular distance between feature vectors.',
      'Ranking Algorithm: Fast top-K nearest-neighbor ranking engine returning ranked candidates with highest cosine coefficients.'
    ],
    metrics: [
      { label: 'Distance Metric', value: 'Cosine Similarity', detail: 'Angular vector distance' },
      { label: 'Feature Extraction', value: 'Metadata Tokens', detail: 'Multi-attribute synthesis' },
      { label: 'Query Latency', value: '< 15ms', detail: 'Matrix index lookup' }
    ],
    keyFeatures: [
      'Multi-attribute metadata feature fusion (cast, crew, genres, tags)',
      'High-dimensional vector space similarity mapping',
      'Top-K recommendation ranking with similarity confidence scores',
      'Modular Python implementation ready for web deployment with Flask/Streamlit'
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Vector Algebra', 'Jupyter Notebook'],
    githubUrl: 'https://github.com/latent-gk12',
    interactiveDemoId: 'recommender',
    accentColor: '#00D9F5'
  },
  {
    id: 'expense-tracker',
    title: 'Smart Expense Tracker & Financial Manager',
    subtitle: 'Modular Python financial system with category-wise organization and structured file persistence',
    category: 'Software Engineering',
    tags: ['Python', 'Data Structures', 'File I/O', 'Modular Architecture', 'Analytics'],
    description: 'A clean, maintainable Python application developed to log, audit, and analyze daily expenses with automated category breakdown and persistence.',
    problemStatement: 'Personal financial tracking often fails due to complex manual record-keeping, lack of automated categorizations, and fragile local data storage mechanisms.',
    solution: 'Engineered a modular, robust command-and-file tracking system incorporating defensive input validation, atomic file handling for zero data corruption, and aggregated summary reporting.',
    architectureDetails: [
      'Modular Codebase: Strict separation of concerns between business logic, data persistence, and interactive user interfaces.',
      'Category Engine: Hierarchical expense classification allowing aggregated grouping by groceries, utilities, education, and leisure.',
      'Data Persistence: Structured file handling ensuring safe read/write operations without record loss.',
      'Analytical Summaries: Dynamic computation of totals, category percentages, and period-based expenditure insights.'
    ],
    metrics: [
      { label: 'Architecture', value: 'Modular Python', detail: 'Separation of concerns' },
      { label: 'Storage Mechanism', value: 'Structured File I/O', detail: 'Atomic data persistence' },
      { label: 'Validation', value: '100% Type Checked', detail: 'Defensive input handling' }
    ],
    keyFeatures: [
      'Category-wise expense allocation and dynamic budget monitoring',
      'Structured record archiving using resilient Python file-handling routines',
      'Real-time spending aggregate breakdown and terminal reports',
      'Scalable foundations ready for SQL or NoSQL database migration'
    ],
    technologies: ['Python', 'File Handling', 'Data Structures', 'Modular Design'],
    githubUrl: 'https://github.com/latent-gk12',
    accentColor: '#8B5CF6'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Machine Learning & Data Science',
    description: 'Core statistical modeling, feature engineering, and predictive algorithms',
    skills: [
      { name: 'ML Fundamentals', level: 'Core', focus: 'Supervised & Unsupervised Learning theory' },
      { name: 'Data Preprocessing', level: 'Core', focus: 'Cleaning, Imputation, Scaling & Normalization' },
      { name: 'Regression & Classification', level: 'Core', focus: 'Linear, Logistic, Ridge, Decision Trees' },
      { name: 'Feature Engineering', level: 'Core', focus: 'Dimensionality handling, encoding, extraction' },
      { name: 'Model Evaluation', level: 'Core', focus: 'R², MAE, RMSE, Confusion Matrix, Cross-Validation' },
      { name: 'Exploratory Data Analysis (EDA)', level: 'Advanced', focus: 'Distribution analysis, correlation, outliers' }
    ]
  },
  {
    category: 'Libraries & Frameworks',
    description: 'Data manipulation, mathematical computation, ML tooling, and deployment frameworks',
    skills: [
      { name: 'NumPy', level: 'Core', focus: 'Multidimensional array operations & matrix math' },
      { name: 'Pandas', level: 'Advanced', focus: 'Dataframe manipulation, grouping, aggregations' },
      { name: 'Scikit-learn', level: 'Advanced', focus: 'Model pipelines, transformers, estimators' },
      { name: 'Matplotlib', level: 'Core', focus: 'Statistical plotting & custom visual styling' },
      { name: 'Seaborn', level: 'Core', focus: 'Statistical data visualization & heatmaps' },
      { name: 'Streamlit', level: 'Practitioner', focus: 'Rapid prototyping & interactive ML web apps' },
      { name: 'Flask', level: 'Practitioner', focus: 'REST API endpoints for ML model serving' }
    ]
  },
  {
    category: 'Programming Languages',
    description: 'Primary computational languages for algorithm implementation and software architecture',
    skills: [
      { name: 'Python', level: 'Advanced', focus: 'Core, OOP, Functional, File I/O, Data Science stack' },
      { name: 'Java', level: 'Core', focus: 'Object-Oriented Programming, Core APIs, Data Structures' }
    ]
  },
  {
    category: 'Developer Tools & Workspaces',
    description: 'Productivity environments, code editors, and data analysis software',
    skills: [
      { name: 'VS Code', level: 'Core', focus: 'Primary development IDE, debugging, extensions' },
      { name: 'Jupyter Notebook', level: 'Advanced', focus: 'Interactive experimentation, EDA, prototyping' },
      { name: 'Power BI', level: 'Practitioner', focus: 'Business intelligence dashboards & data reporting' },
      { name: 'MS Excel', level: 'Core', focus: 'Spreadsheets, formulas, pivot tables, quick analysis' },
      { name: 'MS PowerPoint & Word', level: 'Core', focus: 'Technical documentation & executive presentation' }
    ]
  },
  {
    category: 'AI Tools & Generative Ecosystem',
    description: 'Applied AI acceleration, prompt engineering, and generative productivity platforms',
    skills: [
      { name: 'ChatGPT', level: 'Advanced', focus: 'Code analysis, synthesis, architectural exploration' },
      { name: 'Claude', level: 'Advanced', focus: 'Technical reasoning, documentation, deep reasoning' },
      { name: 'NotebookLM', level: 'Core', focus: 'Grounded source synthesis & research analysis' },
      { name: 'Gamma AI', level: 'Core', focus: 'AI-assisted visual document and presentation generation' }
    ]
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    institution: 'Meerut Institute of Engineering and Technology (MIET)',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Engineering (AI/ML)',
    period: 'Expected Graduation: 2028',
    grade: 'CGPA: 7.7 / 10',
    location: 'Meerut, Uttar Pradesh, India',
    highlight: 'Specialization in Artificial Intelligence & Machine Learning',
    details: [
      'Rigorous academic coursework encompassing Data Structures, Discrete Mathematics, AI Foundations, Machine Learning, and Database Management Systems.',
      'Active focus on end-to-end practical project development utilizing Python data science ecosystems.',
      'Participating in developer events, AI hackathons, and technical symposiums.'
    ]
  },
  {
    institution: 'Netaji Subhash Inter College',
    degree: 'Senior Secondary (Class XII)',
    field: 'UP Board',
    period: 'Completed: 2023',
    grade: '89.8%',
    location: 'Uttar Pradesh, India',
    highlight: '🏆 School Topper',
    details: [
      'Ranked #1 in the institution with an outstanding academic record of 89.8%.',
      'Excellence in Mathematics, Physics, and foundational computing sciences.'
    ]
  },
  {
    institution: 'Netaji Subhash Inter College',
    degree: 'Secondary (Class X)',
    field: 'UP Board',
    period: 'Completed: 2021',
    grade: '90.1%',
    location: 'Uttar Pradesh, India',
    highlight: '🏆 School Topper',
    details: [
      'Awarded School Topper distinction with 90.1% aggregate score.',
      'Demonstrated consistent academic leadership, quantitative aptitude, and discipline.'
    ]
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'aws-genai',
    title: 'Introduction to Generative AI',
    issuer: 'AWS Educate',
    date: '2026',
    category: 'GenAI & LLMs',
    verificationBadge: 'AWS Certified Foundation',
    description: 'Foundational concepts of Generative AI, transformer architectures, foundation models, and AWS cloud AI deployment patterns.',
    skillsGained: ['Generative AI Concepts', 'Foundation Models', 'Prompt Design', 'Cloud AI']
  },
  {
    id: 'google-ambassador',
    title: 'Google Student Ambassador Program — Pitch Night Edition',
    issuer: 'Google',
    date: '2026',
    category: 'Leadership & Professional',
    verificationBadge: 'Google Participation Certificate',
    description: 'Selected participant in Google’s Pitch Night edition, focusing on technology evangelism, product ideation, and collaborative engineering pitch strategy.',
    skillsGained: ['Technical Pitching', 'Product Ideation', 'Leadership', 'Tech Evangelism']
  },
  {
    id: 'meity-eda',
    title: 'Exploratory Data Analysis',
    issuer: 'FutureSkills Prime (MeitY–NASSCOM)',
    date: 'July 2026',
    category: 'Data Analysis',
    verificationBadge: 'Government of India / NASSCOM Certified',
    description: 'Govt. recognized qualification covering comprehensive statistical exploratory data analysis, multivariate correlation, data wrangling, and visual discovery.',
    skillsGained: ['Exploratory Data Analysis', 'Statistical Inference', 'Data Cleaning', 'Feature Correlation']
  },
  {
    id: 'genai-mastermind',
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    date: '2026',
    category: 'GenAI & LLMs',
    verificationBadge: 'Outskill Mastermind',
    description: 'Practical training on cutting-edge Generative AI workflows, multi-agent frameworks, LLM integrations, and modern developer tooling.',
    skillsGained: ['Generative AI Systems', 'Workflow Automation', 'AI Tooling', 'LLM Architectures']
  },
  {
    id: 'ml-tutedude',
    title: 'Machine Learning',
    issuer: 'Tutedude',
    date: 'June 2026',
    category: 'Machine Learning',
    verificationBadge: 'Tutedude Verified',
    description: 'In-depth program covering classical ML algorithms, regression, classification, clustering, model evaluation metrics, and hyperparameter tuning.',
    skillsGained: ['Supervised Learning', 'Model Evaluation', 'Scikit-learn', 'Algorithm Tuning']
  },
  {
    id: 'tcs-presentation',
    title: 'Presentation Skills',
    issuer: 'TCS iON (Tata Consultancy Services)',
    date: 'July 2026',
    category: 'Leadership & Professional',
    verificationBadge: 'TCS iON Certified',
    description: 'Professional executive presentation mastery, technical storytelling, audience engagement, and structured communication from industry leaders at TCS.',
    skillsGained: ['Technical Communication', 'Executive Presentation', 'Storytelling', 'Audience Calibration']
  },
  {
    id: 'be10x-chatgpt',
    title: 'AI Tools & ChatGPT Workshop',
    issuer: 'be10x',
    date: 'June 2026',
    category: 'GenAI & LLMs',
    verificationBadge: 'be10x Certified',
    description: 'Hands-on optimization of developer productivity using state-of-the-art AI systems, prompt engineering, and automated workflow pipelines.',
    skillsGained: ['AI Productivity', 'Prompt Engineering', 'Workflow Automation']
  }
];

export const SOFT_SKILLS = [
  'Problem Solving',
  'Analytical Thinking',
  'Critical Thinking',
  'Communication',
  'Teamwork',
  'Adaptability',
  'Time Management',
  'Continuous Learning',
  'Leadership',
  'Presentation Skills'
];

export const LANGUAGES = [
  { language: 'English', proficiency: 'Professional Working Proficiency' },
  { language: 'Hindi', proficiency: 'Native / Bilingual Proficiency' }
];
