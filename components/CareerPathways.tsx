import Link from "next/link";
import { learningPaths } from "@/lib/learning-paths";

export default function CareerPathways() {
  return (
    <div className="grid grid-2 pathway-grid">
      {learningPaths.map((path) => (
        <Link key={path.number} href={path.href} className="card-link">
          <article className="card pathway-card">
            <span className="path-number">PATH / {path.number}</span>
            <h3>{path.name}</h3>
            <p>{path.description}</p>
            <div className="tag-row">
              {path.skills.map((skill) => <span key={skill} className="tag">{skill}</span>)}
            </div>
            <span className="path-link">Explore lessons <span aria-hidden="true">↗</span></span>
          </article>
        </Link>
      ))}
    </div>
  );
}
