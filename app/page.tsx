import { Hero } from "@/components/sections/Hero";
import { GroupOverview } from "@/components/sections/GroupOverview";
import { CoreValues } from "@/components/sections/CoreValues";
import { SubsidiariesPreview } from "@/components/sections/SubsidiariesPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CSRPreview } from "@/components/sections/CSRPreview";
import { ChairmansMessage } from "@/components/sections/ChairmansMessage";
import { getSubsidiaries } from "@/lib/subsidiaries-content";

export default async function Home() {
  const subsidiaries = await getSubsidiaries();

  return (
    <>
      <Hero />
      <GroupOverview />
      <CoreValues />
      <SubsidiariesPreview subsidiaries={subsidiaries} />
      <WhyChooseUs />
      <CSRPreview />
      <ChairmansMessage />
    </>
  );
}
