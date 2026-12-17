import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { findOfflineConcept } from "./offline-data";

const AnalyzeInput = z.object({
  topic: z.string().min(1).max(120),
  known: z.array(z.string()).max(60).default([]),
  mode: z.enum(["beginner", "student", "advanced"]).default("student"),
});

export type ConceptAnalysis = {
  topic: string;
  definition: string;
  difficulty: string;
  subtopics: { name: string; summary: string }[];
  applications: string[];
  prerequisites: {
    name: string;
    why: string;
    relationship: string;
    weight: number;
    subtopics: string[];
  }[];
  foundations: { name: string; level: number; parent: string }[];
  related: { name: string; relationship: string }[];
  nextTopics: { name: string; why: string }[];
  guidance: string;
  studySession: { topic: string; subtopics: string[]; difficulty: string; time: string };
};

export const analyzeConcept = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => AnalyzeInput.parse(data))
  .handler(async ({ data }): Promise<ConceptAnalysis> => {
    const result = findOfflineConcept(data.topic);

    // Keep the same learner-facing contract as the old AI version while making
    // the result completely local and deterministic.
    const style = data.mode === "beginner"
      ? " Start with simple explanations and everyday examples."
      : data.mode === "advanced"
        ? " When the built-in notes are used, connect each idea to its formal terminology."
        : " Use undergraduate-level terminology and examples.";

    if (data.known.length) {
      const known = new Set(data.known.map((x) => x.toLowerCase()));
      result.guidance += ` You already know ${data.known.length} concept${data.known.length === 1 ? "" : "s"}; focus first on prerequisites that are not marked as known.`;
      result.prerequisites = result.prerequisites.map((item) =>
        known.has(item.name.toLowerCase()) ? { ...item, weight: Math.max(0, item.weight - 5) } : item,
      );
    }
    result.guidance += style;
    return result;
  });
