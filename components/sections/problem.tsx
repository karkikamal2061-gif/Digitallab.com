import { SectionHeading } from "@/components/ui/section-heading";

export function ProblemSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Problem"
          title="The Real Problem"
          description="Your marketing isn’t broken. It’s disconnected."
        />
        <div className="mt-10 rounded-[1.75rem] border border-[var(--line)] bg-white p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              "Website exists, but doesn’t convert",
              "Ads run, but leads are inconsistent",
              "No clear next step for visitors",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] bg-[rgba(247,244,237,0.9)] p-5">
                <p className="text-base font-medium leading-7 text-[var(--foreground)]">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-lg leading-8 text-[var(--foreground)]">
            Without a clear system, traffic turns into noise
          </p>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            the issue usually is not effort. It is the lack of a clear client acquisition system
          </p>
        </div>
      </div>
    </section>
  );
}
