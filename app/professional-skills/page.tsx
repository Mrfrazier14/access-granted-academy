import Link from "next/link";
import type { Metadata } from "next";
import ServiceDeskPractice from "@/components/ServiceDeskPractice";

export const metadata: Metadata = {
  title: "Professional Skills & Ticketing Lab | Access Granted Academy",
  description: "Practice customer communication, critical thinking, incident prioritization, ticket documentation and escalation through fictional technical-support scenarios.",
};

export default function ProfessionalSkillsPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="prompt">career lab / professional skills</span>
          <h1>Professional Skills &amp; Service Desk Lab</h1>
          <p>Practice the human side of technical work: listen, communicate, troubleshoot, analyze evidence, manage tickets and hand off issues clearly.</p>
          <div className="tag-row">
            <span className="tag">Free practice</span><span className="tag">Hands-on scenarios</span><span className="tag">No external ticket system</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-intro"><h2>Work like a technician</h2><p>Follow the same process from your first support ticket to a complex engineering incident.</p></div>
          <div className="grid grid-3">
            <article className="card"><h3>Communicate &amp; listen</h3><p>Ask open and specific questions, acknowledge impact, confirm what you heard and state your next update in plain English. Never blame the user.</p></article>
            <article className="card"><h3>Analyze &amp; solve</h3><p>Define the problem, scope the impact, form a hypothesis, test safely, observe the result and verify the fix before closing.</p></article>
            <article className="card"><h3>Manage the ticket</h3><p>Document the issue, time, impact, priority, status, owner and evidence. Escalate according to policy and follow through until the user confirms restoration.</p></article>
          </div>
          <section className="practice-section" aria-labelledby="practice-title">
            <div className="section-intro"><span className="prompt">practice / scenario review</span><h2 id="practice-title">Choose your next action</h2><p>Use these fictional situations to practice the reasoning behind each decision. This is an educational exercise, not a certification exam.</p></div>
            <ServiceDeskPractice />
          </section>
          <div className="card ticketing-tools"><h3>Apply the workflow in real ticketing tools</h3><p>These core concepts transfer to ServiceNow, Jira Service Management, Zendesk and Freshservice: intake, categorization, assignment, SLA, communication, incident escalation and resolution notes. This lab does not connect to or issue credentials for any of those products.</p><Link href="/tracks/it-networking#it-support-skills" className="btn btn-primary">Continue to IT support lessons</Link></div>
        </div>
      </section>
    </>
  );
}
