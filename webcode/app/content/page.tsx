import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import VideoCard from "@/components/site/VideoCard";
import { videos, throwbacks, type Video } from "@/lib/content";

export const metadata: Metadata = { title: "Content" };

function Grid({ items }: { items: Video[] }) {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((v) => (
        <li key={v.id}>
          <VideoCard video={v} />
        </li>
      ))}
    </ul>
  );
}

export default function ContentPage() {
  return (
    <>
      <PageHeader title="Content" intro="Videos about the engineering work I do. More as I publish them." />
      <section className="wrap pb-20">
        <h2 className="h-section">NeetCode 150</h2>
        <Grid items={videos} />
      </section>
      <section className="border-t border-line bg-surface py-16">
        <div className="wrap">
          <h2 className="h-section">Where it started</h2>
          <p className="mt-3 max-w-2xl">I loved math as a kid and was making calculus explainer videos on YouTube at 12.</p>
          <Grid items={throwbacks} />
        </div>
      </section>
    </>
  );
}
