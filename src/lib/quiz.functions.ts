import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { findOfflineQuiz } from "./offline-data";

export type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};
export type Quiz = { topic: string; questions: QuizQuestion[] };

export const generateQuiz = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        topic: z.string().trim().min(1).max(120),
        mode: z.enum(["beginner", "student", "advanced"]).default("student"),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<Quiz> => findOfflineQuiz(data.topic));
