import { SectionCta } from "@/components/ui/section-cta";
import { SectionHeading } from "@/components/ui/section-heading";

export function SolutionSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Solution"
          title="This is a Client Acquisition System built to bring predictable, qualified leads week after week."
          description="This is not website design. This is not just lead generation."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[1.75rem] border border-[var(--line)] bg-white p-6 sm:p-8">
            <p className="text-lg leading-8 text-[var(--muted)]">
              The goal is simple: help serious service businesses stop relying on scattered marketing and start using one focused system that makes the next step obvious for every visitor.
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-[var(--brand-deep)] p-6 text-white sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Positioning shift</p>
            <p className="mt-4 text-2xl font-semibold leading-9">
              From “I offer design and ads” to “I help you build a predictable lead engine.”
            </p>
          </div>
        </div>
        <SectionCta text="When the message, page, traffic, and tracking work together, more of the right people reach out." />
      </div>
    </section>
  );
}
