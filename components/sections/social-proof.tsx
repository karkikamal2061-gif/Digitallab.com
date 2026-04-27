import { SectionHeading } from "@/components/ui/section-heading";

export function SocialProofSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Social Proof"
          title="See more work and reach out directly on Facebook."
          description="If you want to explore more of the brand or start a conversation there, use the Facebook link below."
        />
        <div className="mt-8 flex items-center justify-start">
          <a
            href="https://www.facebook.com/profile.php?id=61586809362957"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Facebook profile"
            className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-white px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:text-[var(--brand-deep)]"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.4H8v3.2h2.4V21h3.1Z" />
              </svg>
            </span>
            Message on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
