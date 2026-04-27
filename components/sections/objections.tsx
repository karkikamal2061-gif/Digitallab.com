import { SectionCta } from "@/components/ui/section-cta";
import { SectionHeading } from "@/components/ui/section-heading";

const objections = [
  {
    title: "Will this work for me?",
    body: "If your business solves a real problem and you want more qualified inquiries, the system can be tailored around your market and sales reality.",
  },
  {
    title: "I’ve tried this before",
    body: "Trying tactics in isolation is common. What changes here is the full system: message, page, ads, and tracking working together.",
  },
  {
    title: "I can’t waste money",
    body: "That concern is valid. The strategy-first approach is designed to reduce waste and help you make more confident decisions before scaling spend.",
  },
];

export function ObjectionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="section-shell rounded-[2rem] p-8 sm:p-10">
          <SectionHeading
            eyebrow="Objection Handling"
            title="The right website should answer doubts before prospects ever ask them."
            description="People do not need hype. They need clarity, trust, and a next step that feels safe."
          />
        </div>
        <div className="grid gap-4">
          {objections.map((item) => (
            <article key={item.title} className="section-shell rounded-[2rem] p-6 sm:p-8">
              <h3 className="text-2xl font-semibold text-[var(--foreground)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-base">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
      <SectionCta text="Objections are normal. Handling them clearly is part of what makes a conversion-focused portfolio feel trustworthy." />
    </section>
  );
}
