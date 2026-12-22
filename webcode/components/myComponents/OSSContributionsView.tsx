'use client';

import { ReactNode, useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { OSSData, PullRequest, PullRequestStatus, Review } from "@/app/api/oss/route";

const accent = "from-green-400 via-emerald-500 to-teal-500";
const cardClass = "border border-white/10 bg-slate-900/80 backdrop-blur-xl";

const statusStyles: Record<PullRequestStatus, { label: string; text: string; dot: string }> = {
  merged: { label: "Merged", text: "text-green-400", dot: "bg-green-400" },
  open: { label: "Open", text: "text-yellow-400", dot: "bg-yellow-400" },
  closed: { label: "Closed", text: "text-red-400", dot: "bg-red-400" },
};

const statusOrder: PullRequestStatus[] = ["merged", "open", "closed"];

const statCards: { key: keyof OSSData["stats"]; label: string; text: string }[] = [
  { key: "merged", label: "Merged", text: "text-green-400" },
  { key: "open", label: "Open", text: "text-yellow-400" },
  { key: "closed", label: "Closed", text: "text-red-400" },
  { key: "reviews", label: "Reviews", text: "text-blue-400" },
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
      <code key={i} className="bg-white/10 px-1.5 py-0.5 text-[0.9em] text-emerald-300">
        {part}
      </code>
    ) : (
      part
    ),
  );

function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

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
        className="grid grid-cols-[6rem_1fr_auto] sm:grid-cols-[6rem_4.5rem_1fr_auto] items-baseline gap-x-3 gap-y-2 px-5 sm:px-6 py-4 transition-colors hover:bg-white/5"
      >
        <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${text}`}>
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          {label}
        </span>
        <span className="text-sm text-slate-400">#{url.split("/").pop()}</span>
        <span className="order-last col-span-3 sm:order-none sm:col-span-1 text-sm sm:text-base text-slate-200 leading-snug">
          {description}
        </span>
        <span className="text-xs text-slate-400">{formatDate(date)}</span>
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
          className={`break-all text-lg font-bold bg-gradient-to-r ${accent} bg-clip-text text-transparent hover:underline hover:decoration-emerald-400`}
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
            <span className="text-blue-400">
              {group.reviews.length} {group.reviews.length === 1 ? "review" : "reviews"}
            </span>
          )}
          <span aria-hidden className="text-slate-400 transition-transform group-open:rotate-180">
            ▾
          </span>
        </span>
      </summary>
      <ul className="divide-y divide-white/10 border-t border-white/10">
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
            text="text-blue-400"
            dot="bg-blue-400"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
    <div className="mx-auto w-[92vw] max-w-6xl">
      {failed ? (
        <p className={`p-8 text-center text-slate-400 ${cardClass}`}>
          Couldn&apos;t load contributions right now. See them on{" "}
          <a
            href="https://github.com/MinhazCodes-R/oss-contributions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      ) : !data ? (
        <Skeleton />
      ) : (
        <div className="space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((card, i) => (
              <FadeIn key={card.key} delay={i * 0.08}>
                <div className={`p-6 text-center ${cardClass}`}>
                  <p className={`text-4xl font-bold ${card.text}`}>{data.stats[card.key]}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400 font-medium">
                    {card.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="space-y-4">
            {groups.length === 0 ? (
              <p className="text-slate-400">No contributions yet.</p>
            ) : (
              groups.map((group) => (
                <FadeIn key={group.repo}>
                  <RepoCard group={group} />
                </FadeIn>
              ))
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <span>{data.lastUpdated && `Last updated ${formatDate(data.lastUpdated)}`}</span>
            <a
              href={data.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${accent} px-4 py-2.5 font-semibold text-slate-950 transition-transform hover:scale-[1.03]`}
            >
              View oss-contributions on GitHub <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
