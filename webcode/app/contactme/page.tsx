import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import ContactForm from "@/components/site/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro="Hiring, collaborating or just curious? Send a message and I'll get back to you. Email and phone are below too." />
      <div className="wrap pb-20">
        <ContactForm />
      </div>
    </>
  );
}
