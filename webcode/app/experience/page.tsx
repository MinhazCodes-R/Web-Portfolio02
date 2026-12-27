import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/site/PageHeader";
import { roles } from "@/lib/experience";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        intro="Internships in healthcare, telecom and banking, plus leading engineering teams at a startup and on campus."
      />
      <ol className="wrap pb-20">
        {roles.map((r) => (
          <li key={`${r.company}-${r.dates}`} className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10">
            <div className="flex items-center gap-3 md:block">
              {r.logo && <Image src={r.logo} alt="" width={44} height={44} className="rounded-md border border-line md:mb-3" />}
              <p className="text-sm font-medium text-ink">{r.dates}</p>
              {r.location && <p className="hidden text-sm text-muted md:block">{r.location}</p>}
            </div>
            <div className="max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{r.company}</h2>
              <p className="mt-1 font-medium text-ink">{r.role}</p>
              <p className="mt-3 text-lg leading-relaxed">{r.summary}</p>
              {r.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                {r.stack.map((s) => (
                  <li key={s} className="rounded border border-line bg-surface px-2.5 py-1 text-xs font-medium">
                    {s}
                  </li>
                ))}
              </ul>
              {r.shots && (
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {r.shots.map((shot) => (
                    <li key={shot.alt}>
                      <a href={shot.src.src} target="_blank" rel="noopener noreferrer" aria-label={`${shot.alt}, full size`}>
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          sizes="(min-width: 768px) 24rem, 50vw"
                          className="aspect-video rounded-lg border border-line object-cover object-top"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
