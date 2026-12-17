# ConceptBridge — Offline

ConceptBridge is a local-first concept explorer. This version does **not** require Lovable AI, Gemini, OpenAI, Supabase, API keys, accounts, or an internet connection while the app is running locally.

## What changed

- Replaced the remote AI concept analysis with a built-in offline knowledge base.
- Added a general offline study scaffold for topics that are not in the built-in knowledge base.
- Replaced AI-generated quizzes with a local quiz bank and a generic offline quiz for unknown topics.
- Known concepts, explored topics, readiness and quiz scores are stored in browser `localStorage`.
- Removed the Supabase authentication requirement from the app.
- Removed external Google Fonts loading so the app does not request fonts from the internet.

## Run locally

Node.js and npm are required once to install the project dependencies.

```sh
npm install
npm run dev
```

Then open the local URL shown by Vite, usually `http://localhost:5173`.

After the dependencies are installed, the ConceptBridge features themselves make no external API calls.

## Offline knowledge base

The built-in knowledge base includes detailed entries for common topics such as Machine Learning, Python, SQL, Statistics, Linear Algebra, Algorithms, Data Structures, Deep Learning, Artificial Intelligence, Organic Chemistry, Music Theory, Financial Accounting, Quantum Mechanics and Constitutional Law.

For an unfamiliar topic, ConceptBridge provides a general local study scaffold rather than an AI-generated answer.
