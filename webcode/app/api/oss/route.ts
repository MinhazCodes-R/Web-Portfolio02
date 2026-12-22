import { NextResponse } from "next/server";

const REPO_URL = "https://github.com/MinhazCodes-R/oss-contributions";
const README_URL =
  "https://raw.githubusercontent.com/MinhazCodes-R/oss-contributions/main/README.md";

export type PullRequestStatus = "merged" | "open" | "closed";

export type PullRequest = {
  status: PullRequestStatus;
  name: string;
  url: string;
  description: string;
  opened: string;
};

export type Review = { name: string; url: string; opened: string };

export type OSSData = {
  stats: { merged: number; open: number; closed: number; reviews: number };
  pullRequests: PullRequest[];
  reviews: Review[];
  projects: { name: string; url: string }[];
  lastUpdated: string | null;
  repoUrl: string;
};

// Lines between `## {title}` and the next `## ` heading.
function section(markdown: string, title: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `## ${title}`);
  if (start === -1) return [];
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  return end === -1 ? rest : rest.slice(0, end);
}

// Table rows as cells, header row first, `|---|` separator dropped.
function tableRows(lines: string[]): string[][] {
  return lines
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && !/^\|[\s:|-]+\|$/.test(line))
    .map((line) =>
      line
        .slice(1, -1)
        .split(/(?<!\\)\|/)
        .map((cell) => cell.trim().replace(/\\\|/g, "|")),
    );
}

function parseLink(text: string): { name: string; url: string } | null {
  const match = text.match(/\[([^\]]+)\]\(([^)\s]+)\)/);
  return match ? { name: match[1], url: match[2] } : null;
}

function parseStatus(cell: string): PullRequestStatus | null {
  if (/merged/i.test(cell) && !/unmerged/i.test(cell)) return "merged";
  if (/open/i.test(cell)) return "open";
  if (/closed/i.test(cell)) return "closed";
  return null;
}

function parseReadme(markdown: string): OSSData {
  const [statHeader = [], statValues = []] = tableRows(section(markdown, "Dashboard"));
  const stat = (name: string) => {
    const i = statHeader.findIndex((h) => h.toLowerCase().startsWith(name));
    return Number(statValues[i]) || 0;
  };

  const pullRequests = tableRows(section(markdown, "Pull requests"))
    .slice(1)
    .flatMap(([statusCell = "", prCell = "", description = "", opened = ""]) => {
      const status = parseStatus(statusCell);
      const link = parseLink(prCell);
      if (!status || !link?.url.startsWith("https://")) return [];
      return [{ status, ...link, description, opened }];
    });

  const reviews = tableRows(section(markdown, "Reviews"))
    .slice(1)
    .flatMap(([prCell = "", opened = ""]) => {
      const link = parseLink(prCell);
      if (!link?.url.startsWith("https://")) return [];
      return [{ ...link, opened }];
    });

  const projects = section(markdown, "Projects").flatMap((line) => {
    const link = line.trim().startsWith("- ") ? parseLink(line) : null;
    if (!link) return [];
    return [{ name: link.name, url: new URL(link.url, `${REPO_URL}/blob/main/`).href }];
  });

  return {
    stats: {
      merged: stat("merged"),
      open: stat("open"),
      closed: stat("closed"),
      reviews: stat("reviews"),
    },
    pullRequests,
    reviews,
    projects,
    lastUpdated: markdown.match(/_Last updated:\s*(\d{4}-\d{2}-\d{2})_/)?.[1] ?? null,
    repoUrl: REPO_URL,
  };
}

export async function GET() {
  try {
    const res = await fetch(README_URL, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
    return NextResponse.json(parseReadme(await res.text()));
  } catch (error) {
    console.error("Failed to load OSS contributions", error);
    return NextResponse.json({ error: "Could not load contributions" }, { status: 502 });
  }
}
