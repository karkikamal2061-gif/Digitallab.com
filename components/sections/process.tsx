import { SectionCta } from "@/components/ui/section-cta";
import { SectionHeading } from "@/components/ui/section-heading";

const processSteps = [
  {
    title: "Clarity Call",
    body: "We look at your business, offer, audience, and current bottlenecks so the next steps are grounded in reality.",
  },
  {
    title: "Plan the System",
    body: "We define the core message, landing page structure, offer angle, and traffic path before building anything.",
  },
  {
    title: "Build & Launch",
    body: "The page, funnel, tracking, and ad setup come together as one coherent acquisition system.",
  },
  {
    title: "Optimize",
    body: "Data guides what improves next so the system becomes more efficient over time.",
  },
];

export function ProcessSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Process"
          title="A transparent process reduces uncertainty and makes the investment feel safer."
          description="No mystery. No vague promises. Just a clear path from strategy to execution."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="rounded-[1.75rem] border border-[var(--line)] bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-deep)]">
                0{index + 1}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{step.body}</p>
            </article>
          ))}
        </div>
        <SectionCta text="When people understand what happens next, they are far more likely to book the call and move forward with confidence." />
      </div>
    </section>
  );
}
