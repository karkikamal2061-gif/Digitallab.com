import { CtaGroup } from "@/components/ui/cta-group";

type SectionCtaProps = {
  text?: string;
};

export function SectionCta({
  text = "If you want a website and ads system that turns interest into real inquiries, take the next step.",
}: SectionCtaProps) {
  return (
    <div className="mt-10 rounded-[2rem] border border-[var(--line)] bg-white/80 p-6 shadow-[0_12px_40px_rgba(17,17,17,0.06)] sm:p-8">
      <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base">{text}</p>
      <CtaGroup compact />
    </div>
  );
}
