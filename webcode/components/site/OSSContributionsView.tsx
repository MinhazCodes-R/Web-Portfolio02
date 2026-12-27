'use client';

import { ReactNode, useEffect, useState } from "react";
import type { OSSData, PullRequest, PullRequestStatus, Review } from "@/lib/oss";

const cardClass = "card";

const statusStyles: Record<PullRequestStatus, { label: string; text: string; dot: string }> = {
  merged: { label: "Merged", text: "text-violet-700", dot: "bg-violet-700" },
  open: { label: "Open", text: "text-green-700", dot: "bg-green-700" },
  closed: { label: "Closed", text: "text-red-700", dot: "bg-red-700" },
};

const statusOrder: PullRequestStatus[] = ["merged", "open", "closed"];

const statCards: { key: keyof OSSData["stats"]; label: string }[] = [
  { key: "merged", label: "Merged" },
  { key: "open", label: "Open" },
  { key: "closed", label: "Closed" },
  { key: "reviews", label: "Reviews" },
];

const formatDate = (date: string) => {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

// Renders `backticked` spans from the README as inline code.
const withCode = (text: string): ReactNode[] =>
  text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="rounded bg-paper px-1.5 py-0.5 text-[0.9em] text-ink">
        {part}
      </code>
    ) : (
      part
    ),
  );

type RepoGroup = { repo: string; pullRequests: PullRequest[]; reviews: Review[] };

const countByStatus = (group: RepoGroup, status: PullRequestStatus) =>
  group.pullRequests.filter((pr) => pr.status === status).length;

// Repos with merged PRs first, then most open PRs; review-only repos end up last.
function groupByRepo({ pullRequests, reviews }: OSSData): RepoGroup[] {
  const groups = new Map<string, RepoGroup>();
  const groupFor = (url: string) => {
    const repo = new URL(url).pathname.split("/").slice(1, 3).join("/");
    const group = groups.get(repo) ?? { repo, pullRequests: [], reviews: [] };
    groups.set(repo, group);
    return group;
  };
  pullRequests.forEach((pr) => groupFor(pr.url).pullRequests.push(pr));
  reviews.forEach((review) => groupFor(review.url).reviews.push(review));
  groups.forEach((group) =>
    group.pullRequests.sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status)),
  );
  return [...groups.values()].sort(
    (a, b) =>
      countByStatus(b, "merged") - countByStatus(a, "merged") ||
      countByStatus(b, "open") - countByStatus(a, "open") ||
      b.pullRequests.length - a.pullRequests.length,
  );
}

function Row({
  url,
  label,
  text,
  dot,
  description,
  date,
}: {
  url: string;
  label: string;
  text: string;
  dot: string;
  description: ReactNode;
  date: string;
}) {
  return (
    <li>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="grid grid-cols-[6rem_1fr_auto] sm:grid-cols-[6rem_4.5rem_1fr_auto] items-baseline gap-x-3 gap-y-2 px-5 sm:px-6 py-4 transition-colors hover:bg-paper"
      >
        <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${text}`}>
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          {label}
        </span>
        <span className="text-sm text-muted">#{url.split("/").pop()}</span>
        <span className="order-last col-span-3 sm:order-none sm:col-span-1 text-sm sm:text-base text-ink leading-snug">
          {description}
        </span>
        <span className="text-xs text-muted">{formatDate(date)}</span>
      </a>
    </li>
  );
}

function RepoCard({ group }: { group: RepoGroup }) {
  return (
    <details open className={`group ${cardClass}`}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 sm:px-6 py-4 [&::-webkit-details-marker]:hidden">
        <a
          href={`https://github.com/${group.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-lg font-bold text-ink hover:text-accent hover:underline"
        >
          {group.repo}
        </a>
        <span className="flex items-center gap-3 text-sm">
          {statusOrder.map((status) => {
            const count = countByStatus(group, status);
            return count > 0 ? (
              <span key={status} className={statusStyles[status].text}>
                {count} {statusStyles[status].label.toLowerCase()}
              </span>
            ) : null;
          })}
          {group.reviews.length > 0 && (
            <span className="text-accent">
              {group.reviews.length} {group.reviews.length === 1 ? "review" : "reviews"}
            </span>
          )}
          <span aria-hidden className="text-muted transition-transform group-open:rotate-180">
            ▾
          </span>
        </span>
      </summary>
      <ul className="divide-y divide-line border-t border-line">
        {group.pullRequests.map((pr) => (
          <Row
            key={pr.url}
            url={pr.url}
            {...statusStyles[pr.status]}
            description={withCode(pr.description)}
            date={pr.opened}
          />
        ))}
        {group.reviews.map((review) => (
          <Row
            key={review.url}
            url={review.url}
            label="Review"
            text="text-accent"
            dot="bg-accent"
            description="Code review"
            date={review.opened}
          />
        ))}
      </ul>
    </details>
  );
}

function Skeleton() {
  return (
    <div role="status" aria-label="Loading contributions" className="animate-pulse space-y-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.key} className={`h-28 ${cardClass}`} />
        ))}
      </div>
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-32 ${cardClass}`} />
        ))}
      </div>
    </div>
  );
}

export default function OSSContributionsView() {
  const [data, setData] = useState<OSSData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/oss", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const groups = data ? groupByRepo(data) : [];

  return (
    <div>
      {failed ? (
        <p className={`p-8 text-center ${cardClass}`}>
          Couldn&apos;t load contributions right now. See them on{" "}
          <a
            href="https://github.com/MinhazCodes-R/oss-contributions"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            GitHub
          </a>
          .
        </p>
      ) : !data ? (
        <Skeleton />
      ) : (
        <div className="space-y-10">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {statCards.map((card) => (
              <div key={card.key} className={`flex flex-col p-5 ${cardClass}`}>
                <dt className="order-last mt-1 text-sm text-muted">{card.label}</dt>
                <dd className="text-4xl font-bold text-ink">{data.stats[card.key]}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-4">
            {groups.length === 0 ? (
              <p>No contributions yet.</p>
            ) : (
              groups.map((group) => (
                <RepoCard key={group.repo} group={group} />
              ))
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
            <span>{data.lastUpdated && `Last updated ${formatDate(data.lastUpdated)}`}</span>
            <a
              href={data.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View oss-contributions on GitHub
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
