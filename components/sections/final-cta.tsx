import { CtaGroup } from "@/components/ui/cta-group";

export function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] bg-[linear-gradient(135deg,rgba(15,118,110,0.92),rgba(11,79,74,1))] p-8 text-white shadow-[0_24px_70px_rgba(15,118,110,0.2)] sm:p-10 lg:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">Final CTA</p>
        <h2 className="mt-4 max-w-3xl text-balance font-[var(--font-display)] text-4xl leading-tight sm:text-5xl">
          Stop letting your website sit there doing nothing while you keep guessing where the next lead will come from.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
          Build a simple, trustworthy client acquisition system that helps more of the right people reach out with confidence.
        </p>
        <div className="mt-8">
          <CtaGroup />
        </div>
      </div>
    </section>
  );
}
