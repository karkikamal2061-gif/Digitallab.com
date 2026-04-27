import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell flex flex-col gap-6 rounded-[2rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="font-[var(--font-display)] text-2xl text-[var(--foreground)]">{siteConfig.name}</p>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{siteConfig.location}</p>
          <a href={`mailto:${siteConfig.email}`} className="text-sm leading-7 text-[var(--muted)] transition hover:text-[var(--brand-deep)]">
            {siteConfig.email}
          </a>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={siteConfig.ctaAnchor}
            className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-deep)]"
          >
            Talk on WhatsApp Now
          </a>
          <a
            href={siteConfig.ctaAnchor}
            className="text-sm font-semibold text-[var(--foreground)] transition hover:text-[var(--brand-deep)]"
          >
            Book Free Strategy Call
          </a>
        </div>
      </div>
    </footer>
  );
}
