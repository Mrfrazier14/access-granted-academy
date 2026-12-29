// AI-assisted portfolio exercise: pure domain logic, no database or HTTP dependencies.
export type Question = {
  id: string;
  choices: readonly { id: string; isCorrect: boolean }[];
};

export type Grade =
  | { ok: true; score: number; totalPoints: number; results: Record<string, boolean> }
  | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// The trusted question definition comes from the server, not submissions.
export function gradeSubmission(questions: readonly Question[], payload: unknown): Grade {
  if (questions.length === 0) return { ok: false, error: "Quiz has no questions" };
  if (!isRecord(payload) || !isRecord(payload.answers)) {
    return { ok: false, error: "Answers must be an object" };
  }

  const answers = payload.answers;
  const keys = Object.keys(answers);
  if (keys.length !== questions.length) {
    return { ok: false, error: "Answer every question exactly once" };
  }

  const checked: [string, boolean][] = [];
  for (const question of questions) {
    if (!Object.prototype.hasOwnProperty.call(answers, question.id)) {
      return { ok: false, error: "Missing or unknown question" };
    }
    const selected = answers[question.id];
    if (typeof selected !== "string" || selected.length === 0) {
      return { ok: false, error: "Choice must be a nonempty string" };
    }
    const choice = question.choices.find((item) => item.id === selected);
    if (!choice) return { ok: false, error: "Choice does not belong to question" };
    checked.push([question.id, choice.isCorrect]);
  }

  return {
    ok: true,
    score: checked.filter(([, correct]) => correct).length,
    totalPoints: questions.length,
    results: Object.fromEntries(checked),
  };
}
