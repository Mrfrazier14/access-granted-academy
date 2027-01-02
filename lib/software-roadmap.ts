/** Independent learning targets; no claim of enrollment, completion, affiliation or endorsement. */
export const softwareRoadmap = [
  {
    id: "foundations", number: "01", title: "Programming fundamentals", level: "Start here",
    summary: "Practice Python, functions, data structures, error handling, debugging and unit testing. Pick one program rather than switching resources every day.",
    skills: ["Python", "Problem solving", "Tests"],
    resources: [
      { name: "freeCodeCamp", href: "https://www.freecodecamp.org/", note: "Free learning and certification paths; earn credentials only after meeting the current exam and curriculum rules." },
      { name: "Harvard CS50P", href: "https://cs50.harvard.edu/python/", note: "Free Python coursework; a CS50 certificate is available after completing the published requirements. The optional verified edX credential is separate." },
    ],
    outcome: "Build a command-line ticket organizer with input validation and automated tests.",
  },
  {
    id: "collaboration", number: "02", title: "Git & collaboration", level: "Core skill",
    summary: "Track changes, explain your decisions, work in branches, open pull requests, resolve conflicts and review someone else’s code.",
    skills: ["Git", "GitHub", "Code review"],
    resources: [
      { name: "GitHub Skills", href: "https://skills.github.com/", note: "Hands-on courses for version control and collaboration. Course practice is not the same as a paid GitHub professional certification." },
    ],
    outcome: "Publish a documented repository with a feature branch, pull request, review notes and test evidence.",
  },
  {
    id: "web", number: "03", title: "Web development", level: "Build next",
    summary: "Learn semantic HTML, CSS, JavaScript, browser APIs, forms, responsive layouts and keyboard accessibility before adding a framework.",
    skills: ["HTML", "CSS", "JavaScript", "Accessibility"],
    resources: [
      { name: "MDN Learn web development", href: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "Free web documentation and structured practice; use the core modules and skill checks." },
    ],
    outcome: "Ship a responsive HTML/CSS/JavaScript interface that works with keyboard navigation and validates input.",
  },
  {
    id: "fullstack", number: "04", title: "Full-stack applications", level: "Intermediate",
    summary: "Create React and TypeScript interfaces, design HTTP APIs, model data, test behavior and document application security boundaries.",
    skills: ["React", "TypeScript", "Node.js", "SQL"],
    resources: [
      { name: "University of Helsinki · Full Stack Open", href: "https://fullstackopen.com/en/about/", note: "Free full-stack coursework and certificates for eligible completion; check current prerequisites and submission rules." },
    ],
    outcome: "Build a small full-stack help-desk tracker with validated requests, persistent data, automated tests and an architecture note.",
  },
  {
    id: "dotnet", number: "05", title: "C# & .NET backend", level: "Specialize",
    summary: "Learn C# syntax and OOP, build ASP.NET Core REST services, and plan for database integration, authorization and testability.",
    skills: ["C#", ".NET", "REST", "Quality"],
    resources: [
      { name: "Microsoft Learn · Build .NET applications with C#", href: "https://learn.microsoft.com/en-us/training/paths/build-dotnet-applications-csharp/", note: "Free learning content, not proof of a Microsoft certification or a completed paid exam." },
    ],
    outcome: "Implement and test a .NET CRUD API with a clear data model and documented access rules.",
  },
  {
    id: "ai", number: "06", title: "Applied AI engineering", level: "Extend",
    summary: "Study search, reasoning and evaluation; practice grounding model outputs, excluding private data, using synthetic test inputs and reviewing results.",
    skills: ["AI foundations", "Evaluation", "Responsible AI"],
    resources: [
      { name: "Harvard CS50 AI", href: "https://cs50.harvard.edu/ai/", note: "Free course materials; an eligible CS50 certificate requires meeting the published course requirements." },
    ],
    outcome: "Build a small offline retrieval demo with source citations, abstention and failure-case tests before trying paid model services.",
  },
] as const;
