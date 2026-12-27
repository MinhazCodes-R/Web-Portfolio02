import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";

export default function NotFound() {
  return (
    <PageHeader title="Page not found" intro="That page doesn't exist or has moved.">
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </PageHeader>
  );
}
