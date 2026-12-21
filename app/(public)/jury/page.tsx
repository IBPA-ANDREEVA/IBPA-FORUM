import dynamic from "next/dynamic";
import PublicJurySection from "@/features/jury/components/pages/PublicJurySection";

import {
  JuryHero,
  JuryAbout,
  JuryTimeline,
  JuryRequirements,
  JurySteps,
  JuryResponsibilities,
  JuryBenefits,
  JuryCredibility,
} from "@/features/jury/components/pages";
import { LandingPageShell } from "@/shared/components/public";

const JuryGallery = dynamic(
  () => import("@/features/jury/components/pages/JuryGallery")
);
const JuryFaq = dynamic(
  () => import("@/features/jury/components/pages/JuryFaq")
);

export default function JuryPage() {
  return (
    <LandingPageShell>
      <JuryHero />
      <JuryAbout />
      {/*<JuryTimeline />*/}
      <JuryRequirements />
      <JuryGallery />
      <JurySteps />
      <JuryResponsibilities />
      <JuryBenefits />
      <JuryCredibility />
      <PublicJurySection />
      <JuryFaq />
    </LandingPageShell>
  );
}
