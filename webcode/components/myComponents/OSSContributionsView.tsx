'use client';

import { ReactNode, useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { OSSData, PullRequest, PullRequestStatus } from "@/app/api/oss/route";

const accent = "from-green-400 via-emerald-500 to-teal-500";
const cardClass = "rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl";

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
      <code key={i} className="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-emerald-300">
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

function PullRequestCard({ pr }: { pr: PullRequest }) {
  const status = statusStyles[pr.status];
  const repo = new URL(pr.url).pathname.split("/").slice(1, 3).join("/");
  return (
    <div className="group relative h-full">
      <div
        className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-r ${accent} opacity-15 blur-xl transition-opacity duration-500 group-hover:opacity-50`}
      />
      <article className={`relative flex h-full flex-col p-6 sm:p-7 ${cardClass}`}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${status.text}`}>
            <span className={`h-2 w-2 rounded-full ${status.dot}`} />
            {status.label}
          </span>
          <span className="text-xs text-slate-400">{formatDate(pr.opened)}</span>
        </div>
        <a
          href={`https://github.com/${repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`self-start break-all text-sm font-semibold bg-gradient-to-r ${accent} bg-clip-text text-transparent hover:underline hover:decoration-emerald-400`}
        >
          {repo}
        </a>
        <p className="mt-2 mb-5 text-base text-slate-200 leading-snug">{withCode(pr.description)}</p>
        <a
          href={pr.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto self-start rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
        >
          {pr.name} <span aria-hidden>↗</span>
        </a>
      </article>
    </div>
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-48 ${cardClass}`} />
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

  const sorted = [...(data?.pullRequests ?? [])].sort(
    (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
  );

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

          <section>
            <h2 className={`mb-6 inline-block text-3xl sm:text-4xl font-bold bg-gradient-to-r ${accent} bg-clip-text text-transparent pb-1`}>
              Pull requests
            </h2>
            {sorted.length === 0 ? (
              <p className="text-slate-400">No pull requests yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sorted.map((pr) => (
                  <FadeIn key={pr.url}>
                    <PullRequestCard pr={pr} />
                  </FadeIn>
                ))}
              </div>
            )}
          </section>

          {data.reviews.length > 0 && (
            <section>
              <h3 className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-400 font-medium">
                Reviews
              </h3>
              <ul className={`divide-y divide-white/10 ${cardClass}`}>
                {data.reviews.map((review) => (
                  <li key={review.url} className="flex items-center justify-between gap-4 px-6 py-4">
                    <a
                      href={review.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-sm font-medium text-slate-200 hover:text-blue-400"
                    >
                      {review.name} <span aria-hidden>↗</span>
                    </a>
                    <span className="shrink-0 text-xs text-slate-400">{formatDate(review.opened)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <span>{data.lastUpdated && `Last updated ${formatDate(data.lastUpdated)}`}</span>
            <a
              href={data.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r ${accent} px-4 py-2.5 font-semibold text-slate-950 transition-transform hover:scale-[1.03]`}
            >
              View oss-contributions on GitHub <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
