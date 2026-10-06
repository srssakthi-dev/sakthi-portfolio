export interface TechPoint {
  // The technique or concept, e.g. "Semi-supervised pseudo-labelling".
  technique: string;
  // One sentence on what it did in this project.
  detail: string;
}

export interface StackGroup {
  // Layer name, e.g. "Backend" or "Deep learning".
  label: string;
  items: string[];
}

// Optional long-form write-up shown on the project's own page
// (/projects/<slug>). Every field is optional: the page renders only the
// sections that exist, and always falls back to the card's `bullets` for
// "What I built", so a project with no caseStudy still gets a valid page.
export interface CaseStudy {
  // What problem this tackles and why it matters.
  problem?: string;
  // Your role / ownership, e.g. "Solo project" or "Built the backend".
  role?: string;
  // Prose paragraphs on how it works and the decisions you made.
  approach?: string[];
  // Concrete outcomes: metrics, what shipped, what you measured.
  results?: string[];
  // What you learned or would do differently.
  learnings?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: 'AI / ML' | 'Software Engineering' | 'Creative';
  period: string;
  summary: string;
  bullets: string[];
  tech: string[];
  // Recruiter-facing technical highlights shown on the project's own page.
  technical?: TechPoint[];
  // The stack grouped by layer, shown on the project's own page.
  stack?: StackGroup[];
  thumbLabel: string;
  thumbIcon: string;
  repoUrl: string;
  notebookUrl?: string;
  demoUrl?: string;
  image?: string;
  frame?: 'laptop' | 'terminal';
  fit?: 'cover' | 'contain';
  // Overrides the default 16:9 screen box for this card only, for images
  // whose real proportions are too different to fill without cropping labels.
  frameAspect?: number;
  // Renders a coded pipeline diagram instead of a screenshot image.
  pipeline?: string[];
  // Renders a coded model-comparison card instead of a screenshot image.
  modelComparison?: { name: string; accuracy: number; recall: number }[];
  // Long-form write-up for the project's own page.
  caseStudy?: CaseStudy;
}

const icons = {
  terminal: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8l3 3-3 3"/><path d="M13 14h4"/>',
  browser: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><circle cx="6" cy="5.5" r=".6" fill="currentColor"/>',
  game: '<rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 11v2M6 12h2"/><circle cx="16" cy="11.5" r=".8" fill="currentColor"/><circle cx="18" cy="13" r=".8" fill="currentColor"/>',
  chart: '<path d="M3 17l6-6 4 4 8-8"/><circle cx="3" cy="17" r="1" fill="currentColor"/><circle cx="9" cy="11" r="1" fill="currentColor"/><circle cx="13" cy="15" r="1" fill="currentColor"/><circle cx="21" cy="7" r="1" fill="currentColor"/>',
};

// NOTE: repoUrl currently points to the GitHub profile for all projects.
// Swap in the exact repo link per project once available.
export const projects: Project[] = [
  {
    slug: 'rag-learning-assessment',
    title: 'Explaino: Multimodal RAG-Based Learning Assessment System',
    category: 'AI / ML',
    period: 'May 2026 – Sep 2026',
    summary: 'Multimodal AI system that evaluates voice-based explanations using speech-to-text, RAG, and LLMs.',
    bullets: [
      'Developing a multi-model AI learning assessment system to evaluate voice-based explanations and generate feedback',
      'Orchestrating speech-to-text, retrieval-augmented generation (RAG), and language model components into a single pipeline',
      'Designing data processing pipelines and workflow orchestration across multiple AI components',
    ],
    tech: ['Python', 'RAG', 'LLMs', 'Speech-to-Text'],
    technical: [
      { technique: 'Retrieval-augmented generation (RAG)', detail: 'Relevant passages from the student\'s own notes are retrieved and supplied to the language model, so feedback is grounded in their material rather than general knowledge.' },
      { technique: 'Speech-to-text front end', detail: 'Spoken explanations are transcribed so students can teach out loud instead of typing.' },
      { technique: 'LLM-generated feedback', detail: 'The model compares the student\'s explanation with the notes and asks a targeted follow-up question, such as why gradient descent can get stuck in a local minimum.' },
      { technique: 'Multimodal context', detail: 'Selected figures from the notes can be brought into the conversation alongside text and speech.' },
      { technique: 'Pipeline orchestration', detail: 'Speech-to-text, retrieval and the language model are orchestrated as a single workflow with data processing between each stage.' },
      { technique: 'Transparent grounding', detail: 'Each reply exposes the notes that were supplied for it, so the student can see what the feedback was based on.' },
      { technique: 'Local session persistence', detail: 'Study sessions are saved locally so a topic can be revisited.' },
    ],
    stack: [
      { label: 'Language', items: ['Python'] },
      { label: 'AI / ML', items: ['RAG', 'LLMs', 'Speech-to-Text'] },
    ],
    thumbLabel: 'demo screenshot',
    thumbIcon: icons.browser,
    repoUrl: 'https://github.com/srssakthi-dev',
    image: '/projects/explaino-fyp-v1.png',
    // DRAFT write-up, based on the bullets above and what the Explaino
    // screenshots show. Check it matches how the system really works, and
    // add `results` / `learnings` once the FYP has been evaluated.
    caseStudy: {
      problem:
        'It is easy to feel like you understand a topic until you have to explain it. Explaino (the app behind this FYP) is built around learning by teaching: you pick one topic, bring your own notes, and explain the idea to an AI study buddy that responds to what you actually said.',
      approach: [
        'Each study session is focused on a single topic you name, with your notes attached. You teach by typing or by recorded speech, and you can bring selected figures from your notes into the conversation, such as a diagram on page 2 of a gradient descent handout.',
        'Speech is transcribed, then a retrieval-augmented generation (RAG) step pulls the relevant parts of your notes before a language model writes its reply, so feedback is grounded in your own material instead of general knowledge. Each reply has an expandable "Notes supplied for this reply" section, so you can see exactly what the buddy was shown.',
        'In the example session, the student correctly explains that the update moves against the gradient. The buddy then points out that their notes say gradient descent does not generally guarantee a global minimum, and asks them to explain why it might get stuck in a local minimum instead. That follow-up question is the point: the system checks your explanation against your notes and pushes on the gaps.',
        'Sessions are saved locally, so you can come back to a topic and keep practising it.',
      ],
    },
  },
  {
    slug: 'reading-habit-companion',
    title: 'Reading Habit Companion',
    category: 'Software Engineering',
    period: 'Sep 2026',
    summary: 'React Native + Expo app for building a consistent reading habit, with timed sessions, notes, and unlockable shelf themes.',
    bullets: [
      'Built a React Native / Expo app where users search Google Books, time reading sessions, and log page progress with notes and quotes',
      'Backed the app with Supabase (profiles, books, sessions, notes tables) secured with Row Level Security so each user can only access their own data',
      'Implemented a daily-goal streak system and a Trends screen with 7-day activity charts and session history',
      'Gamified progress with unlockable shelf themes that unlock after every three completed books',
    ],
    tech: ['React Native', 'Expo', 'Supabase', 'Google Books API'],
    technical: [
      { technique: 'Row Level Security (Supabase / Postgres)', detail: 'The profiles, books, sessions and notes tables are protected with Row Level Security policies, so each user can only read and write their own data.' },
      { technique: 'Relational data model', detail: 'Reading data is split across four tables (profiles, books, sessions, notes) rather than stored in one blob.' },
      { technique: 'Third-party API integration', detail: 'Book search is powered by the Google Books API, so users add real books instead of typing details by hand.' },
      { technique: 'Timed sessions and progress logging', detail: 'Users time each reading session, then log page progress along with notes and quotes.' },
      { technique: 'Streak system', detail: 'A daily-goal streak tracks whether the reading goal is hit each day.' },
      { technique: 'Trends and data visualisation', detail: 'A Trends screen shows 7-day activity charts and session history.' },
      { technique: 'Gamified progression', detail: 'Shelf themes unlock after every three completed books to reward consistency.' },
    ],
    stack: [
      { label: 'Mobile', items: ['React Native', 'Expo'] },
      { label: 'Backend', items: ['Supabase', 'Postgres Row Level Security'] },
      { label: 'APIs', items: ['Google Books API'] },
    ],
    thumbLabel: 'app screenshot',
    thumbIcon: icons.browser,
    repoUrl: 'https://github.com/srssakthi-dev/reading-habit-companion-snack',
    image: '/projects/reading-habit-companion-v1.png',
    // DRAFT write-up, based on the bullets above and what the app screenshots show.
    // Check it matches how the app really works.
    caseStudy: {
      problem:
        'Most people want to read more but have nothing that makes the habit visible. Reading Habit Companion is a mobile app that turns reading into something you can track and feel progress on: you build a personal library, time each session, capture notes and quotes, and keep a daily streak going.',
      approach: [
        'Search Google Books to add a title to your library, where books sit under "Currently reading" and "Want to read". Each book page shows page progress, total reading time and number of sessions, with a Continue Reading button that starts a timed session.',
        'While you read, you log pages and attach notes or quotes tagged with the page they came from, so highlights stay with the book they belong to.',
        'A daily-goal streak and a Trends screen with 7-day activity charts and session history make consistency visible instead of leaving it to memory.',
        'Everything is stored in Supabase with Row Level Security, so each user can only read and write their own profile, books, sessions and notes.',
        'On the Shelf screen, completed books sit on a virtual shelf, and new shelf themes unlock after every three completed books to reward finishing what you start.',
      ],
    },
  },
  {
    slug: 'brain-tumour-mri-classification',
    title: 'Brain Tumour MRI Classification',
    category: 'AI / ML',
    period: 'Jan 2026',
    summary: 'CNN-based MRI tumour classification pipeline reaching 96.9% accuracy.',
    bullets: [
      'Built a pipeline using YOLOv8 for localisation and ResNet-18/EfficientNet-B0 for classification, hitting 96.9% accuracy',
      'Designed a preprocessing pipeline for 4,000+ MRI images using OpenCV to improve model generalisation',
      'Applied semi-supervised pseudo-labelling to scale localisation from 250 labelled samples to the full dataset',
    ],
    tech: ['Python', 'PyTorch', 'CNNs', 'OpenCV'],
    technical: [
      { technique: 'Semi-supervised pseudo-labelling with YOLOv8', detail: 'A first YOLOv8 model is trained on 250 labelled samples and used to pseudo-label the rest, then a second model is trained on the pseudo-labelled data for tumour localisation across the full dataset.' },
      { technique: 'Pretrained CNN classifiers', detail: 'ResNet-18 and EfficientNet-B0 start from pretrained torchvision weights and are trained as binary tumour-vs-healthy classifiers.' },
      { technique: 'Image preprocessing', detail: 'Preprocessing includes cropping black borders, standardising image size, normalising pixel values and optional contrast enhancement across 4,600 MRI images.' },
      { technique: 'Multi-metric evaluation', detail: 'Models are judged on accuracy, precision, F1-score, confusion matrices and ROC-AUC, and the pipeline reached 96.9% accuracy.' },
    ],
    stack: [
      { label: 'Language', items: ['Python'] },
      { label: 'Deep learning', items: ['PyTorch', 'YOLOv8 (Ultralytics)', 'ResNet-18', 'EfficientNet-B0'] },
      { label: 'Computer vision', items: ['OpenCV', 'PIL'] },
      { label: 'Data', items: ['pandas', 'NumPy', 'Matplotlib'] },
    ],
    thumbLabel: 'notebook plot',
    thumbIcon: icons.chart,
    repoUrl: 'https://github.com/srssakthi-dev/brain-tumor-classification-detection',
    image: '/projects/brain-tumour-mri-detections-v2.png',
    fit: 'contain',
  },
  {
    slug: 'comparative-text-classification',
    title: 'Comparative Text Classification',
    category: 'AI / ML',
    period: 'Jan 2026',
    summary: 'Compared statistical and embedding-based text classification models for SMS spam detection, reaching 95.2% accuracy.',
    bullets: [
      'Built and compared statistical and embedding-based text classification models for SMS spam detection on 5,574 labelled messages using TF-IDF, Multinomial Naive Bayes, and GloVe embeddings',
      'Implemented an end-to-end NLP pipeline for text preprocessing, feature extraction, model training, and evaluation',
      'Evaluated models using accuracy, precision, recall, and F1-score, achieving 95.2% accuracy with the statistical (Naive Bayes) model, while the embedding-based model improved recall on spam messages',
    ],
    tech: ['Python', 'NLP', 'Scikit-learn', 'TensorFlow', 'GloVe'],
    technical: [
      { technique: 'Imbalance-aware evaluation', detail: 'About 87% of the messages are ham (4,825 ham vs 747 spam), so accuracy alone is misleading; models are compared on precision, recall, F1-score and confusion matrices.' },
      { technique: 'Stratified train/test split', detail: 'An 80/20 split stratified on the label, with a fixed seed, keeps the same spam ratio in both sets and makes results reproducible.' },
      { technique: 'TF-IDF + Multinomial Naive Bayes baseline', detail: 'An 8,387-term TF-IDF vocabulary feeds the baseline: 95.2% accuracy and 100% precision (no false positives), but only 63.8% spam recall (54 spam missed).' },
      { technique: 'GloVe sentence vectors + Logistic Regression', detail: 'Each message is the average of its words\' 50-dimensional GloVe vectors, fed to Logistic Regression: 93.2% accuracy, with spam recall up to 67.8% at the cost of 28 false positives.' },
      { technique: 'Precision/recall trade-off analysis', detail: 'The write-up compares a fast, interpretable baseline against semantic embeddings, and proposes LSTM and Transformer models as the next step.' },
    ],
    stack: [
      { label: 'Language', items: ['Python'] },
      { label: 'NLP / ML', items: ['Scikit-learn', 'TF-IDF', 'GloVe (50-d)', 'Keras tokenizer'] },
      { label: 'Data', items: ['Pandas', 'NumPy'] },
    ],
    thumbLabel: 'notebook plot',
    thumbIcon: icons.chart,
    repoUrl: 'https://github.com/srssakthi-dev',
    notebookUrl: '/notebooks/comparative-text-classification.html',
    image: '/projects/spam-classification-notebook-v1.png',
    modelComparison: [
      { name: 'Naive Bayes', accuracy: 0.952, recall: 0.638 },
      { name: 'GloVe + LogReg', accuracy: 0.932, recall: 0.678 },
    ],
  },
  {
    slug: 'california-housing-price-prediction',
    title: 'California Housing Price Prediction',
    category: 'AI / ML',
    period: 'Jan 2026',
    summary: 'End-to-end regression analysis on 20,640 California housing records, improving R² from 0.655 to 0.691.',
    bullets: [
      'Performed end-to-end data analysis on a 20,640-record California Housing dataset, including data cleaning, feature engineering, missing value handling, and exploratory data analysis',
      'Built and evaluated Linear Regression and Polynomial Regression models using Python and Scikit-learn, improving R² from 0.655 to 0.691 with polynomial feature engineering, validated using 5-fold cross-validation',
      'Analysed feature relationships using correlation analysis and visualisations, identifying median income as the strongest predictor (r ≈ 0.69) of housing prices',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    technical: [
      { technique: 'Working sample', detail: 'A random sample of 5,000 of the 20,640 district records (fixed seed) keeps experiments fast while preserving the feature distributions.' },
      { technique: 'Data cleaning and preprocessing', detail: 'Median imputation for missing total_bedrooms, duplicate removal, one-hot encoding of ocean_proximity (first category dropped to avoid multicollinearity) and StandardScaler on the features.' },
      { technique: 'Statistical and exploratory analysis', detail: 'Skewness, kurtosis, histograms, boxplots, scatter plots and a correlation heatmap flagged heavy skew and outliers in room and population counts, and median income as the strongest predictor (r ≈ 0.69).' },
      { technique: 'Linear regression baseline', detail: 'An 80/20 split gave a test R² of 0.655 and an RMSE of about 68.2k.' },
      { technique: '5-fold cross-validation', detail: 'The linear model scored a mean R² of 0.633 (std 0.028) across five folds, showing consistent performance across subsets of the data.' },
      { technique: 'Polynomial feature engineering', detail: 'Degree-2 squared and interaction terms lifted test R² to 0.691 and cut RMSE to about 64.6k, without changing the underlying model.' },
    ],
    stack: [
      { label: 'Language', items: ['Python'] },
      { label: 'Data and ML', items: ['Pandas', 'NumPy', 'Scikit-learn', 'SciPy'] },
      { label: 'Visualisation', items: ['Matplotlib', 'Seaborn'] },
    ],
    thumbLabel: 'notebook plot',
    thumbIcon: icons.chart,
    repoUrl: 'https://github.com/srssakthi-dev',
    notebookUrl: '/notebooks/california-housing-price-prediction.html',
    image: '/projects/california-housing-distributions-v4.png',
    fit: 'contain',
  },
  {
    slug: 'event-management-app',
    title: 'Event Management Web Application',
    category: 'Software Engineering',
    period: 'Jul 2025',
    summary: 'Full-stack event ticketing app with a relational schema and RESTful API.',
    bullets: [
      'Built a full-stack event ticketing app with a Node.js/Express.js backend, EJS frontend, and SQLite database',
      'Designed a relational schema with 5 linked tables and 10+ RESTful API endpoints with full CRUD operations',
      'Applied server-side validation and exception handling to prevent overbooking and invalid bookings',
    ],
    tech: ['Node.js', 'Express.js', 'SQL', 'EJS'],
    technical: [
      { technique: 'Relational schema with constraints', detail: 'The SQLite schema uses foreign keys (events to organisers, slots to events), CHECK constraints (event status is draft or published, slot type is member or public) and a UNIQUE organiser email.' },
      { technique: 'Capacity checks to prevent overbooking', detail: 'Before a booking is inserted, the handler loads the event\'s ticket slots and rejects requests that exceed the remaining quantity, then decrements availability.' },
      { technique: 'Parameterised SQL', detail: 'Every query uses bound parameters rather than string concatenation, which protects against SQL injection.' },
      { technique: 'Input validation and error handling', detail: 'A missing attendee name or zero tickets returns a 400, unknown events return a 404, and database errors are passed to Express error middleware.' },
      { technique: 'Draft and publish workflow', detail: 'Organisers create events as drafts with member and public ticket slots, then publish them; deleting an event removes its slots first.' },
      { technique: 'Separate organiser and attendee routers', detail: 'Routes are split by role into organiser and attendee modules, with server-rendered EJS views.' },
    ],
    stack: [
      { label: 'Backend', items: ['Node.js', 'Express.js'] },
      { label: 'Database', items: ['SQLite', 'SQL'] },
      { label: 'Frontend', items: ['EJS', 'Bootstrap'] },
    ],
    thumbLabel: 'app screenshot',
    thumbIcon: icons.browser,
    repoUrl: 'https://github.com/srssakthi-dev/event-management-system',
    image: '/projects/event-management-webapp-v2.png',
  },
  {
    slug: 'crypto-cli-trading-simulator',
    title: 'Crypto CLI Trading Simulator',
    category: 'Software Engineering',
    period: 'Jan 2025',
    summary: 'OOP-based CLI trading simulator with wallet, auth, and OHLC analytics.',
    bullets: [
      'Built a CLI trading simulator using OOP, with modular classes for authentication, wallet, and transaction processing',
      'Processed historical trading data via file I/O to compute OHLC candlestick summaries across timeframes',
      'Implemented password hashing, access control, and unit testing across transactions and edge cases',
    ],
    tech: ['C++', 'OOP', 'Data Structures'],
    technical: [
      { technique: 'Modular object-oriented design', detail: 'Separate classes handle the CLI loop (TradingEngine), order matching (OrderBook, OrderBookEntry), data parsing (CSVReader), wallets, users, transaction logging and candlesticks.' },
      { technique: 'Order matching against historical data', detail: 'Bid and ask offers are matched against historical market data loaded from CSV.' },
      { technique: 'OHLC candlesticks', detail: 'Each Candlestick tracks open (the first price), high, low and close (the latest price) for its period, with daily, monthly and yearly period labels.' },
      { technique: 'User accounts and hashed passwords', detail: 'Registration validates input and email format, login checks a hashed password rather than plaintext, password reset requires identity details, and each user gets their own wallet file.' },
      { technique: 'Wallet and transaction logging', detail: 'Wallets track balances, deposits and withdrawals, and a transaction logger records and filters history by product.' },
    ],
    stack: [
      { label: 'Language', items: ['C++17'] },
      { label: 'Concepts', items: ['OOP', 'Data Structures', 'File I/O'] },
    ],
    thumbLabel: 'terminal screenshot',
    thumbIcon: icons.terminal,
    repoUrl: 'https://github.com/srssakthi-dev/crypto-trading-sim',
    image: '/projects/crypto-cli-trading-sim-v2.png',
  },
  {
    slug: 'resume-personality-traits-bigfive',
    title: 'Analysing Personality Traits in Resumes Using the Big Five Model',
    category: 'AI / ML',
    period: 'Jan 2025',
    summary: 'A computational linguistics and psychology project inferring Big Five personality traits from resume text using NLP.',
    bullets: [
      'Leveraged NLP to infer personality traits from professional text, identifying trait patterns across industries',
      'Built an end-to-end pipeline: CSV data source, text preprocessing (NLTK), feature extraction (sentiment and vocabulary), and Big Five trait mapping (NLP)',
      'Created trait measures based on sentiment and lexical richness, with applications in recruitment support and individual career counselling',
    ],
    tech: ['Python', 'NLTK', 'pandas'],
    technical: [
      { technique: 'Text preprocessing with NLTK', detail: 'Lowercasing and special-character removal, word tokenisation, stopword removal and WordNet lemmatisation across 2,484 Kaggle resumes.' },
      { technique: 'VADER sentiment analysis', detail: 'Negative, neutral, positive and compound sentiment scores are extracted for every resume.' },
      { technique: 'Lexical richness', detail: 'Vocabulary richness is measured as the ratio of unique tokens to total tokens.' },
      { technique: 'Big Five trait scoring', detail: 'Each trait score is a weighted combination of the sentiment scores and vocabulary richness, saved to a CSV for analysis.' },
      { technique: 'Cross-category comparison', detail: 'Mean trait scores are compared across job categories, with higher openness in creative roles and higher conscientiousness in technical ones; the write-up notes sentiment tools tuned for formal writing as a clear improvement.' },
    ],
    stack: [
      { label: 'Language', items: ['Python'] },
      { label: 'NLP and data', items: ['NLTK', 'VADER', 'pandas'] },
      { label: 'Visualisation', items: ['Matplotlib', 'Seaborn'] },
    ],
    thumbLabel: 'notebook plot',
    thumbIcon: icons.chart,
    repoUrl: 'https://github.com/srssakthi-dev/resume-analysis-nlp',
    image: '/projects/resume-bigfive-traits-v1.png',
    pipeline: ['CSV data', 'Preprocessing (NLTK)', 'Feature extraction', 'Big Five mapping'],
  },
  {
    slug: 'audio-workstation-dj-app',
    title: 'Audio Workstation — Intelligent DJ App',
    category: 'AI / ML',
    period: 'Jul 2026',
    summary: 'Browser-based intelligent signal processing workstation with real-time spectrum analysis, adaptive filtering, and audio effects.',
    bullets: [
      'Built a real-time audio signal processing pipeline with live spectrum visualisation of input and processed output',
      'Implemented adaptive low-pass filtering, reverb, dynamic compression, and waveshaper distortion with live parameter control',
      'Persisted recordings locally via IndexedDB with automatic WAV export of processed audio',
    ],
    tech: ['JavaScript', 'Web Audio API', 'Signal Processing', 'IndexedDB', 'p5.js'],
    technical: [
      { technique: 'Real-time audio signal processing', detail: 'Audio is processed live in the browser rather than rendered offline.' },
      { technique: 'Live spectrum analysis', detail: 'The spectrum of the input and the processed output are visualised side by side as the audio plays.' },
      { technique: 'Adaptive low-pass filtering', detail: 'A low-pass filter adapts to the signal, with parameters adjustable in real time.' },
      { technique: 'Dynamic range compression', detail: 'A compressor evens out loud and quiet parts of the signal.' },
      { technique: 'Reverb and waveshaper distortion', detail: 'Reverb and non-linear waveshaping effects are available with live parameter control.' },
      { technique: 'Client-side persistence', detail: 'Recordings are stored locally in IndexedDB, with automatic WAV export of the processed audio.' },
    ],
    stack: [
      { label: 'Language', items: ['JavaScript'] },
      { label: 'Audio / DSP', items: ['Web Audio API', 'Signal Processing'] },
      { label: 'Visualisation', items: ['p5.js'] },
      { label: 'Storage', items: ['IndexedDB'] },
    ],
    thumbLabel: 'app screenshot',
    thumbIcon: icons.chart,
    // TODO: swap in the real repo link once this project is uploaded to GitHub.
    repoUrl: '#',
    image: '/projects/audio-workstation-dj-app-v2.png',
  },
  {
    slug: 'browser-platformer-game',
    title: 'Browser Platformer Game',
    category: 'Creative',
    period: 'Dec 2023',
    summary: 'Side-scrolling, Mario-style browser platformer built with p5.js.',
    bullets: [
      'Built a side-scrolling platformer in p5.js, including character movement, jump physics, and collision detection',
      'Implemented level scrolling and obstacle/enemy interactions',
    ],
    tech: ['p5.js', 'JavaScript', 'HTML5'],
    technical: [
      { technique: 'Gravity and jump state', detail: 'Gravity pulls the character down every frame while airborne, tracked with an isFalling flag that resets when the character lands on a platform.' },
      { technique: 'Platform collision', detail: 'Platforms are objects with a checkContact() method that tests whether the character is standing on them.' },
      { technique: 'Camera scrolling', detail: 'A camera offset centred on the character is applied with translate(), so the world scrolls as the character moves.' },
      { technique: 'Enemies with patrol ranges', detail: 'Enemy objects are built with a constructor, patrol within a set range, and cost the player a life on contact (a distance check).' },
      { technique: 'Collectables and win condition', detail: 'Coins use distance checks with sound and score feedback, and reaching the flagpole completes the level.' },
    ],
    stack: [
      { label: 'Language', items: ['JavaScript'] },
      { label: 'Graphics and audio', items: ['p5.js'] },
      { label: 'Markup', items: ['HTML5'] },
    ],
    thumbLabel: 'gameplay screenshot',
    thumbIcon: icons.game,
    repoUrl: 'https://github.com/srssakthi-dev/browser-platform-game',
    image: '/projects/hackathon-scrolling-game-v3.png',
  },
];
