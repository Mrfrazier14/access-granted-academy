import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { scenarios, scorePractice, formatTicket } from "../lib/service-desk-practice.ts";
import { educationLinks, learningPaths } from "../lib/learning-paths.ts";

test("scenario choices have one in-range answer and distinct ids", () => {
  assert.equal(new Set(scenarios.map((s) => s.id)).size, scenarios.length);
  for (const s of scenarios) {
    assert.equal(new Set(s.choices).size, s.choices.length);
    assert.ok(Number.isInteger(s.correct) && s.correct >= 0 && s.correct < s.choices.length);
    assert.ok(s.feedback.length > 30);
  }
});
test("practice scores correctly and ignores unanswered or unknown items", () => {
  assert.equal(scorePractice({}), 0);
  assert.equal(scorePractice({ nonsense: 1 }), 0);
  assert.equal(scorePractice(Object.fromEntries(scenarios.map((s) => [s.id, s.correct]))), scenarios.length);
  assert.equal(scorePractice(Object.fromEntries(scenarios.map((s) => [s.id, (s.correct + 1) % s.choices.length]))), 0);
  assert.equal(scorePractice({ [scenarios[0].id]: scenarios[0].correct }), 1);
});
test("ticket formatter makes missing details explicit and trims input", () => {
  assert.equal(formatTicket({ issue: "", impact: "", evidence: "", next: "" }).match(/Not yet documented/g).length, 4);
  const ticket = formatTicket({ issue: " Example outage ", impact: "Lab A", evidence: "DNS lookup failed", next: "Escalate and update" });
  assert.ok(ticket.includes("Issue: Example outage"));
  assert.ok(ticket.includes("Impact and urgency: Lab A"));
  assert.ok(ticket.includes("Troubleshooting and observations: DNS lookup failed"));
  assert.ok(ticket.includes("Owner, next action and update: Escalate and update"));
});
test("pathways target existing seeded tracks and module anchors", () => {
  const seed = readFileSync(new URL("../prisma/seed.ts", import.meta.url), "utf8");
  const page = readFileSync(new URL("../app/tracks/[slug]/page.tsx", import.meta.url), "utf8");
  assert.ok(page.includes("id={module.slug}"));
  assert.equal(learningPaths.length, 4);
  for (const path of learningPaths) {
    const [route, anchor] = path.href.split("#");
    assert.ok(seed.includes('slug: "' + route.split("/").at(-1) + '"'));
    if (anchor) assert.ok(seed.includes('slug: "' + anchor + '"'));
  }
});
test("education links are unique HTTPS destinations and practice is reachable", () => {
  assert.deepEqual(educationLinks.map((l) => l.name), ["YouTube", "Instagram", "TikTok", "Linktree", "GitHub"]);
  assert.equal(new Set(educationLinks.map((l) => l.href)).size, educationLinks.length);
  for (const link of educationLinks) assert.equal(new URL(link.href).protocol, "https:");
  for (const file of ["../app/page.tsx", "../app/tracks/page.tsx", "../components/Header.tsx"]) {
    assert.ok(readFileSync(new URL(file, import.meta.url), "utf8").includes('"/professional-skills"'));
  }
  assert.ok(existsSync(new URL("../app/professional-skills/page.tsx", import.meta.url)));
});
