import { siteConfig } from "@/lib/site";

export function StickyWhatsApp() {
  return (
    <a
      href={siteConfig.ctaAnchor}
      aria-label="Talk on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_38px_rgba(15,118,110,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand-deep)]"
    >
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
      Talk on WhatsApp
    </a>
  );
}
