import ProjectsPage from "../ProjectsPage";

// One route for all three tabs, so switching between them doesn't remount the page.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ tab: [] }, { tab: ["startups"] }, { tab: ["opensource"] }];
}

export default function Page() {
  return <ProjectsPage />;
}
