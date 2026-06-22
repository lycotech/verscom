import { Hero } from "@/components/sections/Hero";
import { GroupOverview } from "@/components/sections/GroupOverview";
import { CoreValues } from "@/components/sections/CoreValues";
import { SubsidiariesPreview } from "@/components/sections/SubsidiariesPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CSRPreview } from "@/components/sections/CSRPreview";
import { ChairmansMessage } from "@/components/sections/ChairmansMessage";

export default function Home() {
  return (
    <>
      <Hero />
      <GroupOverview />
      <CoreValues />
      <SubsidiariesPreview />
      <WhyChooseUs />
      <CSRPreview />
      <ChairmansMessage />
    </>
  );
}
