import { email, phone, socials } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white/75">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Let&apos;s talk.</h2>
          <a href={`mailto:${email}`} className="mt-3 block break-all text-lg text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {email}
          </a>
          <a href={phone.href} className="mt-1 block text-lg text-white">
            {phone.label}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
