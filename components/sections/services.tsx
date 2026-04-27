import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="section-shell rounded-[2rem] p-8 sm:p-10 lg:p-14">
        <SectionHeading
          eyebrow="Reach out for more queries"
          title="Reach out for more queries"
          description="Fill out the form below and continue the conversation on WhatsApp."
        />
        <div className="mt-10">
          <aside id="lead-form" className="mx-auto max-w-2xl rounded-[1.75rem] bg-[var(--brand-deep)] p-6 text-white sm:p-8">
            <form action={siteConfig.formSubmitAction} method="POST" className="mt-6 space-y-4">
              <input type="hidden" name="_subject" value="New Lead From DIIGITALlab.com" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={siteConfig.whatsappChatUrl} />

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/78">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-2xl border border-white/12 bg-white px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="Your full name"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/78">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-2xl border border-white/12 bg-white px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/78">How can i help you</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-2xl border border-white/12 bg-white px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]"
                  placeholder="Tell me about your business, offer, and lead generation goals."
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffb21f]"
              >
                Submit
              </button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}
