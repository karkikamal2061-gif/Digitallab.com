import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="section-shell hero-glow relative rounded-[2rem] p-8 sm:p-10 lg:p-14">
          <div className="fade-up inline-flex rounded-full border border-[var(--line)] bg-white/75 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-[var(--brand-deep)]">
            DIIGITALlab.com
          </div>
          <div className="pointer-events-none absolute right-6 top-6 sm:right-8 sm:top-8 lg:right-10 lg:top-10">
            <Image
              src="/main logo.png"
              alt="DIGITAL LAB logo"
              width={180}
              height={180}
              className="h-auto w-[100px] object-contain sm:w-[122px] lg:w-[144px]"
              priority
            />
          </div>
          <h1 className="fade-up-delay mt-6 max-w-3xl text-balance font-[var(--font-display)] text-5xl leading-none text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            Turn Your Website Into a Lead Machine
          </h1>
          <p className="fade-up-delay-2 mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            Build a simple system that brings serious inquiries every week — without chasing, begging, or guessing what to do next.
          </p>
          <p className="fade-up-delay-2 mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            Designed for business owners who are great at their work but stuck with marketing.
          </p>
          <div className="fade-up-delay-2 pt-2">
            <a
              href={siteConfig.ctaAnchor}
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand-deep)]"
            >
              Get Free Strategy Call
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white p-4">
            <Image
              src="/meta-ads-manager.png"
              alt="Meta Ads Manager graphic"
              width={1200}
              height={700}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
