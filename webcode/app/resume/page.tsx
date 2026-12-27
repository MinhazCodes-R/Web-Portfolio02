import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import { resumePath } from "@/lib/site";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <>
      <PageHeader title="Resume" intro="One page. Open it in a new tab or download a copy.">
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={resumePath} download className="btn-primary">
            Download PDF
          </a>
          <a href={resumePath} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Open in new tab
          </a>
        </div>
      </PageHeader>
      <div className="wrap pb-20">
        <iframe
          src={`${resumePath}#view=FitH&toolbar=0&navpanes=0`}
          title="Minhazur Rakin's resume"
          className="card mx-auto aspect-[8.5/11] w-full max-w-3xl"
        />
      </div>
    </>
  );
}
