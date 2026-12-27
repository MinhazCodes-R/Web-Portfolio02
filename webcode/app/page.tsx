import Image from "next/image";
import Link from "next/link";
import ExternalLink from "@/components/site/ExternalLink";
import ProjectMedia from "@/components/site/ProjectMedia";
import VideoCard from "@/components/site/VideoCard";
import { roles, skills } from "@/lib/experience";
import { projects, startups } from "@/lib/projects";
import { videos } from "@/lib/content";
import { resumePath } from "@/lib/site";
import { getOSSData } from "@/lib/oss";
import portrait from "./portrait.jpg";

export const revalidate = 300;

const results = [
  { value: "87%", label: "shorter CI runs at PointClickCare" },
  { value: "75%", label: "faster KPI pipeline at Ericsson" },
  { value: "10M+", label: "logs a day through my telemetry pipeline" },
];

function SectionHead({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 className="h-section">{title}</h2>
      <Link href={href} className="link inline-flex min-h-6 items-center text-sm">
        {linkLabel}
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const [lead, ...rest] = projects;
  const startup = startups[0];
  // The section is left out if GitHub can't be reached.
  const oss = await getOSSData().catch(() => null);

  return (
    <>
      <section className="wrap grid gap-10 py-14 sm:py-20 md:grid-cols-[1fr_20rem] md:items-center lg:grid-cols-[1fr_23rem] lg:gap-20">
        <div>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            I build data pipelines and AI systems that ship.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            I&apos;m Minhaz, a Computer Engineering student at McMaster who has interned at Scotiabank, PointClickCare and Ericsson.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projectsdone" className="btn-primary">
              View projects
            </Link>
            <a href={resumePath} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open resume
            </a>
          </div>
        </div>
        <Image
          src={portrait}
          alt="Minhazur Rakin standing in front of a flamingo sculpture"
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 23rem, 100vw"
          className="aspect-[4/5] w-full max-w-sm justify-self-center rounded-xl object-cover object-[50%_70%]"
        />
      </section>

      <section aria-label="Results from internships" className="border-y border-line bg-surface">
        <dl className="wrap grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {results.map((r) => (
            <div key={r.value} className="flex flex-col py-7 sm:px-8 sm:first:pl-0">
              <dt className="order-last mt-1 text-sm text-muted">{r.label}</dt>
              <dd className="text-4xl font-bold tracking-tight text-ink">{r.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap py-16 sm:py-24">
        <SectionHead title="Selected work" href="/projectsdone" linkLabel="All projects" />
        <article className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-10">
          <ProjectMedia project={lead} sizes="(min-width: 1024px) 42rem, 100vw" />
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{lead.name}</h3>
            <p className="mt-3 text-lg">{lead.blurb}</p>
            <p className="mt-3 text-muted">{lead.description}</p>
            <div className="mt-5 flex gap-6">
              {lead.links.map((l) => (
                <ExternalLink key={l.href} href={l.href}>
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </article>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {rest.slice(0, 2).map((p) => (
            <li key={p.id}>
              <ProjectMedia project={p} sizes="(min-width: 640px) 34rem, 100vw" />
              <h3 className="mt-4 text-xl font-bold tracking-tight">{p.name}</h3>
              <p className="mt-1.5">{p.blurb}</p>
              {p.links[0] && (
                <ExternalLink href={p.links[0].href} className="link mt-3 inline-block">
                  {p.links[0].label}
                </ExternalLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-24">
        <div className="wrap">
          <SectionHead title="Experience" href="/experience" linkLabel="Full history" />
          <ol className="divide-y divide-line border-y border-line">
            {roles.slice(0, 5).map((r) => (
              <li key={`${r.company}-${r.dates}`} className="grid gap-1 py-6 md:grid-cols-[12rem_16rem_1fr] md:gap-6">
                <p className="text-sm text-muted md:pt-0.5">{r.dates}</p>
                <h3 className="font-bold">{r.company}</h3>
                <p>{r.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {oss && (
        <section className="wrap pt-16 sm:pt-24">
          <SectionHead title="Open source" href="/projectsdone/opensource" linkLabel="See every contribution" />
          <p className="max-w-2xl text-lg">
            {oss.stats.merged} merged pull requests, {oss.stats.open} open and {oss.stats.reviews} code {oss.stats.reviews === 1 ? "review" : "reviews"} on other people&apos;s projects.
          </p>
        </section>
      )}

      <section className="wrap grid gap-6 py-16 sm:py-24 md:grid-cols-[1fr_20rem] md:items-center md:gap-16">
        <div>
          <h2 className="h-section">What I&apos;m building: {startup.name}</h2>
          <p className="mt-4 max-w-2xl text-lg">{startup.blurb}</p>
          <p className="mt-3 max-w-2xl text-muted">{startup.description}</p>
          <div className="mt-5 flex gap-6">
            {startup.links.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label}
              </ExternalLink>
            ))}
          </div>
        </div>
        <ProjectMedia project={startup} sizes="(min-width: 768px) 20rem, 100vw" />
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <div className="wrap">
          <SectionHead title="Videos" href="/content" linkLabel="All content" />
          <ul className="grid gap-6 sm:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <VideoCard video={v} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="wrap">
          <h2 className="h-section">What I work with</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-bold text-ink">{s.group}</dt>
                <dd className="mt-2 leading-relaxed">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
