import Link from "next/link";
import type { Metadata } from "next";
import { softwareRoadmap } from "@/lib/software-roadmap";

export const metadata: Metadata = {
  title: "Software Engineering Roadmap | Access Granted Academy",
  description: "Free-first software engineering learning resources, educational certificate goals and practical portfolio projects.",
};

export default function SoftwareRoadmapPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <div className="roadmap-top">
            <span className="prompt">academy / software engineering</span>
            <h1>Learn. Build. Prove it.</h1>
            <p>Follow a free-first learning roadmap from programming fundamentals to practical application engineering. Choose one learning target and one portfolio project at a time.</p>
          </div>
          <div className="tag-row">
            <span className="tag">Six learning stages</span>
            <span className="tag">External learning resources</span>
            <span className="tag">Portfolio-first practice</span>
          </div>
          <ol className="roadmap-flow" aria-label="Roadmap stages">
            {softwareRoadmap.map((stage) => (
              <li key={stage.id}><span className="stage-label">{stage.number}</span>{stage.title}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-intro">
            <span className="prompt">open any stage</span>
            <h2>Explore your next step</h2>
            <p>Expand each stage for skills, official course links and a project milestone. No account, payment or data collection is required to use this roadmap.</p>
          </div>
          <div className="grid grid-2">
            {softwareRoadmap.map((stage) => (
              <details key={stage.id} className="card roadmap-stage" open={stage.id === "foundations" ? true : undefined}>
                <summary>
                  <span className="roadmap-title">
                    <span className="path-number">STAGE / {stage.number} · {stage.level}</span>
                    <strong>{stage.title}</strong>
                  </span>
                  <span className="stage-marker" aria-hidden="true">+</span>
                </summary>
                <div className="roadmap-stage-body">
                  <p>{stage.summary}</p>
                  <div className="tag-row">{stage.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                  {stage.resources.map((resource) => (
                    <div className="roadmap-resource" key={resource.href}>
                      <a href={resource.href} target="_blank" rel="noopener noreferrer">{resource.name} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
                      <p>{resource.note}</p>
                    </div>
                  ))}
                  <div className="roadmap-outcome"><strong>Build milestone:</strong> {stage.outcome}</div>
                </div>
              </details>
            ))}
          </div>
          <aside className="roadmap-note">
            <h3>Credential goals, not credentials earned</h3>
            <p>Resources are independent and offered by their respective providers. Course certificates, learning badges, professional certifications, and Academy certificates are different. Confirm eligibility, pricing and requirements directly with each provider; never claim a certificate until earned. This roadmap does not enroll you, issue external certificates, or change Academy learning progress.</p>
          </aside>
          <div className="hero-actions" style={{ marginTop: 28 }}>
            <Link className="btn btn-primary" href="/tracks/software-engineering">Start Academy software lessons</Link>
            <Link className="btn btn-outline" href="/coding">Practice coding</Link>
            <Link className="btn btn-outline" href="/professional-skills">Practice communication &amp; ticketing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
