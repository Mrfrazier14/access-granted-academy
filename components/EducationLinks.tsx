import { educationLinks } from "@/lib/learning-paths";

export default function EducationLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "education-links compact" : "education-links"}>
      {educationLinks.map((channel) => (
        <a key={channel.name} href={channel.href} target="_blank" rel="noopener noreferrer"
           className={compact ? "btn btn-outline" : "card education-card"}>
          <strong>{channel.name} <span aria-hidden="true">↗</span></strong>
          {!compact && <span>{channel.description}</span>}
        </a>
      ))}
    </div>
  );
}
