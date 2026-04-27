import Image from "next/image";

const messagePoints = [
  "Target buyers already struggling with a problem",
  "Use clear, problem-aware messaging",
  "Send traffic with intent — not everyone",
];

export function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <div className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white">
          <Image
            src="/kamal-gemini-laptop.png"
            alt="DIIGITALlab Meta Ads workflow"
            width={944}
            height={1180}
            className="h-auto w-full object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>
        <div className="mt-8 rounded-[1.75rem] bg-[var(--brand-deep)] p-6 text-white sm:p-8">
          <h2 className="text-balance font-[var(--font-display)] text-3xl leading-tight sm:text-4xl">
            Meta Ads don’t sell.
            <br />
            They interrupt the right people and create curiosity.
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {messagePoints.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                <p className="text-sm leading-7 text-white/82 sm:text-base">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base leading-7 text-white/82 sm:text-lg">The goal is attention, not conversion.</p>
        </div>
      </div>
    </section>
  );
}
