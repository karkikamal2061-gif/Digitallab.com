import { SectionCta } from "@/components/ui/section-cta";
import { SectionHeading } from "@/components/ui/section-heading";
import { benefits } from "@/lib/site";

export function BenefitsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="section-shell rounded-[2rem] p-8 sm:p-10">
          <SectionHeading
            eyebrow="Benefits & Outcomes"
            title="What this should create for your business is clarity, trust, and momentum."
            description="Every part of the system is designed to move you toward stronger inquiries and calmer growth."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit} className="section-shell rounded-[2rem] p-6 sm:p-8">
              <p className="text-xl font-semibold leading-8 text-[var(--foreground)]">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
      <SectionCta text="Better leads are not just about more volume. They create more confidence in your pricing, sales calls, and weekly pipeline." />
    </section>
  );
}
