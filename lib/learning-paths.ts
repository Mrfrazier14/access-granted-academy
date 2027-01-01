/** Existing curriculum routes; anchors correspond to current seeded module slugs. */
export const learningPaths = [
  { number: "01", name: "Help Desk & IT Support", description: "Troubleshoot endpoints, account access, operating systems and user issues. Learn ticket ownership, customer service and safe escalation.", href: "/tracks/it-networking#it-support-skills", skills: ["Windows / macOS / Linux", "Ticketing", "Identity"] },
  { number: "02", name: "Network Engineering", description: "Build a foundation in IP addressing, subnets, DNS, DHCP, routing, switching and troubleshooting connectivity.", href: "/tracks/it-networking#networking-essentials", skills: ["TCP/IP", "Network services", "Troubleshooting"] },
  { number: "03", name: "Software Engineering", description: "Build maintainable applications with programming fundamentals, Git, APIs, databases, full-stack development, testing and deployment.", href: "/tracks/software-engineering", skills: ["Full stack", "APIs / SQL", "Git / testing"] },
  { number: "04", name: "Cybersecurity", description: "Develop a defensive mindset through access control, network security, secure coding, SIEM and incident response.", href: "/tracks/cybersecurity", skills: ["Security operations", "IAM", "Secure development"] },
] as const;

export const educationLinks = [
  { name: "YouTube", href: "https://www.youtube.com/@AccessGranted-26", description: "Full lessons, demonstrations and interviews" },
  { name: "Instagram", href: "https://www.instagram.com/aaron.frazier2/", description: "Education highlights and career updates" },
  { name: "TikTok", href: "https://www.tiktok.com/@aaron.frazier.jr6", description: "Quick tips and short learning videos" },
  { name: "Linktree", href: "https://linktr.ee/Accessgranttech", description: "All Access Granted resources in one place" },
  { name: "GitHub", href: "https://github.com/Mrfrazier14", description: "Code, projects and practical learning" },
] as const;
