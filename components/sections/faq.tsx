import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions before people book the call."
          description="These answers reduce uncertainty and help serious prospects take action faster."
        />
        <div className="mt-10 grid gap-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[1.5rem] border border-[var(--line)] bg-white p-6">
              <summary className="cursor-pointer list-none text-lg font-semibold text-[var(--foreground)]">
                {faq.question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
