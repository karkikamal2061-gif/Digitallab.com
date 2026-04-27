import { siteConfig } from "@/lib/site";

type CtaGroupProps = {
  centered?: boolean;
  compact?: boolean;
  single?: boolean;
};

export function CtaGroup({ centered = false, compact = false, single = false }: CtaGroupProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row ${centered ? "justify-center" : "justify-start"} ${
        compact ? "" : "pt-2"
      }`}
    >
      <a
        href={siteConfig.ctaAnchor}
        className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand-deep)]"
      >
        Talk on WhatsApp Now
      </a>
      {single ? null : (
        <a
          href={siteConfig.ctaAnchor}
          className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--brand-deep)]"
        >
          Get Free Strategy Call
        </a>
      )}
    </div>
  );
}
