import { SectionHeading } from "@/components/ui/section-heading";

const solutionPoints = [
  "Clarifies your message",
  "Guides visitors to one action",
  "Turns cold traffic into real conversations",
];

const steps = [
  {
    title: "Fix the Message",
    body: "Speak to the right buyers",
  },
  {
    title: "Build the Page",
    body: "Conversion-focused, distraction-free",
  },
  {
    title: "Send Meta Ads Traffic",
    body: "Built for cold audiences",
  },
  {
    title: "Track & Improve",
    body: "Optimize what actually works",
  },
];

export function WhyCurrentSolutionsFailSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="The Solution"
          title="A Simple Client Acquisition System"
          description="Not just a website. Not just ads."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[1.75rem] border border-[var(--line)] bg-white p-6 sm:p-8">
            <p className="text-lg font-medium leading-8 text-[var(--foreground)]">One focused system that:</p>
            <div className="mt-5 space-y-4">
              {solutionPoints.map((item) => (
                <div key={item} className="rounded-[1.5rem] bg-[rgba(247,244,237,0.9)] p-4">
                  <p className="text-base leading-7 text-[var(--foreground)]">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-[var(--brand-deep)] p-6 text-white sm:p-8">
            <h3 className="font-[var(--font-display)] text-3xl">How It Works</h3>
            <div className="mt-6 space-y-4">
              {steps.map((step) => (
                <div key={step.title} className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                  <p className="text-base font-semibold">{step.title} -</p>
                  <p className="mt-1 text-sm leading-7 text-white/78">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-lg font-medium text-[var(--foreground)]">Simple systems convert better.</p>
      </div>
    </section>
  );
}
