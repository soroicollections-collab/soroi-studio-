import fs from "node:fs";
import path from "node:path";
import { SOROI_PROPERTIES } from "./soroi-properties";

const DATA_ROOT = path.join(process.cwd(), "src", "data", "soroi");

function readDir(dirName: string): { file: string; content: string }[] {
  const dir = path.join(DATA_ROOT, dirName);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => !file.startsWith("."))
    .sort()
    .map((file) => ({
      file,
      content: fs.readFileSync(path.join(dir, file), "utf-8"),
    }));
}

let cachedKnowledgeBase: string | null = null;

// Builds the static Soroi property knowledge base (copy library, brand/design
// rules, room guides) into one text block for the assistant's system prompt.
// Cached per server instance — this data only changes when someone re-copies
// the source files from `/Volumes/SOROI/Graphic Designer/data`.
export function getSoroiKnowledgeBase(): string {
  if (cachedKnowledgeBase) return cachedKnowledgeBase;

  const sections: string[] = [];

  sections.push(
    "## Property Portfolio\n" +
      SOROI_PROPERTIES.map((p) => `- ${p.name} (slug: \`${p.slug}\`) — ${p.region}`).join("\n"),
  );

  const designRulesPath = path.join(DATA_ROOT, "design-rules.md");
  if (fs.existsSync(designRulesPath)) {
    sections.push("## Brand & Design Rules\n" + fs.readFileSync(designRulesPath, "utf-8"));
  }

  for (const { file, content } of readDir("copy-library")) {
    sections.push(`## Copy Library: ${file}\n` + content);
  }

  for (const { file, content } of readDir("room-guides")) {
    sections.push(`## Room Guide (JSON): ${file}\n` + content);
  }

  cachedKnowledgeBase = sections.join("\n\n---\n\n");
  return cachedKnowledgeBase;
}
