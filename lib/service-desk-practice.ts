export type Scenario = {
  id: string;
  domain: string;
  situation: string;
  question: string;
  choices: readonly string[];
  correct: number;
  feedback: string;
};

export const scenarios: readonly Scenario[] = [
  {
    id: "listen-first",
    domain: "Communication",
    situation: "A teacher reports that their laptop won't start and says they've been waiting all morning.",
    question: "What should you do first?",
    choices: [
      "Tell them the issue is probably the battery and close the ticket.",
      "Acknowledge the impact, confirm symptoms and timing, then check power and visible indicators safely.",
      "Ask them to send their password so you can troubleshoot remotely.",
    ],
    correct: 1,
    feedback: "Show empathy, ask focused questions and check simple causes before taking action. Never collect passwords.",
  },
  {
    id: "scope-network",
    domain: "Analytical thinking",
    situation: "Three classrooms report failed websites, but one nearby classroom works.",
    question: "Which next step best narrows the scope?",
    choices: [
      "Reinstall Windows on all affected computers.",
      "Restart the entire organization's network without approval.",
      "Compare affected and working devices: network segment, IP configuration, gateway reachability and DNS results.",
    ],
    correct: 2,
    feedback: "Compare observations to distinguish device, segment, gateway and DNS issues. Use low-impact tests before changes.",
  },
  {
    id: "ownership",
    domain: "Ticketing & prioritization",
    situation: "A teaching lab with 25 students cannot connect, while one user's cosmetic display issue has an easy workaround.",
    question: "How should you prioritize the queue?",
    choices: [
      "Assess both impact and urgency against the service desk SLA, prioritize the widespread teaching disruption and communicate next steps.",
      "Always work the newest ticket first regardless of impact.",
      "Ignore the individual ticket because it has a workaround.",
    ],
    correct: 0,
    feedback: "Priority is driven by impact and urgency under the organization's policy. Both tickets still need ownership and updates.",
  },
  {
    id: "escalation",
    domain: "Security & escalation",
    situation: "A user reports entering their password into a suspicious login page. You do not administer the incident-response system.",
    question: "What is the best response?",
    choices: [
      "Forward the suspicious link to everyone for awareness.",
      "Delete their original message and resolve the case.",
      "Follow the security incident process, escalate promptly with relevant facts and avoid unnecessary sensitive details.",
    ],
    correct: 2,
    feedback: "Potential credential compromise requires prompt escalation under approved procedures. Preserve relevant evidence and do not distribute suspicious links.",
  },
  {
    id: "handoff",
    domain: "Documentation",
    situation: "An intermittent application error persists after an approved restart. Another team must investigate.",
    question: "Which escalation note is useful?",
    choices: [
      "Application broken. Please fix ASAP.",
      "Include symptoms, impact, timestamps, reproducible steps, tests and results, what changed, and the requested next step.",
      "Mark resolved because you restarted the system.",
    ],
    correct: 1,
    feedback: "A clear handoff reduces repeat troubleshooting. Distinguish observed evidence from assumptions, and keep ownership until the receiving team accepts.",
  },
  {
    id: "verify-close",
    domain: "Customer service",
    situation: "A user can now sign in after an approved account-access fix.",
    question: "What should happen before closing?",
    choices: [
      "Have the user verify restoration, document what changed and the outcome, and provide a reopen or follow-up route.",
      "Close immediately without checking whether the user can complete their work.",
      "Include the user's credentials in the resolution notes.",
    ],
    correct: 0,
    feedback: "Confirm service restoration, document the resolution without secrets, and explain what to do if the problem returns.",
  },
];

export function scorePractice(answers: Readonly<Record<string, number>>) {
  return scenarios.reduce((score, scenario) => score + (answers[scenario.id] === scenario.correct ? 1 : 0), 0);
}

export function formatTicket(fields: { issue: string; impact: string; evidence: string; next: string }) {
  const safe = (value: string) => value.trim() || "Not yet documented";
  return [
    "PRACTICE TICKET — FICTIONAL DATA ONLY",
    "Issue: " + safe(fields.issue),
    "Impact and urgency: " + safe(fields.impact),
    "Troubleshooting and observations: " + safe(fields.evidence),
    "Owner, next action and update: " + safe(fields.next),
  ].join("\n");
}
