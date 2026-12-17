# ConceptBridge AI

### Explore concepts. Understand connections. Build your learning path.

ConceptBridge AI is an interactive learning assistant designed to help students understand how technical concepts connect. Instead of learning topics in isolation, users can explore the prerequisites, related concepts, applications, and recommended next steps for a subject.

The project focuses on making learning more structured by helping students identify what they already know, understand knowledge gaps, and plan what to learn next.

## Key Features

- **Topic Explorer:** Explore subjects such as Machine Learning, Python, Statistics, Linear Algebra, Data Structures, and more.
- **Prerequisite Mapping:** Discover the foundational concepts required to understand a selected topic.
- **Concept Relationships:** Explore how different subjects and concepts are connected.
- **Learning Path:** Get recommended subtopics and suggestions for what to study next.
- **Real-World Applications:** Understand how concepts are used in practical scenarios.
- **Learning Readiness:** Mark prerequisites as known and track your readiness for a topic.
- **Quiz Module:** Test your understanding through topic-based quizzes.
- **Progress Tracking:** View explored topics, known concepts, and quiz history.
- **Multiple Explanation Modes:** Choose Beginner, Student, or Advanced mode.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Framework | TanStack Start, TanStack Router |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Components | Radix UI, Lucide React |
| Data Storage | Browser Local Storage |
| Validation | Zod |

## How It Works

1. Enter a topic you want to learn.
2. Explore its definition, prerequisites, subtopics, and related concepts.
3. Mark the concepts you already understand.
4. Review your learning readiness and identify knowledge gaps.
5. Follow the suggested learning path and test your understanding with quizzes.
6. Track your learning activity through the progress section.

## Project Architecture

```text
ConceptBridge-AI/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── ui/
│   ├── hooks/
│   ├── integrations/
│   ├── lib/
│   │   ├── concept.functions.ts
│   │   ├── quiz.functions.ts
│   │   └── offline-data.ts
│   ├── routes/
│   ├── router.tsx
│   ├── server.ts
│   └── styles.css
│
├── drizzle/
├── supabase/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Vrunda-panchal/ConceptBridge-AI.git
```

**2. Navigate to the project directory**

```bash
cd ConceptBridge-AI
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint |

## Current Implementation

The uploaded version uses a built-in offline knowledge base and local quiz bank. It does not currently use an external generative AI API such as Gemini or OpenAI.

- Concept information and quiz questions are provided through locally defined data.
- Unfamiliar topics receive a general study scaffold.
- Learning progress and quiz information are stored in browser Local Storage.
- The application does not require external AI API keys to run locally.

## Learning Outcomes

Through this project, I explored:

- Building interactive applications using React and TypeScript.
- Organizing information into structured knowledge representations.
- Designing prerequisite and concept relationships.
- Implementing learning-readiness and progress-tracking logic.
- Creating reusable UI components and a responsive interface.
- Working with a modern frontend development stack.

## Future Scope

- Integrate a Large Language Model (LLM) for dynamic concept explanations.
- Implement Retrieval-Augmented Generation (RAG) using curated educational resources.
- Generate personalized learning paths based on a student's knowledge level.
- Add interactive visual concept graphs.
- Expand quizzes and learning analytics.

## Repository

**GitHub:** [ConceptBridge AI](https://github.com/Vrunda-panchal/ConceptBridge-AI)

---

*Developed as an academic project with a focus on structured learning, concept discovery, and educational technology.*
