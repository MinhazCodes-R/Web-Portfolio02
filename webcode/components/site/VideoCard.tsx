import ExternalLink from "./ExternalLink";
import type { Video } from "@/lib/content";

export default function VideoCard({ video }: { video: Video }) {
  return (
    <ExternalLink href={video.url} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold leading-snug group-hover:text-accent">{video.title}</h3>
        {video.description && <p className="mt-1.5 text-sm text-muted">{video.description}</p>}
      </div>
    </ExternalLink>
  );
}
