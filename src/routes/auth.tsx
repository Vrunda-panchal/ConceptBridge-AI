import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "ConceptBridge" },
      { name: "description", content: "Keep track of your learning progress and quiz results." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-abyss px-6 font-sans text-ink">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-deep/80 p-8 backdrop-blur">
        <Link to="/" className="font-mono text-xs uppercase tracking-[0.25em] text-glow">
          ← ConceptBridge
        </Link>
        <h1 className="mt-5 font-display text-3xl font-semibold text-foreground">Welcome to ConceptBridge</h1>
        <p className="mt-3 text-sm leading-6 text-mist">
          Explore concepts, build learning paths, and keep track of your progress and quiz results.
        </p>
        <Link
          to="/progress"
          className="mt-7 inline-flex rounded-full bg-glow px-5 py-2.5 text-sm font-semibold text-abyss"
        >
          View my progress
        </Link>
      </div>
    </div>
  );
}
