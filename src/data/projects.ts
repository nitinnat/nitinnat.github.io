export interface Project {
  name: string;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "The photo map",
    description:
      "An illustrated world map of everywhere I've photographed, hand-built as SVG with d3-geo. Its mountains, climate regions, rivers and lakes are derived by scripts from open elevation tiles, the Köppen–Geiger climate grid and Natural Earth, so the terrain is real rather than painted.",
    tech: ["SVG", "d3-geo", "TypeScript"],
    links: [{ label: "See the map", href: "/photography" }],
  },
  {
    name: "Python project template",
    description:
      "A dockerized full-stack starting point for Python AI applications: FastAPI, React, PostgreSQL with PGVector, optional MongoDB and Neo4j, Celery workers, and cloud or local Ollama models behind one interface. An interactive setup script and runtime feature flags decide which services run.",
    tech: ["FastAPI", "React", "Docker Compose", "Ollama"],
    links: [
      { label: "GitHub", href: "https://github.com/nitinnat/python-project-template" },
      { label: "Write-up", href: "/posts/building-production-ready-python-template" },
    ],
  },
  {
    name: "Gmail parser",
    description:
      "A Python library and local dashboard for exploring a Gmail inbox. Embeddings are computed locally and stored in an embedded ChromaDB, so it needs no database server, and hybrid search fuses semantic and text matches with Reciprocal Rank Fusion.",
    tech: ["Python", "ChromaDB", "FastAPI", "React"],
    links: [{ label: "GitHub", href: "https://github.com/nitinnat/gmail_parser" }],
  },
  {
    name: "Cursor tracker",
    description:
      "Research code that finds and follows the mouse cursor in instructional screen recordings without labelled data. It discovers cursor templates from the video itself, matches them at multiple scales, then searches for the best trajectory across the whole video.",
    tech: ["Python", "Computer vision", "Tracking-by-detection"],
    links: [{ label: "GitHub", href: "https://github.com/nitinnat/cursor-tracker" }],
  },
];
