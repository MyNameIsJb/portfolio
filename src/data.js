export const profile = {
  name: "Jan Bernard Evangelista",
  initials: "JB",
  badge: "Full-Stack Developer · PHP & MERN",
  roles: ["real-time apps", "REST APIs", "dashboard", "MVC back ends"],
  tagline: "From pure-PHP MVC at work to real-time MERN apps of my own.",
  intro:
    "I work as a PHP developer on applications built with a pure MVC pattern and no framework. On my own time I build with the MERN stack, and my latest project, Ambag PM, is a real-time project board I designed, built, tested and deployed end to end",
  email: "jbevangelista.0107@gmail.com",
  github: "https://github.com/MyNameIsJb",
  linkedin: "https://www.linkedin.com/in/jan-bernard-evangelista-08596a286",
};

export const about = {
  paragraphs: [
    "At work I build PHP applications in a pure MVC structure, without a framework, using HTML, Bootstrap and jQuery on the front end and MySQL for the data. Working without a framework means I know what a framework is doing for you: routing, request handling and project structure.",
    "Outside work I have been building with the MERN stack. Ambag PM taught me the parts tutorials tend to skip: permissions, real-time updates, testing and getting an app live.",
  ],
  highlights: [
    {
      title: "PHP at work",
      text: "Pure MVC with HTML, Bootstrap, jQuery and MySQL, no framework.",
    },
    {
      title: "MERN on my own",
      text: "React, Node, Express and MongoDB, with TypeScript and Tailwind CSS.",
    },
    {
      title: "Built to ship",
      text: "Tests, validation and a live deployment, not just a local demo.",
    },
  ],
};

export const skills = [
  {
    title: "Frontend",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
      "Bootstrap",
      "jQuery",
      "Zustand",
      "TanStack Router",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express",
      "PHP (MVC, no framework)",
      "REST APIs",
      "Socket.IO",
      "JWT authentication",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB & Mongoose", "MySQL"],
  },
  {
    title: "Tools & delivery",
    items: [
      "Git & GitHub",
      "Vitest & Supertest",
      "Vercel",
      "Render",
      "MongoDB Atlas",
      "VS Code",
    ],
  },
];

export const project = {
  name: "Ambag PM",
  tagline: "A real-time project board where every contribution counts.",
  description:
    "Ambag is Tagalog for contribution. Ambag PM is a kanban-style project manager where teams plan work together: create a project, invite people by email, and move tasks across the board while everyone sees the changes live. I designed, built, tested and deployed it on my own.",
  live: "https://ambagpm.vercel.app/",
  login: "https://ambagpm.vercel.app/login",
  repo: "https://github.com/MyNameIsJb/PROJECT-MANAGEMENT-PLATFORM",
  stats: [
    { value: 17, label: "API tests" },
    { value: "Live", label: "Socket.IO sync" },
    { value: "Solo", label: "Design to deploy" },
  ],
  features: [
    "Kanban board with drag and drop that is saved on the server",
    "Owner and member roles, with permissions enforced by the API",
    "Invite people by email, remove them, or leave a project",
    "Assignees, priorities, due dates with overdue badges, and comments",
    "Search and filters by text, assignee, priority and overdue",
    "Live updates for tasks, comments, invites and removals",
    "Input validation, rate-limited login and security headers",
    "A responsive layout with a drawer sidebar and tabbed columns on phones",
  ],
  stack: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Zustand",
    "TanStack Router",
    "Node.js",
    "Express",
    "MongoDB",
    "Mongoose",
    "Socket.IO",
    "JWT",
    "Vitest",
    "Vercel",
    "Render",
    "MongoDB Atlas",
  ],
  tryIt:
    "Open the live app and register a free account on the sign-in page. Create a project, then open a second window with another account and invite it by email to watch tasks, comments and moves sync live. The free server sleeps when idle, so the first load can take about a minute.",
  demo: { email: "demo@example.com", password: "password@demo" },
  challenges: [
    {
      title: "Live updates racing the API reply",
      text: "When someone created a task, the socket broadcast could arrive before the HTTP response, so the card showed up twice until a refresh. I made the store updates idempotent by matching items on their id, so the order in which messages arrive no longer matters.",
    },
    {
      title: "Keeping drag-and-drop order consistent",
      text: "The board moves instantly on drop, but the server owns the order: it renumbers the affected columns and returns the full list, and the client rolls back if the request fails. Dragging pauses while a filter is on, because a filtered index is not the real position.",
    },
    {
      title: "Shipping it for real",
      text: "Production exposed problems that never show up locally: Windows-only native packages that broke the Linux build, ES module paths in compiled output (solved by bundling with esbuild), CORS origins, and a layout that had to work on a phone.",
    },
  ],
};

export const next = [
  {
    title: "Contributions view",
    text: "Show who completed which tasks by recording who moved a task to Done and when, so credit goes where it is earned. This is the idea behind the name.",
  },
  {
    title: "Activity log",
    text: "A history on each task of what changed and who changed it.",
  },
  {
    title: "Presence",
    text: "See who is looking at a board right now.",
  },
  {
    title: "Comment counts",
    text: "Show the number of comments on each card so busy tasks stand out",
  },
];

export const marquee = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "TypeScript",
  "Tailwind CSS",
  "Socket.IO",
  "PHP",
  "MySQL",
  "Vitest",
  "Git",
];
