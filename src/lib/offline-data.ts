import type { ConceptAnalysis } from "./concept.functions";
import type { Quiz } from "./quiz.functions";

const p = (name: string, why: string, relationship: string, weight: number, subtopics: string[] = []) => ({
  name,
  why,
  relationship,
  weight,
  subtopics,
});

const f = (name: string, level: number, parent: string) => ({ name, level, parent });
const r = (name: string, relationship: string) => ({ name, relationship });
const n = (name: string, why: string) => ({ name, why });

export const OFFLINE_CONCEPTS: Record<string, ConceptAnalysis> = {
  "Machine Learning": {
    topic: "Machine Learning",
    definition: "Machine Learning is a branch of AI in which computers learn patterns from data and use those patterns to make predictions or decisions.",
    difficulty: "Medium",
    subtopics: [
      { name: "Supervised Learning", summary: "Learn from labelled examples for tasks such as classification and regression." },
      { name: "Unsupervised Learning", summary: "Find useful patterns or groups in data without target labels." },
      { name: "Model Evaluation", summary: "Measure how well a trained model performs on unseen data." },
      { name: "Feature Engineering", summary: "Prepare and transform input variables so models can learn effectively." },
    ],
    applications: ["Recommendation systems", "Fraud detection", "Demand forecasting", "Image and text classification"],
    prerequisites: [
      p("Python", "Python is commonly used to load data, train models and evaluate results.", "provides the programming tools used to implement ML workflows", 25, ["Variables", "Functions", "NumPy", "Pandas"]),
      p("Statistics", "Statistics provides the language for distributions, estimation and uncertainty.", "helps interpret data and evaluate model behaviour", 25, ["Mean and variance", "Probability", "Distributions"]),
      p("Linear Algebra", "Vectors and matrices are used to represent data and model parameters.", "provides the mathematical representation behind many ML algorithms", 25, ["Vectors", "Matrices", "Dot product"]),
      p("Calculus", "Derivatives help explain optimization and gradient-based learning.", "supports understanding how model parameters are optimized", 15, ["Derivatives", "Gradients"]),
      p("Data Preprocessing", "Real datasets need cleaning and transformation before modelling.", "turns raw data into usable model inputs", 10, ["Missing values", "Scaling", "Encoding"]),
    ],
    foundations: [
      f("Probability", 2, "Statistics"), f("Vectors", 2, "Linear Algebra"), f("Matrices", 2, "Linear Algebra"),
      f("Derivatives", 2, "Calculus"), f("Functions", 2, "Python"), f("Mean and variance", 3, "Statistics"),
    ],
    related: [r("Deep Learning", "uses layered neural networks to learn complex representations"), r("Data Science", "combines data preparation, analysis and modelling"), r("Artificial Intelligence", "is the broader field that includes machine learning")],
    nextTopics: [n("Supervised Learning", "learn how labelled data is used for prediction"), n("Decision Trees", "study an interpretable supervised learning algorithm"), n("Neural Networks", "move toward more flexible nonlinear models")],
    guidance: "Start with Python, basic statistics and linear algebra. You do not need advanced mathematics before learning your first ML models; build the mathematics alongside practical examples.",
    studySession: { topic: "Machine Learning", subtopics: ["Supervised Learning", "Data Preprocessing", "Model Evaluation"], difficulty: "Medium", time: "3-4 days" },
  },
  "Linear Algebra": {
    topic: "Linear Algebra", definition: "Linear Algebra studies vectors, matrices, linear equations and transformations.", difficulty: "Medium",
    subtopics: [{ name: "Vectors", summary: "Represent quantities with magnitude and direction." }, { name: "Matrices", summary: "Organize numbers and represent linear transformations." }, { name: "Eigenvalues", summary: "Describe important directions of a linear transformation." }],
    applications: ["Machine learning", "Computer graphics", "Optimization", "Data analysis"],
    prerequisites: [p("Basic Algebra", "You need algebraic manipulation to solve and simplify equations.", "provides the symbolic foundation for linear equations", 35, ["Equations", "Expressions"]), p("Functions", "Functions help describe mappings between inputs and outputs.", "connects algebraic expressions with transformations", 25, ["Domain", "Range"]), p("Coordinate Geometry", "Coordinates make vectors and geometric transformations easier to visualize.", "provides a geometric interpretation of vectors", 20, ["Points", "Slopes"]), p("Basic Arithmetic", "Arithmetic supports calculations with numbers and fractions.", "underlies every matrix and vector calculation", 20, ["Fractions", "Operations"])],
    foundations: [f("Equations", 2, "Basic Algebra"), f("Domain and range", 2, "Functions"), f("Coordinates", 2, "Coordinate Geometry")],
    related: [r("Calculus", "extends mathematical ideas to rates of change and continuous functions"), r("Probability", "provides tools for uncertainty in data"), r("Optimization", "uses vectors and matrices to find good solutions")],
    nextTopics: [n("Vectors", "begin with the basic objects of linear algebra"), n("Matrices", "learn the main computational representation"), n("Eigenvalues and Eigenvectors", "study important matrix properties")],
    guidance: "Be comfortable with algebraic manipulation first. Then learn vectors and matrices through both calculations and geometric intuition.",
    studySession: { topic: "Linear Algebra", subtopics: ["Vectors", "Matrices", "Systems of equations"], difficulty: "Medium", time: "3-4 days" },
  },
  "Statistics": {
    topic: "Statistics", definition: "Statistics is the study of collecting, summarizing, analysing and interpreting data.", difficulty: "Medium",
    subtopics: [{ name: "Descriptive Statistics", summary: "Summarize data using measures and visualizations." }, { name: "Probability", summary: "Model uncertainty and random events." }, { name: "Inference", summary: "Use samples to learn about populations." }],
    applications: ["Data science", "Quality control", "Research", "Business analytics"],
    prerequisites: [p("Basic Mathematics", "Arithmetic and algebra are needed for statistical calculations.", "supports formulas and numerical reasoning", 35), p("Probability", "Probability gives the mathematical language for uncertainty.", "forms the foundation for statistical inference", 30, ["Events", "Conditional probability"]), p("Data Interpretation", "You need to read tables and charts correctly.", "connects numerical calculations to real datasets", 20), p("Basic Graphs", "Charts help communicate distributions and relationships.", "provides visual summaries of data", 15)],
    foundations: [f("Fractions", 2, "Basic Mathematics"), f("Events", 2, "Probability"), f("Conditional probability", 3, "Probability")],
    related: [r("Machine Learning", "uses statistics for modelling and evaluation"), r("Data Visualization", "communicates statistical patterns visually"), r("Probability", "provides the mathematical framework for uncertainty")],
    nextTopics: [n("Mean, Median and Mode", "start with common summaries"), n("Probability Distributions", "model random variables"), n("Hypothesis Testing", "learn a core inference technique")],
    guidance: "Start with descriptive statistics and probability, then move to distributions and inference. Practice every concept on small datasets.",
    studySession: { topic: "Statistics", subtopics: ["Descriptive statistics", "Probability", "Distributions"], difficulty: "Medium", time: "3 days" },
  },
  "Python": {
    topic: "Python", definition: "Python is a high-level programming language known for readable syntax and a large ecosystem of libraries.", difficulty: "Easy",
    subtopics: [{ name: "Variables and Types", summary: "Store and work with different kinds of values." }, { name: "Control Flow", summary: "Use conditions and loops to control execution." }, { name: "Functions", summary: "Organize reusable pieces of logic." }, { name: "Data Structures", summary: "Work with lists, tuples, sets and dictionaries." }],
    applications: ["Data analysis", "Web development", "Automation", "Machine learning"],
    prerequisites: [p("Basic Computer Skills", "You need to understand files, folders and running programs.", "provides the practical environment for writing and executing code", 35), p("Problem Solving", "Programming is about breaking a problem into logical steps.", "provides the reasoning used to design algorithms", 35), p("Basic Mathematics", "Simple arithmetic and logic appear in everyday programs.", "supports numerical and conditional operations", 30)],
    foundations: [f("Logical reasoning", 2, "Problem Solving"), f("Arithmetic", 2, "Basic Mathematics")],
    related: [r("SQL", "is commonly paired with Python for data work"), r("Data Science", "uses Python libraries for analysis and modelling"), r("Algorithms", "provides reusable problem-solving methods")],
    nextTopics: [n("Functions", "learn to structure reusable code"), n("Pandas", "start practical data analysis"), n("Object-Oriented Programming", "organize larger programs")],
    guidance: "Start by writing tiny programs every day. Focus on variables, conditions, loops, functions and core data structures before moving to libraries.",
    studySession: { topic: "Python", subtopics: ["Variables", "Control flow", "Functions", "Data structures"], difficulty: "Easy", time: "2-3 days" },
  },
  "Data Structures": {
    topic: "Data Structures", definition: "Data structures are organized ways of storing data so that operations such as access, insertion and search can be performed efficiently.", difficulty: "Medium",
    subtopics: [{ name: "Arrays", summary: "Store elements in indexed positions." }, { name: "Linked Lists", summary: "Connect elements through references." }, { name: "Stacks and Queues", summary: "Manage data using ordered access rules." }, { name: "Trees and Graphs", summary: "Represent hierarchical and network relationships." }],
    applications: ["Operating systems", "Databases", "Compilers", "Search and routing"],
    prerequisites: [p("Programming Basics", "You need variables, functions and control flow to implement structures.", "provides the code-building skills for data structures", 35), p("Algorithms", "Data structures and algorithms are designed together.", "explains how operations on structures are performed", 25), p("Pointers and References", "Linked structures rely on references between objects.", "connects stored data with its relationships", 20), p("Complexity Basics", "Big-O helps compare the cost of operations.", "lets you choose a structure based on efficiency", 20)],
    foundations: [f("Variables", 2, "Programming Basics"), f("Functions", 2, "Programming Basics"), f("Big-O notation", 2, "Complexity Basics")],
    related: [r("Algorithms", "algorithms operate on data structures"), r("Database Systems", "databases use specialized structures for indexing and storage"), r("Operating Systems", "OS components use queues, trees and other structures")],
    nextTopics: [n("Arrays and Linked Lists", "learn the fundamental linear structures"), n("Stacks and Queues", "study restricted-access structures"), n("Trees", "move to hierarchical data")],
    guidance: "Learn each structure together with its operations and time complexity. Implement small examples instead of only memorizing definitions.",
    studySession: { topic: "Data Structures", subtopics: ["Arrays", "Linked Lists", "Stacks and Queues"], difficulty: "Medium", time: "4-5 days" },
  },
  "Algorithms": {
    topic: "Algorithms", definition: "An algorithm is a finite sequence of steps used to solve a problem or perform a computation.", difficulty: "Medium",
    subtopics: [{ name: "Searching", summary: "Find values efficiently in data." }, { name: "Sorting", summary: "Arrange data according to an order." }, { name: "Divide and Conquer", summary: "Break a problem into smaller independent parts." }, { name: "Graph Algorithms", summary: "Solve problems involving connected objects." }],
    applications: ["Search engines", "Routing", "Scheduling", "Data processing"],
    prerequisites: [p("Programming", "Algorithms must be translated into executable steps.", "provides the implementation language", 35), p("Data Structures", "Algorithms operate on stored data.", "provides the structures on which operations run", 30), p("Mathematical Reasoning", "Correctness and complexity require logical reasoning.", "supports proofs and analysis", 20), p("Big-O Notation", "Complexity analysis compares algorithms by resource use.", "measures scalability", 15)],
    foundations: [f("Loops and conditions", 2, "Programming"), f("Arrays and lists", 2, "Data Structures"), f("Logical reasoning", 2, "Mathematical Reasoning")],
    related: [r("Data Structures", "algorithms depend on suitable data organization"), r("Discrete Mathematics", "supports proofs, graphs and combinatorics"), r("Artificial Intelligence", "uses search and optimization algorithms")],
    nextTopics: [n("Searching and Sorting", "start with fundamental algorithm families"), n("Recursion", "learn a common problem-solving technique"), n("Graph Algorithms", "handle network-like problems")],
    guidance: "Understand the problem before coding. For every algorithm, learn the idea, correctness intuition, time complexity and a small implementation.",
    studySession: { topic: "Algorithms", subtopics: ["Searching", "Sorting", "Complexity"], difficulty: "Medium", time: "4 days" },
  },
  "Deep Learning": {
    topic: "Deep Learning", definition: "Deep Learning uses multi-layer neural networks to learn representations from data.", difficulty: "Hard",
    subtopics: [{ name: "Neural Networks", summary: "Learn weighted transformations between layers." }, { name: "Backpropagation", summary: "Compute gradients used to train network parameters." }, { name: "CNNs", summary: "Use convolutional structures for spatial data." }, { name: "Transformers", summary: "Use attention mechanisms for sequence and multimodal tasks." }],
    applications: ["Computer vision", "Natural language processing", "Speech recognition", "Generative AI"],
    prerequisites: [p("Machine Learning", "Deep learning is a family of machine learning methods.", "provides the modelling and evaluation foundation", 30), p("Linear Algebra", "Neural networks use vectors, matrices and tensors.", "provides the representation and computation framework", 25), p("Calculus", "Training relies on gradients and derivatives.", "explains backpropagation and optimization", 20), p("Probability and Statistics", "Statistics helps interpret data, loss and uncertainty.", "supports data analysis and evaluation", 15), p("Python", "Python frameworks are widely used to build and train neural networks.", "provides the implementation environment", 10)],
    foundations: [f("Vectors and matrices", 2, "Linear Algebra"), f("Derivatives", 2, "Calculus"), f("Supervised learning", 2, "Machine Learning")],
    related: [r("Computer Vision", "applies deep networks to visual data"), r("NLP", "uses deep learning for language tasks"), r("Generative AI", "uses deep models to generate new content")],
    nextTopics: [n("Neural Networks", "learn the basic computational unit"), n("Backpropagation", "understand how networks learn"), n("CNNs", "specialize in image-like data")],
    guidance: "Learn core machine learning first, then neural networks and gradient descent. Build small models before moving to large architectures.",
    studySession: { topic: "Deep Learning", subtopics: ["Neural networks", "Backpropagation", "Optimization"], difficulty: "Hard", time: "5-7 days" },
  },
  "Artificial Intelligence": {
    topic: "Artificial Intelligence", definition: "Artificial Intelligence is the field of building systems that perform tasks associated with intelligent behaviour, such as reasoning, learning and planning.", difficulty: "Medium",
    subtopics: [{ name: "Search", summary: "Explore possible states to find solutions." }, { name: "Knowledge Representation", summary: "Represent facts and relationships for reasoning." }, { name: "Machine Learning", summary: "Learn patterns from data." }, { name: "Planning", summary: "Choose actions to reach goals." }],
    applications: ["Recommendation systems", "Robotics", "Games", "Decision support"],
    prerequisites: [p("Programming", "AI systems need executable algorithms and data structures.", "provides implementation skills", 30), p("Algorithms", "AI relies on search, optimization and inference procedures.", "provides problem-solving techniques", 25), p("Probability", "Many AI systems reason under uncertainty.", "provides a framework for uncertain evidence", 20), p("Logic", "Symbolic AI uses formal rules and logical inference.", "supports knowledge representation and reasoning", 15), p("Linear Algebra", "Modern AI models use vector and matrix representations.", "supports machine learning methods", 10)],
    foundations: [f("Data structures", 2, "Programming"), f("Search strategies", 2, "Algorithms"), f("Conditional probability", 2, "Probability"), f("Propositional logic", 2, "Logic")],
    related: [r("Machine Learning", "learns patterns from data"), r("Robotics", "combines perception, planning and action"), r("Computer Vision", "helps machines interpret images and video")],
    nextTopics: [n("BFS and DFS", "start with classical search"), n("A* Search", "learn informed search"), n("Machine Learning", "study data-driven intelligence")],
    guidance: "AI is broad, so choose a path after learning programming and algorithms. Search and logic are useful foundations even if you later specialize in machine learning.",
    studySession: { topic: "Artificial Intelligence", subtopics: ["Search", "Knowledge representation", "Machine learning"], difficulty: "Medium", time: "4 days" },
  },
  "SQL": {
    topic: "SQL", definition: "SQL is a language used to query, manipulate and define data in relational database systems.", difficulty: "Easy",
    subtopics: [{ name: "SELECT Queries", summary: "Retrieve data from tables." }, { name: "Filtering and Aggregation", summary: "Filter rows and summarize groups." }, { name: "Joins", summary: "Combine related data from multiple tables." }, { name: "Subqueries", summary: "Use the result of one query inside another." }],
    applications: ["Data analysis", "Web applications", "Reporting", "Business intelligence"],
    prerequisites: [p("Basic Programming Logic", "Conditions and expressions make SQL queries easier to reason about.", "supports filtering and query construction", 30), p("Tables and Relationships", "Relational databases organize information into related tables.", "provides the data model SQL operates on", 30), p("Basic Mathematics", "Aggregations use arithmetic and comparison operations.", "supports sums, averages and conditions", 20), p("Data Interpretation", "You need to understand what columns and rows represent.", "helps formulate meaningful queries", 20)],
    foundations: [f("Rows and columns", 2, "Tables and Relationships"), f("Primary and foreign keys", 2, "Tables and Relationships")],
    related: [r("Python", "can execute SQL and analyse query results"), r("Database Management Systems", "SQL is the main interface to relational databases"), r("Power BI", "can use SQL-backed data for reporting")],
    nextTopics: [n("SELECT and WHERE", "learn basic retrieval and filtering"), n("GROUP BY", "learn aggregation"), n("JOINs", "combine related tables")],
    guidance: "Practice SQL on a small relational database. Focus on SELECT, WHERE, GROUP BY and JOIN before advanced database features.",
    studySession: { topic: "SQL", subtopics: ["SELECT", "Filtering", "GROUP BY", "JOINs"], difficulty: "Easy", time: "2-3 days" },
  },
  "Organic Chemistry": {
    topic: "Organic Chemistry", definition: "Organic Chemistry studies carbon-containing compounds, their structures, properties, reactions and synthesis.", difficulty: "Hard",
    subtopics: [{ name: "Functional Groups", summary: "Identify reactive groups that control molecular behaviour." }, { name: "Reaction Mechanisms", summary: "Explain how bonds break and form during reactions." }, { name: "Stereochemistry", summary: "Study three-dimensional molecular arrangements." }],
    applications: ["Medicines", "Polymers", "Biochemistry", "Materials"],
    prerequisites: [p("Basic Chemistry", "Atomic structure and bonding are essential for understanding organic molecules.", "provides the chemical foundation", 40), p("Chemical Bonding", "Organic structures depend heavily on covalent bonding.", "explains molecular connectivity", 30), p("Basic Mathematics", "Quantitative chemistry uses ratios and simple calculations.", "supports reaction and concentration calculations", 15), p("3D Visualization", "Molecular geometry is spatial.", "helps understand stereochemistry", 15)],
    foundations: [f("Atoms", 2, "Basic Chemistry"), f("Covalent bonds", 2, "Chemical Bonding")],
    related: [r("Biochemistry", "applies organic chemistry to biological molecules"), r("Pharmacology", "uses chemical structure to understand medicines"), r("Materials Science", "uses organic molecules to design materials")],
    nextTopics: [n("Functional Groups", "learn the building blocks of organic molecules"), n("Isomerism", "study molecules with the same formula but different arrangements"), n("Reaction Mechanisms", "understand how reactions occur")],
    guidance: "Build a strong foundation in atoms and bonding first. Memorize fewer reactions by understanding functional groups and mechanisms.",
    studySession: { topic: "Organic Chemistry", subtopics: ["Functional groups", "Isomerism", "Reaction mechanisms"], difficulty: "Hard", time: "5 days" },
  },
  "Music Theory": {
    topic: "Music Theory", definition: "Music Theory provides concepts and vocabulary for understanding rhythm, melody, harmony, scales and musical structure.", difficulty: "Medium",
    subtopics: [{ name: "Rhythm", summary: "Organizes musical time and patterns." }, { name: "Scales", summary: "Arrange pitches into ordered collections." }, { name: "Chords", summary: "Combine pitches to create harmony." }, { name: "Harmony", summary: "Studies how simultaneous and successive chords relate." }],
    applications: ["Composition", "Performance", "Arrangement", "Music production"],
    prerequisites: [p("Basic Rhythm", "Counting beats is needed to understand meter and rhythmic notation.", "provides the time structure of music", 30), p("Pitch", "Pitch is the basis for melodies and scales.", "provides the notes used in harmony", 30), p("Notation", "Notation communicates rhythm and pitch consistently.", "provides a written representation of music", 20), p("Aural Skills", "Listening helps connect theory to actual sound.", "turns abstract concepts into musical understanding", 20)],
    foundations: [f("Beats", 2, "Basic Rhythm"), f("Notes", 2, "Pitch")],
    related: [r("Composition", "uses theory to create music"), r("Acoustics", "explains the physical properties of sound"), r("Music Production", "applies musical ideas in recorded sound")],
    nextTopics: [n("Scales", "learn common pitch collections"), n("Intervals", "measure pitch relationships"), n("Chords", "build basic harmony")],
    guidance: "Combine written theory with listening and playing. Understanding a concept at the keyboard or instrument makes it much easier to remember.",
    studySession: { topic: "Music Theory", subtopics: ["Rhythm", "Scales", "Intervals", "Chords"], difficulty: "Medium", time: "3 days" },
  },
  "Financial Accounting": {
    topic: "Financial Accounting", definition: "Financial Accounting records and reports financial transactions so that the financial position and performance of an organization can be understood.", difficulty: "Medium",
    subtopics: [{ name: "Journal Entries", summary: "Record transactions using debit and credit rules." }, { name: "Ledger", summary: "Organize transactions by account." }, { name: "Trial Balance", summary: "Check the arithmetic equality of ledger balances." }, { name: "Financial Statements", summary: "Summarize financial performance and position." }],
    applications: ["Business reporting", "Auditing", "Financial analysis", "Management decisions"],
    prerequisites: [p("Basic Arithmetic", "Accounting involves amounts, totals and ratios.", "supports numerical calculations", 30), p("Business Transactions", "You need to understand what common business events mean.", "provides context for accounting entries", 30), p("Debit and Credit Logic", "The double-entry system depends on balanced entries.", "forms the core recording mechanism", 25), p("Basic Business Terms", "Revenue, expense, asset and liability are essential vocabulary.", "provides the language of financial statements", 15)],
    foundations: [f("Addition and subtraction", 2, "Basic Arithmetic"), f("Assets and liabilities", 2, "Basic Business Terms")],
    related: [r("Economics", "provides broader context for business activity"), r("Finance", "uses accounting information for financial decisions"), r("Auditing", "checks financial records and controls")],
    nextTopics: [n("Journal Entries", "learn how transactions are recorded"), n("Ledger", "organize account balances"), n("Financial Statements", "learn the main reports")],
    guidance: "Learn the meaning of each account type before memorizing debit-credit rules. Practice complete transaction examples from journal to financial statements.",
    studySession: { topic: "Financial Accounting", subtopics: ["Journal entries", "Ledger", "Trial balance"], difficulty: "Medium", time: "3-4 days" },
  },
  "Quantum Mechanics": {
    topic: "Quantum Mechanics", definition: "Quantum Mechanics is the framework used to describe physical systems at atomic and subatomic scales.", difficulty: "Hard",
    subtopics: [{ name: "Wave Functions", summary: "Represent the quantum state of a system." }, { name: "Operators", summary: "Represent measurable physical quantities." }, { name: "Schrödinger Equation", summary: "Describes how quantum states evolve." }, { name: "Measurement", summary: "Connects mathematical states with observed outcomes." }],
    applications: ["Semiconductors", "Lasers", "Quantum computing", "Spectroscopy"],
    prerequisites: [p("Calculus", "Differential equations and derivatives appear throughout quantum mechanics.", "provides the mathematical language for evolution", 30), p("Linear Algebra", "Quantum states and operators are naturally expressed with vectors and matrices.", "provides the central mathematical framework", 30), p("Classical Mechanics", "Classical physics provides useful physical intuition and limiting cases.", "provides a comparison point for quantum behaviour", 20), p("Complex Numbers", "Quantum amplitudes commonly use complex numbers.", "supports wave functions and probability amplitudes", 20)],
    foundations: [f("Derivatives", 2, "Calculus"), f("Vectors", 2, "Linear Algebra"), f("Complex numbers", 2, "Complex Numbers")],
    related: [r("Quantum Computing", "uses quantum states for computation"), r("Condensed Matter Physics", "applies quantum ideas to materials"), r("Electromagnetism", "describes another major part of physical theory")],
    nextTopics: [n("Complex Numbers", "refresh an important mathematical tool"), n("Wave Functions", "learn the basic representation of a state"), n("Schrödinger Equation", "study the central evolution equation")],
    guidance: "Build the mathematics first, especially linear algebra, calculus and complex numbers. Then connect the equations to physical experiments and intuition.",
    studySession: { topic: "Quantum Mechanics", subtopics: ["Wave functions", "Operators", "Schrödinger equation"], difficulty: "Hard", time: "5-7 days" },
  },
  "Constitutional Law": {
    topic: "Constitutional Law", definition: "Constitutional Law studies the principles, institutions, powers and rights established by a constitution.", difficulty: "Medium",
    subtopics: [{ name: "Fundamental Rights", summary: "Study constitutional protections and liberties." }, { name: "Separation of Powers", summary: "Examine relationships among branches of government." }, { name: "Judicial Review", summary: "Study the role of courts in reviewing government action." }],
    applications: ["Government", "Courts", "Public policy", "Civic understanding"],
    prerequisites: [p("Civics", "Basic knowledge of government institutions makes constitutional structures easier to understand.", "provides institutional context", 35), p("Legal Reasoning", "Constitutional questions require interpreting principles and arguments.", "provides a method for analysing legal issues", 30), p("History", "Constitutions develop within historical contexts.", "explains why institutions and rights took particular forms", 20), p("Reading and Argument", "Primary legal texts require careful reading.", "supports interpretation of constitutional provisions", 15)],
    foundations: [f("Government institutions", 2, "Civics"), f("Evidence and reasoning", 2, "Legal Reasoning")],
    related: [r("Public Administration", "studies how government institutions operate"), r("Political Science", "examines political institutions and behaviour"), r("Human Rights", "overlaps with constitutional protections and liberties")],
    nextTopics: [n("Constitutional Structure", "learn the main institutions and powers"), n("Fundamental Rights", "study protected rights"), n("Judicial Review", "understand constitutional adjudication")],
    guidance: "Read the relevant constitutional text alongside cases or examples. Keep separate notes for the rule, reasoning and practical effect of each concept.",
    studySession: { topic: "Constitutional Law", subtopics: ["Constitutional structure", "Rights", "Separation of powers"], difficulty: "Medium", time: "3-4 days" },
  },
};

const KEY_ALIASES: Record<string, string> = {
  ml: "Machine Learning", "machine learning": "Machine Learning", ai: "Artificial Intelligence", "artificial intelligence": "Artificial Intelligence",
  python: "Python", sql: "SQL", statistics: "Statistics", stats: "Statistics", "linear algebra": "Linear Algebra",
  algorithms: "Algorithms", "data structures": "Data Structures", "deep learning": "Deep Learning", "organic chemistry": "Organic Chemistry",
  "music theory": "Music Theory", "financial accounting": "Financial Accounting", "quantum mechanics": "Quantum Mechanics", "constitutional law": "Constitutional Law",
};

export function findOfflineConcept(topic: string): ConceptAnalysis {
  const trimmed = topic.trim();
  const exact = Object.keys(OFFLINE_CONCEPTS).find((k) => k.toLowerCase() === trimmed.toLowerCase());
  const alias = KEY_ALIASES[trimmed.toLowerCase()];
  const base = exact ? OFFLINE_CONCEPTS[exact] : alias ? OFFLINE_CONCEPTS[alias] : null;
  if (base) return structuredClone(base);

  const title = trimmed.replace(/\s+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    topic: title,
    definition: `${title} is a topic that can be understood by building from its terminology, foundational ideas, core methods and practical applications. This offline version uses a study template when a topic is not in its built-in knowledge base.`,
    difficulty: "Medium",
    subtopics: [
      { name: `Fundamentals of ${title}`, summary: "Learn the vocabulary, basic ideas and scope of the topic." },
      `Core principles of ${title}`.includes(" ") ? { name: `Core Principles`, summary: "Understand the central rules, models or ideas." } : { name: "Core Principles", summary: "Understand the central rules, models or ideas." },
      { name: `Applications of ${title}`, summary: "See how the topic is used in practical situations." },
    ],
    applications: [`Practical study and problem solving in ${title}`, "Academic projects", "Professional applications"],
    prerequisites: [
      p("Basic Terminology", "Every new topic becomes easier once its essential vocabulary is familiar.", "provides the language needed to understand explanations", 35, ["Definitions", "Key terms"]),
      p("Foundational Concepts", "Core background ideas reduce the amount of new information learned at once.", "provides the conceptual base for the target topic", 30, ["Core ideas", "Examples"]),
      p("Problem Solving", "Applying a topic requires breaking problems into manageable steps.", "connects theory with practice", 20, ["Reasoning", "Practice"]),
      p("Applications", "Seeing real examples helps connect abstract ideas to outcomes.", "shows why the topic matters", 15, ["Use cases", "Case studies"]),
    ],
    foundations: [f("Definitions", 2, "Basic Terminology"), f("Core ideas", 2, "Foundational Concepts"), f("Reasoning", 2, "Problem Solving")],
    related: [r("Problem Solving", "a transferable skill used when applying the topic"), r("Research", "helps deepen understanding beyond the built-in overview"), r("Practice", "turns concepts into usable knowledge")],
    nextTopics: [n(`Fundamentals of ${title}`, "build the basic vocabulary and ideas first"), n(`Core Principles`, "understand the central mechanisms"), n(`Applications of ${title}`, "connect the theory to practical use")],
    guidance: `For ${title}, begin with terminology and foundational concepts, then learn the core principles and practice them with examples. This offline version does not use an external AI service, so unfamiliar topics receive a general study scaffold.`,
    studySession: { topic: title, subtopics: [`Fundamentals of ${title}`, "Core Principles", `Applications of ${title}`], difficulty: "Medium", time: "2-3 days" },
  };
}

const QUIZZES: Record<string, Quiz> = {
  "Machine Learning": { topic: "Machine Learning", questions: [
    { question: "Which type of learning uses labelled training examples?", options: ["Supervised learning", "Unsupervised learning", "Random learning", "Manual learning"], answerIndex: 0, explanation: "Supervised learning learns from examples that include target labels." },
    { question: "What is a common goal of regression?", options: ["Predict a numerical value", "Sort files", "Encrypt data", "Draw a graph only"], answerIndex: 0, explanation: "Regression models predict continuous numerical outcomes." },
    { question: "Why is a test set used?", options: ["To measure performance on unseen data", "To increase training labels", "To replace preprocessing", "To remove all features"], answerIndex: 0, explanation: "A test set estimates how the trained model generalizes to unseen examples." },
    { question: "Which is an example of unsupervised learning?", options: ["Clustering", "Linear regression with labels", "Spam classification with labels", "Exam marking"], answerIndex: 0, explanation: "Clustering finds groups without requiring target labels." },
    { question: "What does feature engineering do?", options: ["Creates or transforms useful input variables", "Deletes the model", "Changes the CPU", "Encrypts the database"], answerIndex: 0, explanation: "Feature engineering transforms raw data into useful model inputs." },
  ]},
  "Python": { topic: "Python", questions: [
    { question: "Which keyword defines a function in Python?", options: ["def", "func", "function", "define"], answerIndex: 0, explanation: "Python uses the def keyword to define functions." },
    { question: "Which structure stores key-value pairs?", options: ["Dictionary", "Tuple", "Set", "String"], answerIndex: 0, explanation: "A Python dictionary stores values associated with keys." },
    { question: "Which statement repeats while a condition remains true?", options: ["while", "repeat", "loop", "during"], answerIndex: 0, explanation: "The while statement repeats a block while its condition is true." },
    { question: "Which library is commonly used for tabular data analysis?", options: ["Pandas", "Flask", "Pygame", "Tkinter"], answerIndex: 0, explanation: "Pandas provides DataFrame and Series structures for data analysis." },
    { question: "What is a list in Python?", options: ["An ordered mutable collection", "Only a number", "A database", "A compiler"], answerIndex: 0, explanation: "Python lists are ordered collections that can be modified." },
  ]},
  "SQL": { topic: "SQL", questions: [
    { question: "Which command retrieves rows from a table?", options: ["SELECT", "FETCHFILE", "READ", "OPEN"], answerIndex: 0, explanation: "SELECT is used to query data from relational tables." },
    { question: "Which clause filters rows?", options: ["WHERE", "GROUP", "FILTERS", "HAVINGONLY"], answerIndex: 0, explanation: "WHERE filters rows before grouping and aggregation." },
    { question: "Which clause combines rows into groups for aggregation?", options: ["GROUP BY", "ORDER BY", "JOIN BY", "MERGE"], answerIndex: 0, explanation: "GROUP BY forms groups used by aggregate functions." },
    { question: "What does a JOIN do?", options: ["Combines related rows from tables", "Deletes all rows", "Creates a password", "Sorts a single number"], answerIndex: 0, explanation: "JOINs combine related data from multiple tables." },
    { question: "Which is an aggregate function?", options: ["COUNT", "WHERE", "JOIN", "SELECT"], answerIndex: 0, explanation: "COUNT summarizes the number of rows or non-null values." },
  ]},
  "Linear Algebra": { topic: "Linear Algebra", questions: [
    { question: "What is a vector?", options: ["An ordered collection of components", "Only a scalar", "A database row", "A programming loop"], answerIndex: 0, explanation: "A vector is commonly represented as an ordered list of components." },
    { question: "What does matrix multiplication combine?", options: ["Compatible matrices to produce another matrix", "Only two strings", "Two files", "Two databases"], answerIndex: 0, explanation: "Matrix multiplication combines compatible matrices according to row-column products." },
    { question: "What is an eigenvector associated with?", options: ["An eigenvalue and a linear transformation", "A database key", "A programming language", "A probability distribution only"], answerIndex: 0, explanation: "An eigenvector is scaled by a linear transformation, with the scale factor being its eigenvalue." },
    { question: "Which object can represent a system of linear equations?", options: ["A matrix", "A paragraph", "A password", "A file extension"], answerIndex: 0, explanation: "Matrices compactly represent coefficients and constants in linear systems." },
    { question: "Where is linear algebra widely used?", options: ["Machine learning", "Only accounting", "Only music", "Only typing"], answerIndex: 0, explanation: "Machine learning relies heavily on vectors, matrices and linear transformations." },
  ]},
};

export function findOfflineQuiz(topic: string): Quiz {
  const key = Object.keys(QUIZZES).find((k) => k.toLowerCase() === topic.trim().toLowerCase());
  if (key) return structuredClone(QUIZZES[key]!);
  const title = topic.trim().replace(/\s+/g, " ");
  return {
    topic: title,
    questions: [
      { question: `Which statement is the safest first step when learning ${title}?`, options: [`Learn its basic terminology and scope`, "Skip the fundamentals", "Memorize random facts", "Avoid examples"], answerIndex: 0, explanation: "A clear vocabulary and scope make later concepts easier to organize." },
      { question: `Why are examples useful when studying ${title}?`, options: ["They connect ideas to practical situations", "They replace understanding", "They remove the need to practice", "They make every topic identical"], answerIndex: 0, explanation: "Examples connect abstract ideas with concrete situations." },
      { question: `What should usually come before advanced material in ${title}?`, options: ["Foundational concepts", "Random advanced terms", "Unrelated topics", "No preparation"], answerIndex: 0, explanation: "Foundations reduce cognitive load and make advanced material easier to understand." },
      { question: `What is a good way to check your understanding of ${title}?`, options: ["Explain it in your own words and solve examples", "Only reread the title", "Avoid questions", "Memorize one definition"], answerIndex: 0, explanation: "Explaining and applying a concept tests understanding better than passive rereading." },
      { question: `What should you do after learning a core idea in ${title}?`, options: ["Practice it and connect it to related ideas", "Immediately forget it", "Never revisit it", "Only copy notes"], answerIndex: 0, explanation: "Practice and connections help turn isolated information into usable knowledge." },
    ],
  };
}
