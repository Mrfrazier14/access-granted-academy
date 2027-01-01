"use client";

import { useState } from "react";
import { formatTicket, scenarios, scorePractice } from "@/lib/service-desk-practice";

const blank = { issue: "", impact: "", evidence: "", next: "" };

export default function ServiceDeskPractice() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [fields, setFields] = useState(blank);
  const answered = scenarios.filter((scenario) => answers[scenario.id] !== undefined).length;
  const score = scorePractice(answers);
  const ticket = formatTicket(fields);

  return (
    <>
      <div className="practice-progress" role="status" aria-live="polite">
        <span>{answered} of {scenarios.length} scenarios attempted</span>
        <strong>{score} correct</strong>
      </div>
      <div className="grid grid-2 practice-grid">
        {scenarios.map((scenario) => {
          const selection = answers[scenario.id];
          return (
            <fieldset className="card practice-card" key={scenario.id}>
              <legend>{scenario.domain}</legend>
              <p>{scenario.situation}</p>
              <h3>{scenario.question}</h3>
              {scenario.choices.map((choice, index) => (
                <button type="button" key={choice} aria-pressed={selection === index}
                  onClick={() => setAnswers((previous) => ({ ...previous, [scenario.id]: index }))}
                  className={"practice-choice" + (selection === index ? (index === scenario.correct ? " choice-correct" : " choice-review") : "")}>
                  {choice}
                </button>
              ))}
              {selection !== undefined && (
                <p className="practice-feedback" role="status">
                  <strong>{selection === scenario.correct ? "Correct. " : "Try again. "}</strong>{scenario.feedback}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>
      <button className="btn btn-outline" type="button" onClick={() => setAnswers({})}>Reset scenarios</button>
      <div className="ticket-workspace" id="ticket-workspace">
        <div className="section-intro">
          <span className="prompt">ticket / AG-101</span>
          <h2>Practice writing a ticket</h2>
          <p>Fictional exercise: a lab&apos;s devices cannot reach a learning portal. Document concise evidence and the next action. Never enter real credentials or customer information. This practice stays in your browser and is not submitted to a real help desk.</p>
        </div>
        <div className="grid grid-2">
          <div className="card">
            {([
              ["issue", "Short issue summary", "Example: Lab A cannot reach the learning portal"],
              ["impact", "Impact and urgency", "Who is affected? Is there a workaround?"],
              ["evidence", "Observations and troubleshooting", "Record facts, tests and results, not guesses"],
              ["next", "Owner and next action", "Escalation, expected update and verification"],
            ] as const).map(([name, label, placeholder]) => (
              <div className="field" key={name}>
                <label htmlFor={"ticket-" + name}>{label}</label>
                <textarea id={"ticket-" + name} value={fields[name]} maxLength={500}
                  onChange={(event) => setFields((previous) => ({ ...previous, [name]: event.target.value }))}
                  placeholder={placeholder} rows={3} />
              </div>
            ))}
            <button className="btn btn-outline" type="button" onClick={() => setFields(blank)}>Clear ticket</button>
          </div>
          <div className="card ticket-preview">
            <span className="path-number">TICKET PREVIEW / UNSAVED</span>
            <h3>Review your handoff</h3>
            <pre>{ticket}</pre>
            <p>Check that a colleague can reproduce the issue, understand impact and know the next step without asking for the same information again.</p>
          </div>
        </div>
      </div>
    </>
  );
}
