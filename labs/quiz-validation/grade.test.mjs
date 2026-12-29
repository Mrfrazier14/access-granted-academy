import { strict as assert } from "node:assert";
import { test } from "node:test";
import { gradeSubmission } from "./grade.mts";

const quiz = [
  { id: "q1", choices: [{ id: "a", isCorrect: true }, { id: "b", isCorrect: false }] },
  { id: "q2", choices: [{ id: "c", isCorrect: false }, { id: "d", isCorrect: true }] },
];

test("grades two correct choices without trusting a client score", () => {
  assert.deepEqual(gradeSubmission(quiz, { answers: { q1: "a", q2: "d" }, score: 999 }), {
    ok: true, score: 2, totalPoints: 2, results: { q1: true, q2: true },
  });
});

test("grades valid incorrect choices", () => {
  assert.deepEqual(gradeSubmission(quiz, { answers: { q1: "b", q2: "d" } }), {
    ok: true, score: 1, totalPoints: 2, results: { q1: false, q2: true },
  });
});

for (const [name, payload] of [
  ["null body", null],
  ["array body", []],
  ["missing answers", {}],
  ["null answers", { answers: null }],
  ["array answers", { answers: ["a", "d"] }],
  ["incomplete answer map", { answers: { q1: "a" } }],
  ["unknown question", { answers: { q1: "a", other: "d" } }],
  ["extra question", { answers: { q1: "a", q2: "d", other: "a" } }],
  ["non-string answer", { answers: { q1: 42, q2: "d" } }],
  ["empty answer", { answers: { q1: "", q2: "d" } }],
  ["cross-question choice", { answers: { q1: "d", q2: "d" } }],
]) {
  test("rejects " + name, () => assert.equal(gradeSubmission(quiz, payload).ok, false));
}
test("rejects an empty quiz", () => {
  assert.equal(gradeSubmission([], { answers: {} }).ok, false);
});
