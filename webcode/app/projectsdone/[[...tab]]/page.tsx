import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import ProjectMedia from "@/components/site/ProjectMedia";
import ExternalLink from "@/components/site/ExternalLink";
import OSSContributionsView from "@/components/site/OSSContributionsView";
import { projects, startups, type Project } from "@/lib/projects";

const tabs = [
  { key: "projects", label: "Projects", href: "/projectsdone", intro: "Games, computer vision, data analysis and hardware." },
  { key: "startups", label: "Startups", href: "/projectsdone/startups", intro: "Products I run and keep shipping." },
  { key: "opensource", label: "Open source", href: "/projectsdone/opensource", intro: "Pull requests and reviews on other people's projects, updated from GitHub." },
];

type Props = { params: Promise<{ tab?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ tab: [] }, { tab: ["startups"] }, { tab: ["opensource"] }];
}

const tabFor = async (params: Props["params"]) => {
  const key = (await params).tab?.[0] ?? "projects";
  return tabs.find((t) => t.key === key) ?? tabs[0];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await tabFor(params)).label };
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul>
      {items.map((p) => (
        <li key={p.id} id={p.id} className="grid scroll-mt-20 gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-10">
          <ProjectMedia project={p} sizes="(min-width: 768px) 34rem, 100vw" priority={p === items[0]} />
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight">{p.name}</h2>
              <span className="text-sm text-muted">{p.year}</span>
            </div>
            <p className="mt-2 text-lg font-medium text-ink">{p.blurb}</p>
            <p className="mt-3 leading-relaxed">{p.description}</p>
            <p className="mt-4 text-sm text-muted">{p.tags.join(" · ")}</p>
            {p.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {p.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectsPage({ params }: Props) {
  const tab = await tabFor(params);
  return (
    <>
      <PageHeader title="Work" intro={tab.intro}>
        <nav aria-label="Kind of work" className="mt-8 flex gap-6 border-b border-line">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              scroll={false}
              aria-current={t.key === tab.key ? "page" : undefined}
              className={`-mb-px inline-flex min-h-11 items-center border-b-2 text-sm font-semibold transition-colors sm:text-base ${
                t.key === tab.key ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </PageHeader>
      <div className="wrap pb-20">
        {tab.key === "opensource" ? <OSSContributionsView /> : <ProjectList items={tab.key === "startups" ? startups : projects} />}
        {tab.key === "projects" && (
          <p className="mt-6 border-t border-line pt-8 text-muted">
            Also: a silly little Valentine&apos;s Day app, built for fun and not for production.
          </p>
        )}
      </div>
    </>
  );
}
