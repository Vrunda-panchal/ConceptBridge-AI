import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { analyzeConcept, type ConceptAnalysis } from "@/lib/concept.functions";
import { generateQuiz, type Quiz } from "@/lib/quiz.functions";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { topic?: string } =>
    typeof s["topic"] === "string" && s["topic"] ? { topic: s["topic"] } : {},
  head: () => ({
    meta: [
      { title: "ConceptBridge — Concept Explorer" },
      {
        name: "description",
        content:
          "Enter any topic and get its prerequisites, why they matter, a concept map, your knowledge gaps and a personalized learning path.",
      },
      { property: "og:title", content: "ConceptBridge AI — See how every concept connects" },
      {
        property: "og:description",
        content:
          "Explore concepts, prerequisites, learning paths and quizzes in one place.",
      },
    ],
  }),
  component: Index,
});

type Mode = "beginner" | "student" | "advanced";

const SUGGESTIONS = [
  "Machine Learning",
  "Organic Chemistry",
  "Constitutional Law",
  "Music Theory",
  "Financial Accounting",
  "Quantum Mechanics",
];

const STORAGE_KEY = "conceptbridge.known";

function Index() {
  const search = Route.useSearch();
  const [input, setInput] = useState(search.topic ?? "Machine Learning");
  const [mode, setMode] = useState<Mode>("student");
  const [known, setKnown] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<ConceptAnalysis | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setKnown(JSON.parse(raw) as string[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(known));
    } catch {
      /* ignore */
    }
  }, [known]);

  const autoRan = useRef(false);
  useEffect(() => {
    if (search.topic && !autoRan.current) {
      autoRan.current = true;
      explore(search.topic);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.topic]);

  const run = useServerFn(analyzeConcept);
  const mutation = useMutation({
    mutationFn: (vars: { topic: string; mode: Mode; known: string[] }) =>
      run({ data: vars }),
    onSuccess: (result) => {
      setAnalysis(result);
      setSelected(result.prerequisites[0]?.name ?? null);
      setHistory((h) => [result.topic, ...h.filter((t) => t !== result.topic)].slice(0, 8));
      try {
        const explorations = JSON.parse(localStorage.getItem("conceptbridge.explorations") ?? "[]") as Array<{ id: string; topic: string; readiness: number; created_at: string }>;
        const total = result.prerequisites.reduce((sum, item) => sum + (item.weight || 0), 0) || 100;
        const have = result.prerequisites
          .filter((item) => known.some((k) => k.toLowerCase() === item.name.toLowerCase()))
          .reduce((sum, item) => sum + (item.weight || 0), 0);
        explorations.unshift({ id: crypto.randomUUID(), topic: result.topic, readiness: Math.round((have / total) * 100), created_at: new Date().toISOString() });
        localStorage.setItem("conceptbridge.explorations", JSON.stringify(explorations.slice(0, 30)));
      } catch { /* ignore */ }
      if (typeof document !== "undefined") {
        document.getElementById("result")?.scrollIntoView({ behavior: "smooth" });
      }
    },
  });

  const explore = (topic: string) => {
    const t = topic.trim();
    if (!t) return;
    setInput(t);
    mutation.mutate({ topic: t, mode, known });
  };

  const isKnown = (name: string) =>
    known.some((k) => k.toLowerCase() === name.trim().toLowerCase());

  const toggleKnown = (name: string) => {
    const has = known.some((k) => k.toLowerCase() === name.toLowerCase());
    setKnown((prev) =>
      has ? prev.filter((k) => k.toLowerCase() !== name.toLowerCase()) : [...prev, name],
    );
  };

  const readiness = useMemo(() => {
    if (!analysis || analysis.prerequisites.length === 0) return 0;
    const total = analysis.prerequisites.reduce((s, p) => s + (p.weight || 0), 0) || 100;
    const have = analysis.prerequisites
      .filter((p) => isKnown(p.name))
      .reduce((s, p) => s + (p.weight || 0), 0);
    return Math.round((have / total) * 100);
  }, [analysis, known]);

  const gaps = analysis?.prerequisites.filter((p) => !isKnown(p.name)) ?? [];
  const ready = analysis?.prerequisites.filter((p) => isKnown(p.name)) ?? [];
  const selectedPrereq =
    analysis?.prerequisites.find((p) => p.name === selected) ?? analysis?.prerequisites[0] ?? null;

  return (
    <div className="min-h-screen bg-abyss font-sans text-ink antialiased selection:bg-glow/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-glow/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 h-[560px] w-[560px] rounded-full bg-ember/10 blur-[140px]" />
        <div className="absolute -bottom-40 left-1/4 h-[520px] w-[520px] rounded-full bg-coral/[0.06] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="flex items-center justify-between pt-8">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-glow to-ember shadow-[0_0_24px_-4px_var(--glow)]">
              <span className="font-display text-lg font-bold text-abyss">C</span>
            </div>
            <div>
              <p className="font-display text-base font-semibold leading-none tracking-tight text-white">
                ConceptBridge
              </p>
              
            </div>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#topic" className="text-sm font-medium text-mist transition-colors hover:text-white">
              Topic Explorer
            </a>
            <a href="#map" className="text-sm font-medium text-mist transition-colors hover:text-white">
              Concept Map
            </a>
            <a href="#path" className="text-sm font-medium text-mist transition-colors hover:text-white">
              Learning Path
            </a>
            <a href="#readiness" className="text-sm font-medium text-mist transition-colors hover:text-white">
              Readiness
            </a>
          </nav>
          <Link
            to="/progress"
            className="rounded-full border border-glow/40 bg-glow/10 px-4 py-2 text-sm font-medium text-glow transition-colors hover:bg-glow/20"
          >
            My progress
          </Link>
        </header>

        {/* hero / topic explorer */}
        <section id="topic" className="pt-20 pb-24 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-mist">
            <span className="size-1.5 rounded-full bg-glow shadow-[0_0_8px_var(--glow)]" />
            Explore a concept
          </div>
          <h1 className="mx-auto mt-8 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
            See how every <span className="text-glow">concept</span> connects
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-mist md:text-lg">
            Discover prerequisites, related concepts, applications and a practical learning path for any topic.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              explore(input);
            }}
            className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left">
              <span className="text-glow">›</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter any topic…"
                className="w-full bg-transparent font-display text-lg text-white placeholder:text-mist/60 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-2xl bg-gradient-to-r from-glow to-ember px-7 py-4 font-display text-base font-semibold text-abyss shadow-[0_0_30px_-6px_var(--glow)] disabled:opacity-60"
            >
              {mutation.isPending ? "Mapping…" : "Explore"}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-mist">
            <span className="font-mono uppercase tracking-widest text-mist/70">Try</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => explore(s)}
                className="rounded-full border border-white/10 px-3 py-1 transition-colors hover:border-glow/40 hover:text-white"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-mist/70">
              Explanation mode
            </span>
            {(["beginner", "student", "advanced"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${
                  mode === m
                    ? "border-glow/50 bg-glow/10 text-glow"
                    : "border-white/10 text-mist hover:text-white"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-mist">
              <span className="font-mono uppercase tracking-widest text-mist/70">Recent</span>
              {history.map((h) => (
                <button
                  key={h}
                  onClick={() => explore(h)}
                  className="rounded-full border border-white/10 px-3 py-1 hover:text-white"
                >
                  {h}
                </button>
              ))}
            </div>
          )}

          {mutation.isError && (
            <p className="mx-auto mt-8 max-w-xl rounded-2xl border border-coral/30 bg-coral/[0.07] px-5 py-4 text-sm text-coral">
              {(mutation.error as Error).message}
            </p>
          )}
        </section>

        <div id="result" />

        {mutation.isPending && !analysis && (
          <section className="pb-24">
            <div className="animate-pulse rounded-3xl border border-white/10 bg-gradient-to-b from-mid/40 to-deep/40 p-10">
              <div className="h-4 w-40 rounded bg-white/10" />
              <div className="mt-4 h-8 w-72 rounded bg-white/10" />
              <div className="mt-6 h-3 w-full rounded bg-white/5" />
              <div className="mt-2 h-3 w-2/3 rounded bg-white/5" />
            </div>
          </section>
        )}

        {analysis && (
          <>
            {/* topic explorer card */}
            <section className="pb-24">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-mid/40 to-deep/40 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">
                      Concept Analysis Engine
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                      {analysis.topic}
                    </h2>
                  </div>
                  <span className="rounded-full border border-ember/40 bg-ember/10 px-3 py-1 font-mono text-xs text-ember">
                    Difficulty · {analysis.difficulty}
                  </span>
                </div>
                <p className="mt-4 max-w-2xl text-mist">{analysis.definition}</p>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-abyss/40 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-coral">
                      Prerequisites
                    </p>
                    <ul className="mt-3 space-y-2 text-sm">
                      {analysis.prerequisites.map((p) => (
                        <li key={p.name}>
                          <button
                            onClick={() => toggleKnown(p.name)}
                            className="flex w-full items-center gap-2 text-left transition-colors hover:text-white"
                          >
                            <span className={isKnown(p.name) ? "text-glow" : "text-coral"}>
                              {isKnown(p.name) ? "✓" : "✗"}
                            </span>
                            <span className={isKnown(p.name) ? "text-mist" : "text-ink"}>{p.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-mist/60">
                      Tap to mark as known
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-abyss/40 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-ember">Subtopics</p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      {analysis.subtopics.map((s) => (
                        <li key={s.name}>
                          {s.name}
                          <span className="block text-xs text-mist">{s.summary}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-abyss/40 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-glow">Used in</p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      {analysis.applications.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* concept map */}
            <section id="map" className="pb-24">
              <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-glow">
                Concept Relationship Explorer
              </p>
              <h2 className="mt-2 text-center font-display text-3xl font-semibold text-white">
                How the concepts connect
              </h2>
              <div className="mt-10 rounded-3xl border border-white/10 bg-deep/30 p-6 md:p-10">
                <div className="flex flex-col items-center">
                  <div className="relative rounded-2xl border border-glow/50 bg-glow/10 px-8 py-4 shadow-[0_0_40px_-8px_var(--glow)]">
                    <span className="font-display text-lg font-semibold text-white">{analysis.topic}</span>
                  </div>
                  <span className="my-3 h-8 w-px bg-gradient-to-b from-glow/60 to-ember/60" />
                  <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
                    {analysis.prerequisites.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => setSelected(p.name)}
                        className={`rounded-2xl border bg-abyss/50 p-5 text-left transition-colors ${
                          selected === p.name ? "border-glow/50" : "border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-semibold text-white">{p.name}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              isKnown(p.name) ? "bg-glow/15 text-glow" : "bg-coral/15 text-coral"
                            }`}
                          >
                            {isKnown(p.name) ? "known" : "gap"}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-mist">{p.relationship}</p>
                      </button>
                    ))}
                  </div>

                  {analysis.foundations.length > 0 && (
                    <>
                      <span className="my-3 h-8 w-px bg-gradient-to-b from-ember/60 to-coral/40" />
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist/70">
                        Deeper foundations
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {analysis.foundations.map((f) => (
                          <button
                            key={`${f.name}-${f.parent}`}
                            onClick={() => explore(f.name)}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-mist transition-colors hover:border-glow/40 hover:text-white"
                          >
                            L{f.level} · {f.name}
                            <span className="ml-2 text-mist/50">→ {f.parent}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {selectedPrereq && (
                  <div className="mt-8 rounded-2xl border border-white/10 bg-abyss/50 p-6">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-coral">
                      {selectedPrereq.name} → {analysis.topic}
                    </p>
                    <p className="mt-3 text-sm text-ink">{selectedPrereq.why}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedPrereq.subtopics.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-mist"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => explore(selectedPrereq.name)}
                      className="mt-5 rounded-full border border-glow/40 bg-glow/10 px-4 py-2 text-xs font-medium text-glow transition-colors hover:bg-glow/20"
                    >
                      Explore {selectedPrereq.name}
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* learning path + readiness */}
            <section id="path" className="pb-24">
              <div className="grid gap-8 lg:grid-cols-5">
                <div id="readiness" className="lg:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">
                    Personalization Engine
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                    Your learning path
                  </h2>
                  <div className="mt-8 space-y-3">
                    {analysis.prerequisites.map((p, i) => {
                      const done = isKnown(p.name);
                      const tone = done ? "glow" : i % 2 === 0 ? "coral" : "ember";
                      return (
                        <div key={p.name}>
                          <div
                            className={`flex gap-4 rounded-2xl border p-5 ${
                              tone === "glow"
                                ? "border-glow/30 bg-glow/[0.06]"
                                : tone === "coral"
                                  ? "border-coral/30 bg-coral/[0.06]"
                                  : "border-ember/30 bg-ember/[0.06]"
                            }`}
                          >
                            <div
                              className={`grid size-9 shrink-0 place-items-center rounded-xl font-display font-bold ${
                                tone === "glow"
                                  ? "bg-glow/20 text-glow"
                                  : tone === "coral"
                                    ? "bg-coral/20 text-coral"
                                    : "bg-ember/20 text-ember"
                              }`}
                            >
                              {i + 1}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-display text-lg font-semibold text-white">
                                  {p.name}
                                </span>
                                <span
                                  className={`font-mono text-[10px] uppercase tracking-widest ${
                                    done ? "text-glow" : tone === "coral" ? "text-coral" : "text-ember"
                                  }`}
                                >
                                  {done ? "revise" : "learn"}
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-mist">{p.subtopics.join(" · ")}</p>
                            </div>
                          </div>
                          <span className="block h-5 w-px bg-gradient-to-b from-white/30 to-white/10 pl-[52px]" />
                        </div>
                      );
                    })}
                    <div className="flex gap-4 rounded-2xl border border-white/20 bg-white/[0.05] p-5">
                      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15 font-display font-bold text-white">
                        {analysis.prerequisites.length + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-lg font-semibold text-white">
                            {analysis.topic}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-mist">
                            target
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-mist">
                          {analysis.subtopics.map((s) => s.name).join(" · ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* knowledge gaps */}
                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-coral/25 bg-coral/[0.05] p-5">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-coral">
                        Knowledge gaps
                      </p>
                      <ul className="mt-3 space-y-1 text-sm text-ink">
                        {gaps.length ? (
                          gaps.map((g) => (
                            <li key={g.name}>
                              {g.name}
                              <span className="ml-2 font-mono text-[11px] text-coral">{g.weight}%</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-mist">No gaps — you're ready.</li>
                        )}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-glow/25 bg-glow/[0.05] p-5">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-glow">Ready</p>
                      <ul className="mt-3 space-y-1 text-sm text-ink">
                        {ready.length ? (
                          ready.map((g) => <li key={g.name}>{g.name}</li>)
                        ) : (
                          <li className="text-mist">Nothing marked as known yet.</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* what to learn next */}
                  <div className="mt-5 rounded-2xl border border-white/10 bg-deep/40 p-6">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-ember">
                      What can I learn next?
                    </p>
                    <ul className="mt-4 space-y-4">
                      {analysis.nextTopics.map((n) => (
                        <li key={n.name}>
                          <button
                            onClick={() => explore(n.name)}
                            className="font-display text-base font-semibold text-white hover:text-glow"
                          >
                            {n.name} →
                          </button>
                          <p className="mt-1 text-sm text-mist">{n.why}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {analysis.related.length > 0 && (
                    <div className="mt-5 rounded-2xl border border-white/10 bg-deep/40 p-6">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-glow">
                        Related concepts
                      </p>
                      <ul className="mt-4 space-y-3">
                        {analysis.related.map((r) => (
                          <li key={r.name}>
                            <button
                              onClick={() => explore(r.name)}
                              className="text-sm font-semibold text-white hover:text-glow"
                            >
                              {r.name}
                            </button>
                            <p className="text-sm text-mist">{r.relationship}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-2">
                  <div className="sticky top-8 rounded-3xl border border-white/10 bg-gradient-to-b from-mid/40 to-deep/40 p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">
                      Learning Readiness
                    </p>
                    <p className="mt-1 text-sm text-mist">Target · {analysis.topic}</p>
                    <div className="mt-6 flex items-end gap-3">
                      <span className="font-display text-6xl font-semibold leading-none text-white">
                        {readiness}
                      </span>
                      <span className="mb-1 font-display text-2xl text-glow">%</span>
                    </div>
                    <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-abyss/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-glow to-ember shadow-[0_0_18px_-2px_var(--glow)] transition-[width] duration-500"
                        style={{ width: `${readiness}%` }}
                      />
                    </div>
                    <p className="mt-4 text-sm text-mist">{analysis.guidance}</p>
                    <div className="mt-6 space-y-3">
                      {analysis.prerequisites.map((p) => (
                        <label
                          key={p.name}
                          className="flex cursor-pointer items-center justify-between text-sm"
                        >
                          <span className={isKnown(p.name) ? "text-ink" : "text-mist"}>{p.name}</span>
                          <span className="flex items-center gap-3">
                            <span
                              className={`font-mono text-xs ${isKnown(p.name) ? "text-glow" : "text-coral"}`}
                            >
                              {isKnown(p.name) ? `${p.weight}%` : "0%"}
                            </span>
                            <input
                              type="checkbox"
                              checked={isKnown(p.name)}
                              onChange={() => toggleKnown(p.name)}
                              className="size-4 accent-[var(--glow)]"
                            />
                          </span>
                        </label>
                      ))}
                    </div>

                    <div className="mt-7 rounded-2xl border border-white/10 bg-abyss/40 p-5">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-ember">
                        Next study session
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold text-white">
                        {gaps[0]?.name ?? analysis.studySession.topic}
                      </p>
                      <p className="mt-2 text-sm text-mist">
                        {(gaps[0]?.subtopics ?? analysis.studySession.subtopics).join(" · ")}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-mist/70">
                        {analysis.studySession.difficulty} · {analysis.studySession.time}
                      </p>
                    </div>

                    <button
                      onClick={() => explore(gaps[0]?.name ?? analysis.topic)}
                      className="mt-7 w-full rounded-2xl bg-gradient-to-r from-glow to-ember py-3 font-display text-sm font-semibold text-abyss"
                    >
                      {gaps[0] ? `Begin Step 1 · ${gaps[0].name}` : `Dive into ${analysis.topic}`}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <QuizSection
              key={analysis.topic}
              topic={analysis.topic}
              mode={mode}
              onFinish={(score, total) => {
                try {
                  const history = JSON.parse(localStorage.getItem("conceptbridge.quizzes") ?? "[]") as Array<{ id: string; topic: string; score: number; total: number; created_at: string }>;
                  history.unshift({ id: crypto.randomUUID(), topic: analysis.topic, score, total, created_at: new Date().toISOString() });
                  localStorage.setItem("conceptbridge.quizzes", JSON.stringify(history.slice(0, 30)));
                } catch { /* ignore */ }
              }}
            />
          </>

        )}

        <footer className="flex flex-col items-center gap-3 border-t border-white/10 py-12 text-center">
          <div className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-glow to-ember">
            <span className="font-display text-sm font-bold text-abyss">C</span>
          </div>
          <p className="font-display text-sm font-semibold text-white">ConceptBridge</p>
          <p className="max-w-md text-sm text-mist">
            Transform disconnected topics into a living knowledge network.
          </p>
        </footer>
      </div>
    </div>
  );
}

function QuizSection({
  topic,
  mode,
  onFinish,
}: {
  topic: string;
  mode: Mode;
  onFinish: (score: number, total: number) => Promise<void> | void;
}) {
  const make = useServerFn(generateQuiz);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const quiz = useMutation({
    mutationFn: () => make({ data: { topic, mode } }),
    onSuccess: () => {
      setAnswers({});
      setSubmitted(false);
    },
  });
  const q: Quiz | undefined = quiz.data;
  const score = q ? q.questions.filter((x, i) => answers[i] === x.answerIndex).length : 0;

  return (
    <section id="quiz" className="py-16">
      <div className="rounded-3xl border border-white/10 bg-deep/70 p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ember">Check yourself</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">Quiz · {topic}</h2>
            <p className="mt-1 text-sm text-mist">Your quiz results are saved for you.</p>
          </div>
          <button
            onClick={() => quiz.mutate()}
            disabled={quiz.isPending}
            className="rounded-full bg-glow px-5 py-2.5 text-sm font-semibold text-abyss disabled:opacity-60"
          >
            {quiz.isPending ? "Writing questions…" : q ? "New quiz" : "Start 5-question quiz"}
          </button>
        </div>
        {quiz.error && <p className="mt-4 text-sm text-coral">{(quiz.error as Error).message}</p>}
        {q && (
          <div className="mt-8 space-y-6">
            {q.questions.map((x, i) => (
              <div key={i}>
                <p className="font-medium text-foreground">
                  {i + 1}. {x.question}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {x.options.map((o, j) => {
                    const chosen = answers[i] === j;
                    const state = submitted
                      ? j === x.answerIndex
                        ? "border-glow bg-glow/15 text-glow"
                        : chosen
                          ? "border-coral bg-coral/10 text-coral"
                          : "border-white/10 text-mist"
                      : chosen
                        ? "border-ember bg-ember/15 text-foreground"
                        : "border-white/10 text-mist hover:border-white/30";
                    return (
                      <button
                        key={j}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                        className={`rounded-xl border px-4 py-2.5 text-left text-sm ${state}`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
                {submitted && <p className="mt-2 text-xs text-mist">{x.explanation}</p>}
              </div>
            ))}
            {submitted ? (
              <p className="font-display text-xl text-foreground">
                You scored <span className="text-glow">{score}/{q.questions.length}</span>
              </p>
            ) : (
              <button
                disabled={Object.keys(answers).length < q.questions.length}
                onClick={() => {
                  setSubmitted(true);
                  void onFinish(score, q.questions.length);
                }}
                className="rounded-full bg-gradient-to-r from-glow to-ember px-6 py-2.5 text-sm font-semibold text-abyss disabled:opacity-40"
              >
                Check answers
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
