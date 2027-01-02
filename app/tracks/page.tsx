import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CareerPathways from "@/components/CareerPathways";

export default async function TracksPage() {
  const tracks = await prisma.track.findMany({
    orderBy: { order: "asc" },
    include: { modules: { include: { lessons: true } } },
  });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="prompt">ls ./tracks</span>
          <h1>Career pathways &amp; learning tracks</h1>
          <p>Choose a technical career pathway, explore the full course catalog, and build professional skills alongside your technical work.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CareerPathways />
          <div className="card skill-callout"><div><h3>Professional skills &amp; ticketing lab</h3><p>Communication, troubleshooting, ticket prioritization, documentation and escalation practice.</p></div><Link className="btn btn-primary" href="/professional-skills">Practice now</Link></div>
          <div className="card skill-callout"><div><h3>Software engineering learning roadmap</h3><p>Free-first resources, credential targets and project milestones for practicing software development.</p></div><Link className="btn btn-outline" href="/software-roadmap">Explore roadmap</Link></div>
          <div className="section-intro catalog-heading"><h2>Full course catalog</h2><p>Work through modules, lessons and quizzes at your own pace.</p></div>
          <div className="grid grid-2">
            {tracks.map((track) => {
              const lessonCount = track.modules.reduce(
                (sum, m) => sum + m.lessons.length,
                0
              );
              return (
                <Link key={track.id} href={`/tracks/${track.slug}`} className="card-link">
                  <div className="card">
                    <h3>{track.title}</h3>
                    <p
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.85rem",
                        color: "var(--accent-2)",
                      }}
                    >
                      {track.tagline}
                    </p>
                    <p>{track.description}</p>
                    <div className="tag-row">
                      <span className="tag">{track.modules.length} modules</span>
                      <span className="tag">{lessonCount} lessons</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
