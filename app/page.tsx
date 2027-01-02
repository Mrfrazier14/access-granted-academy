import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CareerPathways from "@/components/CareerPathways";
import EducationLinks from "@/components/EducationLinks";

export default async function HomePage() {
  const tracks = await prisma.track.findMany({
    orderBy: { order: "asc" },
    include: { modules: { include: { lessons: true } } },
  });

  return (
    <>
      <section className="hero academy-hero">
        <div className="container academy-hero-grid">
          <div className="academy-hero-copy">
            <span className="prompt">access granted / career academy</span>
            <h1>Build the skills to <span className="highlight">solve real technology problems.</span></h1>
            <p className="lead">Start in help desk and IT support, grow into network engineering, build software, and protect systems. Learn technical depth, clear communication and the habits employers need.</p>
            <div className="hero-actions">
              <Link href="/tracks" className="btn btn-primary">Choose your learning path</Link>
              <Link href="/professional-skills" className="btn btn-outline">Try the ticketing lab</Link>
              <Link href="/software-roadmap" className="btn btn-outline">Explore SWE roadmap</Link>
            </div>
            <div className="hero-meta"><span>Free learning tracks</span><span>Practical exercises</span><span>Career development</span></div>
          </div>
          <aside className="hero-console" aria-label="Example learning workflow">
            <div className="console-top"><span>TRAINING ENVIRONMENT</span><span className="console-status">PRACTICE</span></div>
            <p className="path-number">SCENARIO / AG-101</p>
            <h2>Classroom connectivity issue</h2>
            <p>A teacher reports that students cannot access the learning portal.</p>
            <ol className="console-steps"><li><span>01</span> Listen &amp; establish impact</li><li><span>02</span> Check connectivity &amp; evidence</li><li><span>03</span> Document and escalate safely</li><li><span>04</span> Verify the fix with users</li></ol>
            <Link href="/professional-skills#ticket-workspace" className="path-link">Practice this workflow <span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro"><span className="prompt">career pathways</span><h2>Choose your technical path</h2><p>Four focused pathways built from the Academy&apos;s existing IT, networking, software and security lessons.</p></div>
          <CareerPathways />
          <div className="card skill-callout"><div><span className="path-number">CORE SKILLS / ALL CAREERS</span><h3>Professional skills, communication &amp; ticketing</h3><p>Practice customer support, speaking clearly, problem-solving, analysis, ticket prioritization, documentation and escalation with fictional scenarios.</p></div><Link href="/professional-skills" className="btn btn-primary">Start the free lab</Link></div>
          <div className="card skill-callout"><div><span className="path-number">SOFTWARE ENGINEERING / FREE-FIRST</span><h3>Build a developer portfolio while you learn</h3><p>Explore practical learning stages, free educational resources, and external certificates you can earn by meeting each provider&apos;s requirements. Practice first; publish real work.</p></div><Link href="/software-roadmap" className="btn btn-outline">View SWE roadmap</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro"><span className="prompt">lesson catalog</span><h2>Learning Tracks &amp; AI</h2><p>Explore the full lesson catalog. AI and automation complement your core technical skills.</p></div>
          <div className="grid grid-2">
            {tracks.map((track) => {
              const lessonCount = track.modules.reduce((sum, m) => sum + m.lessons.length, 0);
              return (
                <Link key={track.id} href={`/tracks/${track.slug}`} className="card-link">
                  <div className="card"><h3>{track.title}</h3><p style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--accent-2)" }}>{track.tagline}</p><p>{track.description}</p><div className="tag-row"><span className="tag">{track.modules.length} modules</span><span className="tag">{lessonCount} lessons</span></div></div>
                </Link>
              );
            })}
            <Link href="/ai" className="card-link"><div className="card"><h3>AI &amp; Automation</h3><p style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--accent-2)" }}>Use AI. Automate work. Build intelligent applications.</p><p>Learn AI foundations, prompting, agents, automation, secure business use, APIs, and AI-powered software development.</p><div className="tag-row"><span className="tag">AI agents</span><span className="tag">Automation</span><span className="tag">AI security</span></div></div></Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-intro"><span className="prompt">./academy --live</span><h2>Live Workshops &amp; Business Training</h2><p>Bring practical technology education to your team, business, organization, or community.</p></div>
          <div className="grid grid-2">
            <Link href="/workshops" className="card-link"><div className="card"><h3>Live Workshops</h3><p>AI for Business, Cybersecurity for Business, IT Basics, and Software Engineering workshops designed around practical skills.</p><div className="tag-row"><span className="tag">AI</span><span className="tag">Cybersecurity</span><span className="tag">IT</span><span className="tag">SWE</span></div></div></Link>
            <Link href="/business-training" className="card-link"><div className="card"><h3>Private &amp; Corporate Training</h3><p>Customized on-site and remote programs for small businesses, corporate teams, startups, nonprofits, educational programs, and government teams.</p><div className="tag-row"><span className="tag">Las Vegas</span><span className="tag">Remote</span><span className="tag">Custom programs</span></div></div></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro"><span className="prompt">./media --watch --listen</span><h2>YouTube, Podcast &amp; Tech Reviews</h2><p>Learn beyond the classroom through AI builds, cybersecurity education, software engineering, interviews, podcast conversations, and hands-on technology reviews.</p></div>
          <div className="grid grid-2">
            <Link href="/media" className="card-link"><div className="card"><h3>Access Granted Media</h3><p>Explore the main YouTube channel, podcast, AI content, cybersecurity, SWE, Las Vegas technology and business conversations.</p></div></Link>
            <Link href="/media" className="card-link"><div className="card"><h3>Tech Reviews</h3><p>iPhone, MacBook, PCs, AI hardware, developer gear, software, cybersecurity products, and business technology reviewed from a practical professional perspective.</p></div></Link>
          </div>
          <div className="education-section"><EducationLinks /></div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container"><div className="section-intro"><span className="prompt">./next-step --professional</span><h2>Learn With Access Granted. Implement With DivineGuard.</h2><p>Access Granted Academy focuses on education and training. Organizations ready for AI implementation, cybersecurity assessments, software engineering, automation, IT consulting, or ongoing technology services can work with DivineGuard IT Services LLC.</p></div></div>
      </section>
    </>
  );
}
