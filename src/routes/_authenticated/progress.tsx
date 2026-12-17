import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/_authenticated/progress")({
  head: () => ({
    meta: [
      { title: "My progress — ConceptBridge" },
      { name: "description", content: "Your concepts, explored topics and quiz history." },
    ],
  }),
  component: Progress,
});

type Known = { id: string; concept: string };
type Exploration = { id: string; topic: string; readiness: number; created_at: string };
type QuizAttempt = { id: string; topic: string; score: number; total: number; created_at: string };

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function Progress() {
  const navigate = useNavigate();
  const [known, setKnown] = useState<Known[]>([]);
  const [explored, setExplored] = useState<Exploration[]>([]);
  const [quizzes, setQuizzes] = useState<QuizAttempt[]>([]);

  const load = () => {
    const concepts = read<string[]>("conceptbridge.known", []);
    setKnown(concepts.map((concept, i) => ({ id: `${concept}-${i}`, concept })));
    setExplored(read<Exploration[]>("conceptbridge.explorations", []));
    setQuizzes(read<QuizAttempt[]>("conceptbridge.quizzes", []));
  };

  useEffect(() => {
    load();
  }, []);

  const removeKnown = (id: string) => {
    const next = known.filter((k) => k.id !== id);
    setKnown(next);
    localStorage.setItem("conceptbridge.known", JSON.stringify(next.map((k) => k.concept)));
  };

  const clearLocalData = () => {
    localStorage.removeItem("conceptbridge.known");
    localStorage.removeItem("conceptbridge.explorations");
    localStorage.removeItem("conceptbridge.quizzes");
    load();
  };

  const avg = quizzes.length
    ? Math.round((quizzes.reduce((s, q) => s + q.score / q.total, 0) / quizzes.length) * 100)
    : null;

  return (
    <div className="min-h-screen bg-abyss font-sans text-ink">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <header className="flex items-center justify-between">
          <Link to="/" className="font-display text-lg font-semibold text-foreground">
            ← ConceptBridge
          </Link>
          <span className="rounded-full border border-glow/30 bg-glow/10 px-3 py-1.5 text-xs text-glow">
            Your progress
          </span>
        </header>

        <h1 className="mt-10 font-display text-4xl font-semibold text-foreground">My progress</h1>
        <p className="mt-2 max-w-2xl text-sm text-mist">
          Your learning activity and quiz history are saved on this device.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Concepts known" value={known.length} />
          <Stat label="Topics explored" value={explored.length} />
          <Stat label="Avg quiz score" value={avg === null ? "—" : `${avg}%`} />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card title="Explored topics">
            {explored.length ? (
              <ul className="space-y-2">
                {explored.map((e) => (
                  <li key={e.id} className="flex items-center justify-between text-sm">
                    <Link to="/" search={{ topic: e.topic }} className="text-foreground hover:text-glow">
                      {e.topic}
                    </Link>
                    <span className="font-mono text-xs text-mist">ready {e.readiness}%</span>
                  </li>
                ))}
              </ul>
            ) : <Empty />}
          </Card>

          <Card title="Quiz history">
            {quizzes.length ? (
              <ul className="space-y-2">
                {quizzes.map((q) => (
                  <li key={q.id} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{q.topic}</span>
                    <span className="font-mono text-xs text-glow">{q.score}/{q.total}</span>
                  </li>
                ))}
              </ul>
            ) : <Empty />}
          </Card>
        </div>

        <Card title="Concepts I know" className="mt-6">
          {known.length ? (
            <div className="flex flex-wrap gap-2">
              {known.map((k) => (
                <button
                  key={k.id}
                  onClick={() => removeKnown(k.id)}
                  title="Remove"
                  className="rounded-full border border-glow/30 bg-glow/10 px-3 py-1 text-xs text-glow hover:border-coral/50 hover:text-coral"
                >
                  {k.concept} ×
                </button>
              ))}
            </div>
          ) : <Empty />}
        </Card>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => navigate({ to: "/" })}
            className="rounded-full bg-glow px-5 py-2.5 text-sm font-semibold text-abyss"
          >
            Explore more topics
          </button>
          <button
            onClick={clearLocalData}
            className="rounded-full border border-coral/30 px-5 py-2.5 text-sm text-coral hover:bg-coral/10"
          >
            Clear progress
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-deep/70 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-white/10 bg-deep/70 p-6 ${className}`}><h2 className="mb-4 font-display text-lg font-semibold text-foreground">{title}</h2>{children}</section>;
}
function Empty() { return <p className="text-sm text-mist">Nothing yet — explore a topic to get started.</p>; }
