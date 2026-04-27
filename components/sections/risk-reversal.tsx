import { SectionCta } from "@/components/ui/section-cta";
import { SectionHeading } from "@/components/ui/section-heading";

export function RiskReversalSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] bg-[linear-gradient(135deg,rgba(15,118,110,0.06),rgba(245,158,11,0.1))] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Risk Reversal"
          title="If after the strategy call you feel this is not clear or not a fit, you walk away with clarity — no pressure, no obligation."
          description="That lowers the emotional risk and makes it easier for the right prospects to start the conversation."
        />
        <SectionCta text="The call is built to create clarity first. That alone is valuable, even if we do not end up working together." />
      </div>
    </section>
  );
}
