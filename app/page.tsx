import { HeroSection } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { ProblemSection } from "@/components/sections/problem";
import { ServicesSection } from "@/components/sections/services";
import { SocialProofSection } from "@/components/sections/social-proof";
import { WhyCurrentSolutionsFailSection } from "@/components/sections/why-current-solutions-fail";
import { StickyWhatsApp } from "@/components/ui/sticky-whatsapp";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <ProblemSection />
        <WhyCurrentSolutionsFailSection />
        <HowItWorksSection />
        <ServicesSection />
        <SocialProofSection />
      </main>
      <StickyWhatsApp />
    </>
  );
}
